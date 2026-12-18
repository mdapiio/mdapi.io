#!/usr/bin/env node
/**
 * loadtest.mjs - reusable load-test harness for mdapi.io.
 *
 * Local operator tool. NOT deployed and NOT imported by the Worker. Uses Node
 * builtins only (no dependencies). Targets public conversion routes:
 *   GET  /?input=<text>   -> markdown
 *   POST / {"input": ...} -> JSON
 *
 * Safe by default: low rate and low concurrency, localhost target, unique small
 * text per request, no paid token. A non-local target is refused unless
 * --confirm-live is passed. --mock serves an in-process stub so the whole path
 * can be smoke-tested without touching the live service or any quota.
 *
 * The paid token is read from MDAPI_LOADTEST_TOKEN and sent only as an
 * Authorization header on the --paid-share fraction of requests. It is never
 * printed, written to a URL or included in an error message.
 *
 * Usage:
 *   node scripts/loadtest.mjs --mock
 *   node scripts/loadtest.mjs --dry-run --url https://mdapi.io/ --rps 100 --seconds 30
 *   node scripts/loadtest.mjs --url https://mdapi.io/ --rps 20 --seconds 10 --concurrency 8 --confirm-live
 *   MDAPI_LOADTEST_TOKEN=paytest_... node scripts/loadtest.mjs --url https://mdapi.io/ \
 *     --rps 300 --seconds 60 --concurrency 64 --paid-share 0.1 --confirm-live
 */

import http from "node:http";
import https from "node:https";
import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const HELP = `loadtest.mjs - HTTP load test for public conversions (GET/POST /).

Options:
  --url <url>            target base URL (default: http://127.0.0.1:8787/)
  --rps <n>              target requests per second (default: 5)
  --seconds <n>          run duration in seconds (default: 10)
  --concurrency <n>      max in-flight requests (default: 4)
  --requests <n>         optional hard cap on total requests; 0 = duration only (default: 0)
  --get-share <0..1>     share of GET requests, rest are POST (default: 0.7)
  --paid-share <0..1>    share of requests carrying Authorization: Bearer (default: 0)
  --timeout-ms <n>       per-request timeout in ms (default: 10000)
  --input <text>         fixed input text; default is unique text per request
  --samples-out <path>   write one response latency (ms) per line for merging across generators
  --mock                 run against an in-process 127.0.0.1 stub, not the network
  --dry-run              print the resolved plan and exit without sending
  --confirm-live         required for any non-localhost target
  --json                 print the report as JSON
  -h, --help             show this help

Paid token: set MDAPI_LOADTEST_TOKEN in the environment. Required when
--paid-share > 0. The value is never logged.
`;

function die(message, code = 2) {
  process.stderr.write(`loadtest: ${message}\n`);
  process.exit(code);
}

function parseNumber(raw, name, { min, max, integer = false }) {
  const value = Number(raw);
  if (!Number.isFinite(value)) die(`--${name} must be a number, got: ${raw}`);
  if (integer && !Number.isInteger(value)) die(`--${name} must be an integer, got: ${raw}`);
  if (value < min) die(`--${name} must be >= ${min}, got: ${raw}`);
  if (value > max) die(`--${name} must be <= ${max}, got: ${raw}`);
  return value;
}

