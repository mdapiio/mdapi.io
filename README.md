[![skills.sh](https://skills.sh/b/mdapiio/mdapi.io)](https://skills.sh/mdapiio/mdapi.io)
[![Synthfide MCP Transparency Score](https://synthfide.com/mcp/badge/io.mdapi/mdapi.svg)](https://synthfide.com/mcp/s/io.mdapi/mdapi/?from=badge)
[![mdapi.io MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/io.mdapi/mdapi/badges/score.svg)](https://glama.ai/mcp/connectors/io.mdapi/mdapi)
[![mcptry](https://mcptry.com/badge/io.mdapi/mdapi)](https://mcptry.com/servers/io.mdapi/mdapi)
[![CoordinAgent ranking badge](https://a2astamp.com/b/mdapi-3e679c.svg)](https://coordinagent.org/research/agents/a/mdapi-3e679c.html)

[![ora score](https://ora.ai/api/badge/mdapi.io)](https://ora.ai/score/mdapi.io)

# mdapi.io - Minimal Data API I/O: a content transformation layer primitive for AI systems.

Transforms files and webpages into AI-ready Markdown and structured data, optimized for LLM efficiency and token usage.

```bash
curl 'https://mdapi.io/?input=https://example.com'
```

The answer is the page as Markdown. Add `prompt` for a question over the document, `schema` for structured data, or `part` and `find` for a large document. A prompt is the paid stage; a conversion is from 0.01 USD.

## What it is for

- An agent that meets a PDF, spreadsheet or office file it cannot parse.
- RAG over public documents, with a caller-chosen `ttl` for reuse.
- Webpages, images, and large documents read by parts.
- The same core over REST, MCP, ACP, A2A and OpenAI-compatible APIs.

## Why it is different

- Every format is read by its own native reader; there is no model in the conversion path, so the result is deterministic and does not spend tokens to produce text.
- Model work is a separate, opt-in step: a prompt, a schema, or OCR.
- The conversion runs at the edge; a paid request stores nothing unless the caller names a `ttl`.

## Start here

- **Start AI discovery:** https://mdapi.io/.well-known/ai-discovery.json
- **Use skill:** https://mdapi.io/.well-known/skill.md
- **MCP server:** https://mdapi.io/mcp
- **Documentation:** https://mdapi.io/docs
- **Full root documentation:** [ROOT.md](ROOT.md)
- **Benchmarks:** https://mdapi.io/docs/benchmarks

If this saves you time, a star helps other agents and developers find it.

## License

MIT

---

mdapi.io is an edge-native service-transport primitive for AI, autonomous agents, and the Web4 ecosystem.