let parsed;
try {
  parsed = parseArgs({
    strict: true,
    options: {
      url: { type: "string", default: "http://127.0.0.1:8787/" },
      rps: { type: "string", default: "5" },
      seconds: { type: "string", default: "10" },
      concurrency: { type: "string", default: "4" },
      requests: { type: "string", default: "0" },
      "get-share": { type: "string", default: "0.7" },
      "paid-share": { type: "string", default: "0" },
      "timeout-ms": { type: "string", default: "10000" },
      input: { type: "string", default: "" },
      "samples-out": { type: "string", default: "" },
      mock: { type: "boolean", default: false },
      "dry-run": { type: "boolean", default: false },
      "confirm-live": { type: "boolean", default: false },
      json: { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
} catch (err) {
  die(`${err.message}\nRun with --help for options.`);
}

const args = parsed.values;
if (args.help) {
  process.stdout.write(HELP);
  process.exit(0);
}

const rps = parseNumber(args.rps, "rps", { min: 0.001, max: 100000 });
const seconds = parseNumber(args.seconds, "seconds", { min: 0.001, max: 86400 });
const concurrency = parseNumber(args.concurrency, "concurrency", { min: 1, max: 10000, integer: true });
const requestsCap = parseNumber(args.requests, "requests", { min: 0, max: 100000000, integer: true });
const getShare = parseNumber(args["get-share"], "get-share", { min: 0, max: 1 });
const paidShare = parseNumber(args["paid-share"], "paid-share", { min: 0, max: 1 });
const timeoutMs = parseNumber(args["timeout-ms"], "timeout-ms", { min: 1, max: 600000, integer: true });
const fixedInput = args.input;
const samplesOut = args["samples-out"];

const token = (process.env.MDAPI_LOADTEST_TOKEN || "").trim();
if (paidShare > 0 && !token) {
  die("--paid-share > 0 requires MDAPI_LOADTEST_TOKEN in the environment (value is never logged)");
}

let target;
try {
  target = new URL(args.url);
} catch {
  die(`--url is not a valid URL: ${args.url}`);
}
if (target.protocol !== "http:" && target.protocol !== "https:") {
  die("--url must use http:// or https://");
}

const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);
const isLocalTarget = LOCAL_HOSTS.has(target.hostname.toLowerCase());

if (!args.mock && !args["dry-run"] && !isLocalTarget && !args["confirm-live"]) {
  die(
    `refusing a live non-local target (${target.origin}) without --confirm-live; ` +
      "load tests consume rate limits, free-tier allowances and possibly paid balance. " +
      "Use --mock or --dry-run first, and get explicit owner approval for live runs.",
  );
}

const runId = randomBytes(4).toString("hex");
const timeCap = Math.max(0, Math.ceil(rps * seconds - 1e-9));
const plannedRequests = requestsCap > 0 ? Math.min(requestsCap, timeCap) : timeCap;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
}

function hash32(x) {
  let v = x >>> 0;
  v ^= v >>> 16;
  v = Math.imul(v, 0x7feb352d);
  v ^= v >>> 15;
  v = Math.imul(v, 0x846ca68b);
  v ^= v >>> 16;
  return v >>> 0;
}

function fraction(seq, salt) {
  return hash32((seq + salt) >>> 0) / 4294967296;
}

function planRequest(seq) {
  const input = fixedInput || `mdapi load probe ${runId} ${seq}`;
  const method = fraction(seq, 0x1b873593) < getShare ? "GET" : "POST";
  const paid = paidShare > 0 && fraction(seq, 0x2c1b3c6d) < paidShare;
  return { seq, input, method, paid };
}

function printPlan(asJson) {
  const plan = {
    mode: args.mock ? "mock" : "live",
    dryRun: args["dry-run"],
    target: args.mock ? "in-process mock (127.0.0.1, ephemeral port)" : target.href,
    rps,
    seconds,
    concurrency,
    requestsCap: requestsCap || null,
    plannedRequests,
    getShare,
    paidShare,
    timeoutMs,
    fixedInput: fixedInput || null,
    samplesOut: samplesOut || null,
    token: token ? "present (value hidden)" : "absent",
  };
  if (asJson) {
    process.stdout.write(`${JSON.stringify(plan, null, 2)}\n`);
    return;
  }
  process.stdout.write(
    [
      "loadtest plan",
      `  mode: ${plan.mode}${plan.dryRun ? " (dry-run, nothing sent)" : ""}`,
      `  target: ${plan.target}`,
      `  rate: ${rps} rps for ${seconds}s, concurrency ${concurrency}, planned requests ${plannedRequests}`,
      `  mix: GET ${(getShare * 100).toFixed(1)}% / POST ${((1 - getShare) * 100).toFixed(1)}%`,
      `  paid share: ${(paidShare * 100).toFixed(1)}% (token: ${plan.token})`,
      `  input: ${fixedInput ? "fixed (--input)" : "unique small text per request"}`,
      "",
    ].join("\n"),
  );
}

if (args["dry-run"]) {
  printPlan(args.json);
  process.exit(0);
}

function startMockServer() {
  const server = http.createServer((req, res) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 1024 * 1024) {
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (req.method === "GET") {
        res.writeHead(200, { "content-type": "text/markdown" });
        res.end("# mock conversion\n");
        return;
      }
      if (req.method === "POST") {
        let body = null;
        try {
          body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        } catch {
          body = null;
        }
        if (!body || typeof body.input !== "string") {
          res.writeHead(400, { "content-type": "application/json" });
          res.end('{"error":"bad_request"}');
          return;
        }
        res.writeHead(200, { "content-type": "application/json" });
        res.end('{"markdown":"mock conversion","mock":true}');
        return;
      }
      res.writeHead(405, { "content-type": "application/json" });
      res.end('{"error":"method_not_allowed"}');
    });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({ server, url: `http://127.0.0.1:${address.port}/` });
    });
  });
}

function buildStats() {
  return {
    attempted: 0,
    ok: 0,
    httpErrors: 0,
    transportErrors: 0,
    status: new Map(),
    errors: new Map(),
    latencies: [],
    first429Seq: null,
    get: 0,
    post: 0,
    paid: 0,
  };
}

function bump(map, key) {
  map.set(key, (map.get(key) || 0) + 1);
}

function record(stats, result) {
  stats.attempted += 1;
  if (result.method === "GET") stats.get += 1;
  else stats.post += 1;
  if (result.paid) stats.paid += 1;

  if (result.error) {
    stats.transportErrors += 1;
    bump(stats.status, "ERR");
    bump(stats.errors, result.error);
  } else {
    bump(stats.status, String(result.status));
    if (result.status >= 200 && result.status < 400) stats.ok += 1;
    else stats.httpErrors += 1;
    if (result.status === 429) {
      if (stats.first429Seq === null || result.seq < stats.first429Seq) {
        stats.first429Seq = result.seq;
      }
    }
    if (typeof result.latencyMs === "number") stats.latencies.push(result.latencyMs);
  }
}

function percentile(sorted, p) {
  if (sorted.length === 0) return null;
  const rank = Math.ceil((p / 100) * sorted.length);
  const index = Math.min(sorted.length - 1, Math.max(0, rank - 1));
  return sorted[index];
}

function round(value, digits = 1) {
  if (value === null || !Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function summarize(stats, wallMs) {
  const sorted = [...stats.latencies].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const elapsedSec = wallMs / 1000;
  return {
    target: args.mock ? "in-process mock" : target.href,
    mode: args.mock ? "mock" : "live",
    config: {
      rps,
      seconds,
      concurrency,
      requestsCap: requestsCap || null,
      plannedRequests,
      getShare,
      paidShare,
      timeoutMs,
      fixedInput: fixedInput ? "(fixed input)" : null,
      token: token ? "(present, hidden)" : null,
    },
    requests: {
      planned: plannedRequests,
      attempted: stats.attempted,
      ok: stats.ok,
      httpErrors: stats.httpErrors,
      transportErrors: stats.transportErrors,
      get: stats.get,
      post: stats.post,
      paid: stats.paid,
    },
    status: Object.fromEntries([...stats.status.entries()].sort((a, b) => String(a[0]).localeCompare(String(b[0])))),
    errors: Object.fromEntries([...stats.errors.entries()].sort((a, b) => a[0].localeCompare(b[0]))),
    first429Request: stats.first429Seq,
    durationSec: round(elapsedSec, 3),
    achievedRps: round(elapsedSec > 0 ? stats.attempted / elapsedSec : 0, 2),
    latencyMs: {
      count: sorted.length,
      p50: round(percentile(sorted, 50)),
      p95: round(percentile(sorted, 95)),
      p99: round(percentile(sorted, 99)),
      min: sorted.length ? round(sorted[0]) : null,
      max: sorted.length ? round(sorted[sorted.length - 1]) : null,
      avg: sorted.length ? round(sum / sorted.length) : null,
    },
  };
}

function printSummary(report, asJson) {
  if (asJson) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    return;
  }
  const req = report.requests;
  const lat = report.latencyMs;
  const lines = [
    "",
    `loadtest result (${report.mode}) -> ${report.target}`,
    `  requests: attempted ${req.attempted} / planned ${req.planned} (ok ${req.ok}, http errors ${req.httpErrors}, transport errors ${req.transportErrors})`,
    `  mix: GET ${req.get}, POST ${req.post}, paid-token ${req.paid}`,
    `  duration: ${report.durationSec}s, achieved throughput: ${report.achievedRps} rps`,
    `  latency ms: p50 ${lat.p50 ?? "n/a"}, p95 ${lat.p95 ?? "n/a"}, p99 ${lat.p99 ?? "n/a"} (min ${lat.min ?? "n/a"}, avg ${lat.avg ?? "n/a"}, max ${lat.max ?? "n/a"})`,
    `  status: ${Object.entries(report.status).map(([k, v]) => `${k}=${v}`).join(" ") || "none"}`,
    `  errors: ${Object.entries(report.errors).map(([k, v]) => `${k}=${v}`).join(" ") || "none"}`,
    `  first 429 at request: ${report.first429Request === null ? "none" : `#${report.first429Request}`}`,
    "",
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

var requestLib = null;
var requestAgent = null;

function doRequest(seq, method, input, paid) {
  return new Promise((resolve) => {
    const startedAt = performance.now();
    const headers = {
      "user-agent": "mdapi-loadtest/1.0",
      accept: method === "GET" ? "text/markdown, */*" : "application/json, */*",
    };
    let path = target.pathname || "/";
    let body = null;

    if (method === "GET") {
      const url = new URL(target.href);
      url.searchParams.set("input", input);
      path = url.pathname + url.search;
    } else {
      body = Buffer.from(JSON.stringify({ input }), "utf8");
      headers["content-type"] = "application/json";
      headers["content-length"] = String(body.length);
    }
    if (paid) headers.authorization = `Bearer ${token}`;

    let settled = false;
    let timedOut = false;
    let timer = null;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      resolve(result);
    };

    const req = requestLib.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || (target.protocol === "https:" ? 443 : 80),
        method,
        path,
        headers,
        agent: requestAgent,
      },
      (res) => {
        res.on("data", () => {});
        res.on("end", () => {
          finish({
            seq,
            method,
            paid,
            status: res.statusCode,
            latencyMs: performance.now() - startedAt,
          });
        });
        res.on("error", (err) => {
          finish({
            seq,
            method,
            paid,
            error: err.code || "response_error",
            latencyMs: performance.now() - startedAt,
          });
        });
      },
    );

    timer = setTimeout(() => {
      timedOut = true;
      req.destroy(Object.assign(new Error("timeout"), { code: "ETIMEDOUT" }));
    }, timeoutMs);

    req.on("error", (err) => {
      finish({
        seq,
        method,
        paid,
        error: timedOut ? "timeout" : err.code || "request_error",
        latencyMs: performance.now() - startedAt,
      });
    });

    if (body) req.end(body);
    else req.end();
  });
}

async function main() {
  let mock = null;
  if (args.mock) {
    if (!args.json) printPlan(false);
    mock = await startMockServer();
    target = new URL(mock.url);
  } else if (!args.json) {
    printPlan(false);
  }

  requestLib = target.protocol === "https:" ? https : http;
  requestAgent = new requestLib.Agent({
    keepAlive: true,
    maxSockets: concurrency,
    maxFreeSockets: concurrency,
  });

  const stats = buildStats();
  const runStart = performance.now();
  const deadline = runStart + seconds * 1000;
  const cap = requestsCap > 0 ? requestsCap : Number.POSITIVE_INFINITY;
  let nextIndex = 0;

  async function worker() {
    for (;;) {
      const seq = nextIndex;
      nextIndex += 1;
      if (seq >= cap) break;
      const scheduledAt = runStart + (seq / rps) * 1000;
      if (scheduledAt >= deadline) break;
      const waitMs = scheduledAt - performance.now();
      if (waitMs > 0) await sleep(waitMs);
      const plan = planRequest(seq);
      const result = await doRequest(seq, plan.method, plan.input, plan.paid);
      record(stats, result);
    }
  }

  try {
    await Promise.all(Array.from({ length: concurrency }, () => worker()));
  } finally {
    const wallMs = performance.now() - runStart;
    requestAgent.destroy();
    if (mock) {
      await new Promise((resolve) => mock.server.close(resolve));
    }
    const report = summarize(stats, wallMs);
    if (samplesOut) {
      const lines = stats.latencies.map((v) => v.toFixed(3));
      writeFileSync(samplesOut, lines.length ? `${lines.join("\n")}\n` : "", "utf8");
    }
    printSummary(report, args.json);
    const failed = stats.transportErrors + stats.httpErrors;
    process.exitCode = failed > 0 ? 1 : 0;
  }
}

main().catch((err) => {
  die(err?.message || String(err), 1);
});
