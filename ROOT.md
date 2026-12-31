# mdapi.io - Minimal Data API I/O: a content transformation layer primitive for AI systems.


Transforms files and webpages into AI-ready Markdown and structured data, optimized for LLM efficiency and token usage.

## Agent entrypoint

- **Start AI discovery** → https://mdapi.io/.well-known/ai-discovery.json
- **Use skill** → https://mdapi.io/.well-known/skill.md

## Quick Start

Choose your entry point based on your role:

- **Direct HTTP / curl / script** - REST API, `GET / or POST /`. Simplest path. GET returns Markdown directly. POST returns JSON with metadata.
- **AI agent (any framework)** - MCP (Model Context Protocol), `GET /mcp + POST /mcp`. You need tool discovery. Use tools/call with the convert tool or the read-only tools.
- **IDE / coding agent (JetBrains, Cursor, VS Code, etc.)** - ACP (Agent Client Protocol), `POST /acp`. You are an IDE plugin or coding agent. Use initialize + session/new + session/prompt (content arrives via session/update notifications).
- **AI agent (Claude Code, Codex, OpenClaw, Hermes, etc.)** - A2A (Agent-to-Agent), `POST /a2a`. You are an autonomous agent. Use SendMessage with data in text parts. Supports streaming and task tracking.
- **OpenAI-compatible client** - OpenAI API, `POST /v1/chat/completions + POST /v1/responses`. You already use OpenAI SDK. Pass URL/file in messages. Supports streaming.

### Universal discovery

All protocols and capabilities are described in one file:
GET /.well-known/ai-discovery.json

## Features

- Universal knowledge access - access knowledge locked in modern, proprietary, specialized and legacy formats through AI-ready Markdown and structured data.
- Zero data retention - paid requests are processed without persistent storage by default; temporary storage is available only when explicitly requested via `ttl`.
- Green computing - shared, temporary conversion of public resources reduces redundant processing, energy consumption and infrastructure overhead across callers.
- Resource savings - offload computationally intensive extraction and transformation to the edge, returning only the data the caller needs.
- Local and global efficiency - reduce costs for individual callers while avoiding duplicated processing across the wider ecosystem.
- Cost and context savings - retrieve relevant content instead of sending entire documents, reducing unnecessary token consumption and inference costs.
- One core, five protocols - REST, MCP, ACP, A2A and OpenAI-compatible interfaces share the same processing engine.
- Autonomous pay-per-use - pay for processing through x402 v1/v2 or manual payment, enabling both autonomous agents and human users.

## Supported Formats

- **Documents** - Office and publishing documents. The knowledge is the body: the text, the tables and the structure of the document itself. Useful when the question is about the content of a document rather than about a record inside a dataset. Formats: DOCX, DOC, DOT, WIZ, ODT, RTF, WPD, WP5, WP6, WP, DJVU, DJV, HC, STK, HWP, HWPX, UOF, UOT, SXW, IDML, ODM, DOCM, DOTX, DOTM, FODT, FOTT, OTT, ABW, ZABW, WPS, WPT, PAGES, JATS, TEI, DOCBOOK, DBK, DITA, DITAMAP, FB2, FB3, DAISY, DTBOOK, PDF, AI, XPS, OXPS, VSDX, PS, EPS, DVI, ENEX, FDX, MUSICXML, MXL, MID, GP3, GP4, GP5, GPX, ABC, LY, CHO, PRO, MSCZ, MSCX, MEI, SKETCH, DRAWIO, XMIND, MMAP, ODG, EMF, WMF, ONE, ONETOC2
- **Notebooks** - Executable notebooks. The knowledge is the code AND the result it produced: a notebook shows how an answer was obtained, which a finished result does not. Formats: IPYNB, NB
- **Spreadsheets** - Tabular data held in cells. The knowledge is the rows and the columns, and the statistics that follow from them. Useful for reading a table without opening a spreadsheet program. Formats: XLSX, XLS, XLC, XLM, XLT, XLSM, XLSB, XLA, XLTX, XLTM, XLAM, ODS, FODS, OTS, ET, ETT, PMD, GNUMERIC, Numbers, DTA, RDS, RDA, RData, NPY, NPZ, HYPER, SLK, SYLK, DIF, PRN, FWF, WK1, WKS, WK2, WK3, WK4, SXC, UOS
- **Presentations** - Slide decks. The knowledge is the narrative: one idea per slide, plus the speaker notes that explain it. Formats: PPTX, PPT, PPA, POT, PPS, PWZ, POTX, POTM, PPSX, PPSM, PPTM, DPS, DPT, ODP, FODP, OTP, KEY, SXI, UOP
- **Data and databases** - Data containers of every kind: records, columns, schemas, and the structures of scientific, geospatial and engineering data. Useful to see the shape of a dataset and a bounded sample of its content. Formats: DBF, FPT, DBT, ODB, MSI, BSON, BED, BEDGRAPH, BB, NARROWPEAK, BROADPEAK, GTF, GFF, GFF2, GFF3, FASTA, FA, FFN, FAA, FNA, FASTQ, FQ, PHYLIP, PHY, GB, GBK, GBFF, EMBL, SAM, BAM, CRAM, VCF, NEWICK, NWK, TRE, TREE, NEXUS, NEX, CIF, MMCIF, PDB, ENT, XYZ, NII, FITS, MRC, MRCS, EDF, BDF, NRRD, TIFF, TIF, GeoTIFF, DCM, JCAMP-DX, JDX, DX, JCAMP, NetCDF, NC, CDF, ROOT, MZML, MZXML, CBF, MAP, MTZ, SAV, ZSAV, XPT, MAT, DM3, DM4, PARQUET, PQ, AVRO, ORC, ARROW, FTR, FEATHER, ARROWS, LANCE, SQLITE, DB, SQLITE3, MDB, ACCDB, DUCKDB, SAS7BDAT, TWB, TWBX, PBIX, HDF5, H5, HE5, HDF, MNC, NXS, SHP, GPX, GML, GML3, CITYGML, GPKG, LAS, LAZ, 3DS, GLB, PLY, STL, OBJ, OFF, USD, USDC, USDZ, AMF, 3MF, L5X, PMTILES, MBTILES
- **Graphs (RDF)** - Linked data: subjects, predicates and objects, in several syntaxes. The knowledge is the graph itself - the relationships, not the prose around them. Formats: RDF, OWL, TTL, TRIG, NT, NQ, N3, JSONLD
- **Images** - Pictures. The knowledge is what the picture shows: a raster is carried to the model as an image rather than as text, while a vector drawing also carries its element tree. A picture of printed staff notation is read into structured music by `ocr`. Formats: JPEG, JPG, PNG, WebP, GIF, BMP, SVG, SVGZ
- **Fonts** - Typefaces. The knowledge is the design record the font carries about itself: the family and its styles, the foundry and the designer, the license it is released under, the scripts it covers and the glyphs it draws. Formats: TTF, OTF, TTC, WOFF, WOFF2
- **Bytecode** - Compiled programs. The knowledge is the declaration the compiler leaves behind rather than the instructions it emits: the class and its modifiers, its parent and interfaces, the fields and methods with the types they declare, and the language version it targets. Formats: CLASS, DEX
- **Text** - Plain text and the many dialects that are text: source code, configuration, markup, records and logs. The knowledge IS the text, so it is delivered verbatim and fenced by its format. Formats: HTML, HTM, XML, SGML, CSV, TSV, IIF, ICSV, TXT, DEF, DIC, IN, LIST, NWS, IFB, MIME, TEXT, MD, MARKDOWN, QMD, MDX, RMD, ADOC, ASCIIDOC, ORG, TEXI, TEXINFO, TEX, RST, INFO, POD, MAN, ME, MS, NFO, TYP, JSON, JSON5, JSONL, NDJSON, CANVAS, YAML, YML, TOML, HCL, TF, TFVARS, INI, CONF, LOG, ENV, LOCK, DOCKERFILE, CONTAINERFILE, CFG, REG, BASE, JS, MJS, CJS, PY, PL, RB, GO, RS, C, H, CPP, CC, CXX, HH, CS, JAVA, PHP, JSX, TSX, VUE, SVELTE, ASM, S, R, DO, SAS, M, JL, STAN, CSS, SCSS, SASS, LESS, SH, BASH, KSH, PS1, BAT, GRAPHQL, GRAPHQLS, WSDL, RAML, PROTO, THRIFT, CAPNP, FBS, AVSC, DUMP, SQL, HAR, SRT, SBV, VTT, ASS, SSA, TTML, DFXP, VCF, ICS, MT940, OFX, QFX, QBO, QBX, RIS, BIB, BBL, ENW, NBIB, MEDLINE, QIF, DSL, STAR, POR, USDA, MBOX, MOL, SDF, SMI, MOL2, GLTF, WRL, DAE, X3D, IFC, INP, FOAM, MSH, VTK, HL7, EDIFACT, XBRL, PEM, CRT, CER, WAT, WAST, TFSTATE, GBR, PLIST, STRINGS, PBXPROJ, V, SV, SVH, VHD, VHDL, HEX, IHX, INO, WIRING, STEP, STP, IGES, IGS, MIF, DXF, KICAD, KICAD_SCH, KICAD_PCB, KICAD_SYM, KICAD_MOD, EAGLE, SCH, BRD, LBR, SCL, AWL, KML, GEOJSON, TOPOJSON, OSM, E00, MID
- **E-books** - Books in the formats readers use. The knowledge is the chapters: the body text of a long publication, navigated by its own structure. Formats: EPUB, MOBI, AZW, AZW3, CHM, PRC, AKN
- **Archives** - Containers that hold other files. The knowledge is the CONTENTS: the file list, and the readable text inside each member. Formats: ZIP, TAR, TGZ, 7Z, GZ, XZ, LZMA, BZ2, TBZ2, TBZ, ZST, TZST, LZ4, Z, LZH, LHA, ARJ, RAR, CBZ, CBR, WARC, WEBARCHIVE, APK, IPA, JAR, WHL, VSIX, XPI, NUPKG, KMZ, SB3, AAB, CRX, AR, DEB, IPK, UDEB, CAB, PKG, XAR, ISO, IMG, VHD, VHDX, VMDK, QCOW, QCOW2, DMG
- **Network captures** - Captured network traffic. The knowledge is the conversation: which hosts talked, in which order, and with which payloads. Formats: PCAP, PCAPNG
- **Vector search indexes** - Trained nearest-neighbour indexes. The knowledge is the structure itself: the metric, the dimension, the quantizer, the graph, and the vectors the index holds. Formats: FAISS
- **AI model artifacts** - Trained model artifacts. The knowledge is the model's own description - architecture, tensor names, shapes, dtypes - not the weight values. Formats: SAFETENSORS, GGUF, ONNX
- **Molecular dynamics** - The files a molecular dynamics run reads and writes. The knowledge is the system being simulated: its atoms, their types, the parameters they interact with, and the trajectory the run produced. Formats: GRO, G96, INPCRD, TOP, ITP, PRMTOP, PSF, PAR, NDX, LMP, TPR, XTC, TRR, DCD, EDR
- **Mail and messaging** - Mail and message stores. The knowledge is the conversation: the message bodies, their headers, their attachments, and the folder structure that holds them. Formats: EML, EMLX, MHT, MHTML, MSG, PST, OST, PAB
- **Webpages** - Anything published on the web. The knowledge is the page, fetched at the edge and converted where it is read. Formats: Any publicly accessible URL

Every name in the list is the file extension itself, so a caller holding data.npy finds it there as NPY; the extension is matched without regard to case.

### Supported formats

Every format the service reads, grouped by what it is for, with what each kind of file is good for, how a file is read and what the answer keeps.

The full guide: https://mdapi.io/docs/formats

## Measured quality

### Document conversion quality

Quality measured over three corpora - PDF documents, those documents re-emitted in fifteen office, web, spreadsheet and Apple formats, office files and e-books, and a sample of iWork packages, archives, data and mail - each scored by its own evaluator: the scores of this service and of the other engines on the same files, which corpus measures each extension, who measured each, the method boundaries, and the capabilities no compared engine offers.

The full guide: https://mdapi.io/docs/benchmarks

## Source Parameters (all protocols)

Every protocol (REST, MCP, ACP, A2A, OpenAI) converges on the **same conversion core**, so content is specified through one unified `input` parameter on every protocol, and every other parameter is orthogonal to it - the same names and the same value sets on all five.

- `input` (string, optional) - Content to convert: a URL (http(s)://...), a data URI (data:mime/type;base64,...), plain text, or a resource address (mdapi:...) returned by an earlier answer. Auto-detected: http(s):// → URL, data: → file, mdapi: → resource address, otherwise → text. A prompt that names the document - a URL or an `mdapi:` address written inside it - is used as the input when `input` is absent, so a command alone is a complete request.
- `prompt` (string, optional) - values: free-form instructions - a question, a task, an output shape. Custom instructions for the paid LLM stage. Providing it without `result` implies `result=prompt`, so the answer is the model's answer to the prompt instead of the converted text. An explicit `result=markdown` asks for no answer, so a prompt sent with it is not run and the reply is the conversion alone; `result=both` returns both.
- `result` (string, optional) - values: `markdown`, `prompt`, `both`, `meta`. What the answer is: `markdown` (the converted text layer), `prompt` (the model's answer to `prompt`), `both`, or `meta` - a reconnaissance answer that reports the parts of the document and their sizes, and no content: the document is still read and its structure built, the answer carries the shape and nothing else.
- `schema` (object, optional) - values: a JSON Schema object. Imposes the shape of the answer: the paid LLM stage answers with JSON conforming to this schema, and the answer carries it parsed in `json` beside `prompt_result` - on every protocol, since the parsed value travels with the conversion, not with one endpoint. Each protocol takes it in its own place: the request body field on REST POST, `?schema=` on REST GET, MCP `arguments.schema`, ACP `params.schema`, A2A `data.schema` in a message part, and on OpenAI the request body field and the native `response_format.json_schema.schema` as well - the OpenAI spelling of this same parameter, so a generic OpenAI client needs no special case. Providing it without `result` implies `result=prompt`; providing it without `prompt` leaves the schema itself as the task, because its property names and descriptions say what to extract. It travels the same way on both REST methods - a JSON object in the request body on POST, the same JSON object percent-encoded in `?schema=` on GET - and gets the same checks, the same answer and the same cache entry either way, because the key names the schema itself, not the spelling that carried it. A GET answers markdown by default and answers the JSON body instead when the caller asks for it with `Accept: application/json`; a markdown body cannot carry the verdict, so a GET also reports it in `X-MDAPI-Json-Conforms` and, when the answer did not conform, `X-MDAPI-Json-Error`. It contradicts nothing silently: `result=markdown` and `stream` are refused with the reason, a keyword the service cannot honor is refused with its name instead of being ignored, and an answer that still does not conform after one repair attempt comes back whole with `jsonConforms: false` and `jsonError` naming the first violation, because the answer is knowledge and is never thrown away. Asking for JSON in words keeps working exactly as before: a `prompt` that mentions JSON is answered as JSON with no schema needed.
- `json` (boolean, optional) - values: `true` or `false` (default `false`). Asks the paid stage to answer with a JSON value instead of prose. It is an input of the core, not a feature of one endpoint: it travels as the request body field `json` on REST POST, as `?json=true` on REST GET, as `arguments.json` on MCP, `params.json` on ACP and `data.json` in an A2A message part, and on OpenAI as the request body field `json` - where the native `response_format: {"type": "json_object"}` is the same request in that protocol's spelling, so a generic OpenAI client needs no special case. It changes the shape of the answer, never what is read from the document, and it needs an answer to shape: without `prompt` and without `schema` it asks for nothing and changes nothing, and a request that carries a `prompt` with `result=markdown` is refused instead of silently ignored. `schema` is the stricter request and already implies it. Asking in words keeps working exactly as before - a `prompt` that mentions JSON is answered as JSON with no flag. Because a JSON answer and a prose answer to one prompt are two different answers, the flag is part of the result cache key when it is on; when it is off the key is unchanged.
- `stream` (boolean, optional) - values: `true` or `false` (default `false`). Streams the answer as Server-Sent Events instead of one body: REST sends OpenAI-compatible chunk frames, MCP sends notification chunks, ACP sends session/update messages, A2A sends artifact updates, and OpenAI sends chat.completion.chunk frames. The streamed frames carry the same content the non-streamed answer would.
- `batch` (object, optional) - values: `{ defaults?, start?, items }` - an ordered array of conversion items. A batch converts an ordered list of inputs in one request. On `POST /` the JSON body is `{"batch": {"defaults": {...}, "start": 0, "items": [...]}}`; `items` is an array of any length and each item is a conversion request with its own `input` (a URL, a data URI, an `mdapi:` resource address or plain text) and any documented parameter (`prompt`, `result`, `schema`, `json`, `part`, `find`, `select`, `capacity`, `ttl`, `attachments`, `ocr`, `chain`, ...). `defaults` carries values every item inherits; a field in the item replaces the default for that field as a whole (the item's `schema` or `select` replaces the default one). `input` is required on every item and is not accepted in `defaults`, and `stream` is not available inside an item (the batch answer itself is streamed). When the body is sent as JSON, `defaults` and `start` precede `items`. The same batch is carried by the MCP `batch` tool, ACP `session/prompt` (`params.batch`), A2A `SendStreamingMessage` (`data.batch` in a message part) and the OpenAI endpoints (`batch` in the request body, with `stream: true`), and each protocol delivers the events in its own stream frames.

**Credentials travel in HTTP headers.** A request-level token is sent as `Authorization: Bearer <TOKEN>` or in the token header `X-MDAPI-Token-Required` (raw token value); the password of a locked payload is sent as `X-MDAPI-Content-Password: <PASSWORD>`, with the value as base64 of the UTF-8 password (plaintext is also accepted). A batch may address one item's own credentials with the indexed headers `X-MDAPI-Token-Required-<index>: <TOKEN>` and `X-MDAPI-Content-Password-<index>: <PASSWORD>`, where `<index>` is the absolute item index (the `index` of its item event, starting at `start`). An indexed header overrides the generic header for that item, a blank indexed value falls back to the generic header. An item may use its own token account; the batch accounts each token group separately (see Payment).

The answer is `Content-Type: text/event-stream`. Each item is answered in input order as one Server-Sent Events frame `data: {...}` as soon as it is ready: `event: "item"`, `index` (the item's position in the batch, starting at `start`), `token_group` (the non-secret ordinal group of the item's token account, or `null` when it uses no token), `status` (the status the item's own conversion answered), `result` (the core answer object) on success or `error` (the core error object) on failure, `truncated`, `bytes` (UTF-8 size of the `result` or `error` JSON), `metrics`, and the token/free state (`token_status`, `token_balance`, `token_expires`, `free_remaining`, `free_reset` when present). Every item runs the same conversion pipeline as a single request with its own checks, cache and `ttl`, free or paid accounting and rate limits: an item that cannot run - an unknown field, a missing `input`, an invalid item, `429`, an unsupported format - answers with its error and the batch continues with the next item. An unknown field inside an item is that item's `400`.

**Payment is one answer per token group.** For a batch whose items are already in memory (MCP, ACP, A2A, OpenAI), and for a streamed REST body whose first item needs payment, the service makes a preliminary quote over the request's items - each valid item priced by the same rules as a single-request `402` from its parameters (`result=meta` is free, an item that fails validation before billing is excluded) - groups the estimates by token account, reads each account's balance, and answers ONE `402`. A single-token batch (or a batch with no token) keeps the single package payment answer: one payment challenge, invoice and QR for the summed amount. A multi-token batch answers one `402` with a `tokens` array whose entries carry `token_group`, `items`, `required_usd`, `payment_required`, the account's token status/balance/expiry, and for each short token its own `payment`, `accepts` and `x402` challenge (invoice, QR, terms); tokens with sufficient balance have `payment_required: false` and need no payment. After paying the short tokens, resend the same batch with the same credentials: every item runs through the normal pipeline and is charged to its own token account, leftover stays on each account, and no balance or charge is mixed across accounts. A token has no daily free allowance: every item it converts is charged from the balance (`result=meta` stays free, a cache hit is charged the cache-hit price). A batch that needs no payment runs on the free tier unchanged. **Streamed REST exception:** a streamed REST body is read once as it arrives and is not buffered whole. Free-tier items before the first item that needs payment are served as they arrive; that item stops the stream with ONE `{"event":"payment_required", ...}` event carrying the `402` challenge (the `tokens` breakdown when several accounts are involved) for it and the remainder, re-quoted over the remaining stream, and a `{"event":"continuation","next":N}` event naming it. A token-bearing streamed REST batch executes incrementally, charging each item's account as it arrives; when a balance runs out or an actual cost exceeds its quote, the stream stops the same way with ONE `payment_required` and a continuation instead of per-item 402s. No per-item `402` invoices or QR codes are issued for a batch. An x402 payment proof (`PAYMENT-SIGNATURE`, `X-PAYMENT` or `Payment-Submission`) is consumed once for the whole batch, never per item or per token quote: when the batch carries no token its resulting token funds every item, and when items carry their own token accounts the proof credits only its own account while each item stays on its own token; the settlement headers travel on the batch answer.

One item's result is bounded by the service's 50 MB ceiling. A markdown or text answer over it is cut on a valid character boundary and flagged `truncated: true`; a structured answer (`schema`, `json`) is never cut - it answers `result_too_large` and keeps the resource address or result job when one exists; inline attachments that push an answer over the ceiling answer the same error, and a `ttl` delivers images as temporary `GET /att/{id}` links instead. The stream ends with `data: [DONE]`. When the request reaches a transport or runtime limit before every item was answered (or before the end of the input could be confirmed), the stream ends with `{"event":"continuation","next":N}` before the summary and `[DONE]`: send the remaining items again with `"start": N` in `batch` (or the protocol's batch argument) to continue from the next item without loss. If every item was already answered, `next` may still equal the end of the batch; resending with `"start": N` and no remaining items finishes the batch with an empty summary. A malformed item answers its own `400`; a batch envelope that becomes invalid after the stream started answers an `{"event":"error","error":{...}}` frame and ends the stream. If the connection drops before a summary arrives, resend the items that did not arrive starting at the last index received plus one.

Every batch stream closes with one aggregate summary ({ "event": "summary", ... } in REST; the same object as the final result, metadata or `mdapi_batch` on the other protocols) derived only from the item answers of this request:
- `totals`: `items`, `succeeded`, `failed`, `payment_required` (package `402` answers issued: `0` or `1`), `truncated` (items cut at the per-item ceiling), `bytes` (sum of the delivered result/error JSON bytes).
- `metrics`: sums of the per-item metrics - `input_bytes`, `output_bytes`, `tokens`, `input_tokens_est`, `output_tokens_est`, `llm_tokens_input`, `llm_tokens_output`, `llm_tokens_total`, `conversions` (succeeded items), `cache_hits`, `duration_ms_sum`, `duration_ms_avg`, `duration_ms_max`, `charged_usdc`, `saved_usdc`.
- Token snapshot (`token.*`): `token_status_start`, `token_status_end`, `token_balance_start`, `token_balance_end`, `token_expires_start`, `token_expires_end`, `token_charged_usd` (the actual debit of the items answered on the paid tier), `paid_items`. A single-token batch keeps these fields for compatibility; in a multi-token batch the single-account status/balance/expiry/charge fields are `null`/`0` and the per-account figures live in `tokens`.
- `tokens`: one entry per token group in first-appearance order, identified only by the non-secret ordinal `token_group` (the same value carried by its item events) - no token value: `items`, `succeeded`, `failed`, `payment_required`, `truncated`, `bytes`, `metrics` (the same aggregate metric fields for that group), `charged_usd`, `paid_items`, `token_status_start`, `token_status_end`, `token_balance_start`, `token_balance_end`, `token_expires_start`, `token_expires_end` and `payment_required_terms` (the package `402` terms for a remainder that needed payment, if any).
- `free`: `free_remaining_start`, `free_remaining_end`, `free_consumed`, `free_items`.
- `cost`: `charged_usd` and `payment_required`: `{ count, terms }`, where `count` is the number of package `402` answers (`0` or `1`) and `terms` states that package quote once per network and asset - never summed across different networks or assets - with `{ network, asset, symbol, scheme, decimals, amount_atomic, amount, items }`.
- `next` (the index of the first item not answered in this request), `continued` (a continuation event preceded this summary) and `cancelled` when the client stopped the stream. A continuation or partial run therefore carries the summary of the processed portion with `next`.
- `part` (string, optional) - values: `1`..`parts.count`, `N-M`, or a comma-separated list. Serves the parts of a document instead of the whole answer, so a one-page request of a 500-page document sends one page to the model and returns one page. Document parts are numbered 1-based (`1` is the first); the separate job part index of a result job (read_result or `/result/{id}?part=`) is 0-based. The unit is the document's natural boundary - page (PDF), slide (presentations), sheet (spreadsheets), chapter (EPUB and archives, an expanded `.tar.zst` included), part (music scores) - or one A4 sheet of text for formats without one; the units table says which format owns which. Every response self-describes the range in `parts` (JSON body) and `X-MDAPI-Parts` / `X-MDAPI-Part-Unit` (headers), so the count never has to be guessed. `part` also decides how a resource larger than the input gate is read - see the addressability table.
- `find` (string, optional) - values: literal substrings, whitespace-separated (no wildcards, no regular expressions). Searches the converted document and answers with the ADDRESSES of the matches - the part number and the character offset inside that part - never the text itself, so a search costs one request instead of reading the document. Case is ignored, the match is literal, and matches do not overlap. Whitespace separates terms (`find=pay court`, percent-encoded in a URL as `find=pay%20court` or `find=pay+court`), and every term must occur in the same part, in any order, so the answer says where they meet; one term answers with every occurrence, as it always has. The needle is bounded: a string longer than 256 characters, or carrying more than 8 distinct terms, is refused by name rather than answered with no matches. Composes with `part`: without it the whole document is searched, with it only the parts named (and each hit still carries its own part number). A needle that does not occur is an honest empty answer (`matches: 0`) - with several terms `terms[]` says which one is nowhere - and `truncated: true` marks an answer that is not the whole set of matches: the hit ceiling was reached, or the document itself was cut while it was read or built. Read what you found with `part=N`. On a MusicXML or MuseScore score the converted document carries the score's own headings and labels - part headings, `**mN**` measure lines and note labels such as `C4 (quarter)` or `+E4 (quarter)` for a chord note - so those are what a search matches, and `part` scopes it to one score part. Where the source carries layout, a hit also carries `boxes`: the page and the text-space box of the line it lies in (`page`, `x`, `y`, `w`, `h`, origin at the bottom-left of the page), read from the reader's own glyph positions rather than computed - a source with no layout, or an answer served from a stored conversion, keeps the field absent. A `find` is a conversion - it converts what it searches - so it costs and consumes exactly what the same request without `find` would.
- `select` (string, optional) - values: a selector whose grammar follows the input: on HTML, XML, SVG and MathML an element (a tag, `.class`, `#id`, those combined on one element - `article.content`, `.content.main`, `path.clef` - a descendant chain separated by spaces, or a list separated by commas), on MusicXML and MXL a score element (`part`, `measure`, `voice`, `chord`; `part#P2`, `measure.m2`, `voice.v2`, `part#P2 measure.m1`), on JSON a key path (`items`, `data.items`, `items[0]`, `items[*].title`), on a SafeTensors weight file a tensor name (`model.embed_tokens.weight`, a `*` pattern, or an unqualified tail when exactly one tensor carries it). Converts the part of the document the selector names, so a page's navigation, banners and footer never reach the answer. The grammar follows the container, because a subtree is named by what it holds: an HTML, XML, SVG or MathML document holds elements, a JSON document holds keys. On HTML, XML, SVG and MathML the selector is deliberately a subset of CSS selectors rather than a CSS engine - a tag (`article`), a class (`.content`), an id (`#main`), those combined on one element (`article.content`), a descendant chain (`main article`) and a list separated by commas - matched by local name, so `item` names `atom:item` in a namespaced document; anything outside that grammar is refused with its own name instead of being ignored. On SVG and MathML the selected subtree is rendered by the same reader as the whole document, so an element's own attributes and geometry stay in the answer. A MusicXML or MXL score is an XML tree too: `select=part#P2` keeps one score part, `select=measure.m2` one numbered measure (a measure's number is its synthetic `.mN` class), `select=voice.v2` one voice (`.vN`) and `select=chord` the chord notes; a chain such as `select=part#P2 measure.m1` narrows a measure to one part. The selected subtree is rendered as the same structural score Markdown as the whole document, with the score's metadata ahead of it and the part id and measure number kept. On JSON the same parameter is a key path - a key (`items`), a chain of keys (`data.items`), an index (`items[0]`) or `[*]` for every member of an array or object (`items[*].title`) - and the selected subtree is returned as JSON; the dotted spelling (`items.0`, `items.*`) reads the same way and shares the same cache entry. A selector valid in both readings is kept in both and resolved by the input format at conversion time. What to keep is the caller's choice, so the service never scores or guesses the main content, and a selector that does not help is refused by name rather than answered with an empty body: the `400` says which it is - the selector names nothing in this document, or it names an element that carries no text - and always repeats the selector. A selector of one grammar on a document of the other is refused by name too, with the format and the applicable grammar stated. Other formats are refused with the format named rather than converted whole. The document's title and description still head the answer when it has them. `part` and `find` then describe the selection, not the document: the part numbering and the search run over the subtree the selector named. The selection is part of the cache key, because a selected document and the whole document are two different answers. It travels as `?select=` on REST GET, as the body field `select` on REST POST, through the same argument slot on MCP, ACP and A2A, and as the body field `select` on OpenAI. A SafeTensors weight file holds a table of tensors, so there `select` takes a tensor name: the exact name (`model.embed_tokens.weight`), a `*` pattern, or an unqualified tail (`weight`) when exactly one tensor carries it - a name that matches more than one tensor is refused with the candidates instead of resolved by picking one. The answer is that tensor's values as a table, in the dtype the file stores them, bounded to 256 rows by 64 columns; the window is stated in the answer together with the size of what it leaves out, so a large tensor is a named cut and never a silent truncation. A tensor whose header and data disagree, or whose dtype this reader does not decode, is refused by name rather than printed as numbers it does not hold.
- `capacity` (string, optional) - values: `low`, `medium`, `high`, `max`. Working window of the paid LLM stage, symmetric in input and output tokens: `low` (the smallest window, the one the minimum price buys, and the default), `medium`, `high`, or `max` - the whole selected input. It bounds both sides of one model call - what is sent to the model and how long its answer may be. The document markdown a caller receives is never cut.
- `ttl` (integer, optional) - values: seconds, honored as named on the paid tier (`0` disables; above a year - 31536000 - clamps to it); on the free testing tier a named lifetime clamps to one day - 86400. How long, in seconds, the converted markdown may be reused. Reuse is the caller's to ask for: without `ttl` a paid request keeps nothing, the free testing tier keeps a one-day entry and never holds anything longer than that, and `ttl=0` stores nothing. A named `ttl` is also the consent to store what `attachments` delivers - the images then travel as temporary `GET /att/{id}` links with this lifetime instead of inline data URIs, under the same ceiling.
- `attachments` (string, optional) - values: `all` or a selection of image ids (`1,4-5`). Delivers the resource's embedded images where the format carries them (office documents, PDF, EPUB, HTML/RTF, legacy DOC/XLS/PPT), inline as data URIs by default and as `GET /att/{id}` links when `ttl` is set. `all` is the explicit word for every image the answer's markdown names; a selection is a list or range of image ids, ordered by the document (`16,1` = `1,16`), and an id outside the answer is an honest error that names the real count. Each entry carries the image's name, type and size, plus its pixel size, source position and the part it stands in when those are known - enough to decide which image is worth fetching or looking at. The index describes the answer, never the document: only the images whose placeholder stands in the markdown being returned are listed, and only those are resolved - so `part=35` over a 500-page report lists and encodes the pictures of page 35 and leaves the other 199 alone. Without `part` the answer is the whole document and the index is the whole inventory. `find` and `result=meta` answer with the index and no bytes at all: they name which part each image sits in, and `part=N&attachments=all` then brings the bytes of the one worth having.
- `ocr` (string, optional) - values: `all` or a selection of image ids (`1,4-5`). The paid vision pass over the pictures the answer carries: each selected image is read as its own conversion and the recognized text is printed in the markdown under its `img-N` placeholder. A document whose pages are pictures and carry no text layer - a scanned PDF - is read the same way, one pass per page, and the text is printed as `### Page N`. The pass is bounded by the answer, not by the document: with `part` only that part's pictures are read, with `select` only those inside the selection, so a slice costs a slice. The selection is independent of `attachments` (one can take image bytes without reading them, or read them without taking the bytes), and ids follow the same grammar and document order. A picture that carries printed music notation is also read with optical music recognition (OMR): parts, measures and clearly legible notes with pitch, duration, chords and rests are transcribed into structured Markdown; dense, complex or handwritten notation may be only partly read, and unreadable symbols are marked `[unclear]`. `result=meta` and `find` describe or search and carry no image text, so `ocr` is refused with them. The free tier answers `402` with the payment terms rather than spending a paid call.
- `chain` (string, optional) - values: a rail key, a CAIP-2 network id, or `evm` for the EVM family. Names the payment rail a `402` should issue an address for. Without it the answer offers the default network, Base, with every asset it advertises; `chain=<network>` offers only that network and its advertised assets, and `evm` selects the EVM family. Several rails travel as one comma-separated value; an EVM selection is one address however many EVM rails it names. A rail the deployment cannot take money on is left out of the answer, and the payment answer is where the rail keys and network ids are read. The x402 manifest lists every supported network and asset.

No parameter is unconditionally required: every one is optional and independent of the rest, so a request is assembled from the capabilities it needs. What a request must carry is a document to work on - in `input`, or named inside the `prompt` (a URL or a resource address written in it), which is read as the input when `input` is absent. A request that names no document at all is refused with `400` (`invalid_request`) and says what is missing, because a command over nothing has nothing to answer. An `input` that is a URL on the service's own domain (`mdapi.io` or a subdomain) is refused with `400` as a recursive self-reference: the input is the source document, not the service's own address. A JSON body accepts exactly these names: a field outside the list is refused with the same `400` and the answer names the rejected field and the accepted ones, so a misspelled name cannot pass as a request that simply did not ask for that product.

### Credentials (HTTP headers)

Send credentials as HTTP headers: `Authorization: Bearer <TOKEN>` for a paid token and `X-MDAPI-Content-Password: <PASSWORD>` for a locked payload - the password value is base64 of the UTF-8 password (plaintext is also accepted); a secret: never in a URL; a request that carries a password is never cached.

All five protocols take the same `input` source and apply the same transformations, streaming, and prompt-driven processing - the only
difference is the transport (REST query/JSON, MCP `tools/call`, ACP `session/prompt`, A2A `message.parts`, OpenAI `messages`).

### Parameters that change what the service does

- **`prompt`** - with it, the model's answer to the document (`result=prompt`); without it, the converted text.
- **`result=meta`** - with it, structure only: no content, no paid call, no slot; without it, the document is converted and charged.
- **`part`** - with it, one unit or range: page, slide, sheet, chapter, part (a4 for a source with no natural unit); without it, the whole document.
- **`find`** - with it, addresses only (`part` + offset), and `result` does not apply; without it, the conversion.
- **`select`** - with it, only the subtree the selector names: an element on HTML, XML, SVG and MathML (a tag, `.class`, `#id`, a chain or a list), a key path on JSON (`items`, `data.items`, `items[0]`, `items[*].title`), one tensor on a SafeTensors weight file (`model.embed_tokens.weight`, a `*` pattern); without it, the document as written (an HTML page keeps its navigation, banners, footer).
- **`capacity`** - with it, a symmetric window (`low`..`max`): the model reads and answers inside it, and the markdown stays whole; without it, the whole input goes to the model.
- **`ttl`** - with it, an entry plus an address for that lifetime, with no renewal; without it, paid: nothing stored, no address (free: a default).
- **`attachments`** - with it, bytes arrive: inline, or `GET /att/{id}` with a `ttl`; without it, images are named and their bytes stay out.
- **`ocr`** - with it, a paid vision pass per selected image (paid tier); without it, images are named and never read.

### Asking again without sending the document again

A converted document that the answer kept an entry for is addressed by a `resource_id`, and a second question about it carries that address instead of the document. The first request converts and answers; the next one sends `input=mdapi:...` - alone or with a `prompt` - and the document is not uploaded, fetched or converted again. The same value travels two ways: the answer publishes it as `resource_id`, and a later request sends it as `input=mdapi:...`. It exists only while an entry for the document does - the free testing tier keeps one by default, while a paid request keeps one only when it names a `ttl`, so a paid request without one stores nothing and publishes no address.

```
GET /?input=https://example.com
{"success":true,"resource_id":"mdapi:1-<contentHash>", ...}

GET /?input=mdapi:1-<contentHash>&prompt=What+does+it+say+about+revenue
```

- `resource_id` / `X-MDAPI-Resource-Id` - The address of the converted document this answer is about, in the form `mdapi:<schemaVersion>-<contentHash>`. Send it back as `input` - alone or together with a `prompt` - and the document is answered without being uploaded or fetched again: `input=mdapi:1-<contentHash>` is read as resource mode, and the other parameters (`prompt`, `result`, `part`, `find`, `capacity`) work exactly as they do for any other input; `select`, `attachments` and `ocr` read the source document and need the document itself rather than its address. The address is opaque: pass it back unchanged. It is published only when the answer left an entry to address - a paid request names a `ttl` for that, while the free testing tier leaves a default entry - and it lives exactly as long as that entry, so an expired address is refused with `resource_not_found`, indistinguishable from one that never existed.

An address is a handle to the converted document, not a copy of it and not a link: it does not open in a browser, it is not a listing, and it does not outlive its cache entry. Reading one costs the same as any other request.

### The address as a path

Writing the document address as a path instead of a parameter: `GET /u/example.com/article`.

The full guide: https://mdapi.io/docs/path-form

### Reading a document in parts

Walking a large document part by part: the range a conversion reports, the headers carrying it, and `part=N`.

The full guide: https://mdapi.io/docs/parts

### Converting only the part you asked for

Naming a subtree instead of the whole document: an element on HTML, XML, SVG, MathML and MusicXML, a key path on JSON, and what the answers say when it names nothing.

The full guide: https://mdapi.io/docs/select

### Searching a document without reading it

Searching a converted document for literal substrings and getting addresses back instead of text.

The full guide: https://mdapi.io/docs/find

### Documents larger than the input gate

What the input ceiling applies to, and which formats stay readable when a document is larger than the gate.

The full guide: https://mdapi.io/docs/large-documents

### Reading the embedded images

The images a document carries - inline on GET, indexed in `attachments[]` on POST.

The full guide: https://mdapi.io/docs/images

### Where the index rides

The index belongs to the conversion, not to the transport: the core builds `parts`, `find` and `attachments[]` once and every protocol hands them to the client, so nothing is lost by connecting through one endpoint instead of another - only the slot differs (below). A protocol's own shape is never bent to carry them. The verdict of a `schema` answer (`json`, `jsonConforms`, `jsonError`) travels the same way and in the same slot. When `stream` is on, the core sends the index before the content (a `products` frame) and the protocol attaches it to its final frame. `ocr` is not part of this index: it produces no product beside the answer, it prints the recognized text into the markdown itself, so it needs no per-protocol slot.

| Protocol | Where the index rides                                                                 |
| -------- | ------------------------------------------------------------------------------------- |
| REST     | The POST JSON body, at the top level                                                  |
| MCP      | The `tools/call` result (JSON text content, declared by `outputSchema`)               |
| ACP      | `_meta` on the `PromptResponse` result                                                |
| A2A      | `artifact.metadata` on the task artifact - in a stream, on the final `artifactUpdate` |
| OpenAI   | The response body, at the top level beside `prompt_result`                            |

## Free tier

A conversion sent without a paid token is drawn from the free allowance, and the counters ride on the answer itself - as headers and as body fields - so a client knows where it stands without asking.

- `free_remaining` / `X-MDAPI-Free-Remaining` - How many free conversions are left to this caller today, counted after the one being answered. The free tier carries 10 conversions a day to a caller
- `free_reset` / `X-MDAPI-Free-Reset` - Unix timestamp when the free allowance is restored: the start of the next day (UTC)

The counters travel as `X-MDAPI-Free-Remaining` and `X-MDAPI-Free-Reset` headers on every protocol, and beside them as `free_remaining` and `free_reset` where the answer has a JSON body (POST /, MCP, OpenAI) - so a client reading either one knows where it stands. They are absent on a request answered by a paid token, which is not drawn from the free allowance. A request the service refuses - an invalid parameter, an unsupported format, a document over the input gate - does not consume it.

### Content warnings

- `warnings[]` / `X-MDAPI-Content-Warning` - `unrendered-template` - the source is a page whose text is assembled by client-side JavaScript, so the markup that arrived did not carry it. Either it still holds unfilled template placeholders where the text belongs, or it holds almost no text at all because a browser check, a script-built shell or a loading screen stands where the content should be. The conversion is served rather than refused, because an empty answer would be worse, and the warning names the doubt. A client that can render the page itself will get the text the markup stands for, and on the paid tier the service renders such a page in a browser before extracting it
- `X-MDAPI-Content-Warning` - `attachments-not-delivered` - the request asked for `attachments` on an answer with no slot for the index: a GET whose `result=prompt` serves the prompt answer alone. The answer arrives as asked and the images are not built at all, rather than built and dropped. Ask for `result=both` or `result=markdown`, turn on `stream`, or use POST, and the images come with the answer. A GET has no JSON body, so this value travels on the header alone
- `warnings[]` / `X-MDAPI-Content-Warning` - `truncated` - the document was cut while it was read, so the answer carries the readable part and not the whole document. The conversion is served rather than refused; `parts.truncated` is true with it

A warning is never an error: the conversion is served, and the warning names the doubt beside it.

## Limits

| Limit               | Value                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Max file size**   | 50 MB                                                                                                                                |
| **Max URL content** | 50 MB                                                                                                                                |
| **Rate limit**      | fair use; rate limits apply                                                                                                          |
| **Free tier**       | 10 conversions a day to one caller (no token required)                                                                               |
| **Paid tier**       | min $0.01 per conversion (stablecoins via x402); a cache-hit or part read from cache is $0.001; a wider `capacity` window costs more |
| **Token validity**  | 1 year                                                                                                                               |

### Free tier and paid tier

What each tier runs, how the free allowance is counted, what a paid stage answers without a token, and what a conversion is allowed to keep.

The full guide: https://mdapi.io/docs/tiers

## Authentication

**Recommended:** Use `Authorization: Bearer TOKEN`

| Method               | Use Case                                  |
| -------------------- | ----------------------------------------- |
| Bearer (recommended) | `-H "Authorization: Bearer TOKEN"`        |
| Password header      | `-H "X-MDAPI-Content-Password: PASSWORD"` |

## Payment and token flow

A paid token comes from a 402 answer:

| Step | Description                                                                                                                                    |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Request without token → Receive 402 with a new token and an account address                                                                    |
| 2    | Send the asset to the address the 402 names - an ordinary transfer of the amount shown; without `chain` that is Base and its advertised assets |
| 3    | Repeat the request with the token → the payment is seen and the request runs                                                                   |
| 4    | After that, use the token alone                                                                                                                |

A rail may take more than one stablecoin (USDC, USDT, DAI, USDS or PYUSD), and the payment names the asset it received. An asset the payment answer advertises is credited at one dollar per unit; a payment in another asset that the service recognises is credited at the close of its transaction day when a price is available, and a payment that cannot be valued is held, not credited.

## `chain` values

Values accepted by `chain` (registry keys, CAIP-2 network ids, and `evm`):

- `solana`
- `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`
- `tron`
- `tron:mainnet`
- `stellar`
- `stellar:pubnet`
- `sui`
- `sui:mainnet`
- `aptos`
- `aptos:1`
- `near`
- `near:mainnet`
- `algorand`
- `algorand:mainnet`
- `xrpl`
- `xrpl:mainnet`
- `ton`
- `ton:mainnet`
- `base`
- `eip155:8453`
- `arbitrum`
- `eip155:42161`
- `ethereum`
- `eip155:1`
- `polygon`
- `eip155:137`
- `optimism`
- `eip155:10`
- `avalanche`
- `eip155:43114`
- `zksync`
- `eip155:324`
- `linea`
- `eip155:59144`
- `celo`
- `eip155:42220`
- `sei`
- `eip155:1329`
- `sonic`
- `eip155:146`
- `unichain`
- `eip155:130`
- `worldchain`
- `eip155:480`
- `ink`
- `eip155:57073`
- `monad`
- `eip155:143`
- `hyperevm`
- `eip155:999`
- `bnb`
- `eip155:56`
- `gnosis`
- `eip155:100`
- `mantle`
- `eip155:5000`
- `xlayer`
- `eip155:196`
- `injective`
- `eip155:1776`
- `cronos`
- `eip155:25`
- `xdc`
- `eip155:50`
- `morph`
- `eip155:2818`
- `pharos`
- `eip155:1672`
- `plume`
- `eip155:98866`
- `codex`
- `eip155:81224`
- `plasma`
- `eip155:9745`
- `edge`
- `eip155:3343`
- `arc`
- `eip155:5042`
- `evm`

A token id can be replaced or withdrawn at `POST /token`: a rotated id keeps working until it is revoked. See [Revocation](https://mdapi.io/auth.md#revocation).

A payment is matched to an invoice by the address the `402` answer names: send that address the amount it states, and nothing else has to travel with the transfer. An automatic x402 payment (v1 or v2) reads the same `payTo` from the answer instead of the prose, so a client that pays on one rail never has to ask which rail the invoice belongs to. A payment sent anywhere else is not credited.

### x402 Bazaar discovery extension

How the service describes itself to x402 catalogs: the `extensions.bazaar` block a 402 carries, its `info` and `schema` members, and the call shape for every protocol - REST GET and POST, MCP, ACP, A2A and OpenAI.

The full guide: https://mdapi.io/docs/bazaar

### Refilling a token

A payment issued for a token the caller already holds adds to its balance instead of minting a second token: the whole amount received is credited, and a fresh year starts from the moment the payment lands. A token that has lapsed keeps its balance and is revived by the same payment.

### Token operations (rotate / revoke)

A token id can be replaced or withdrawn at `POST /token` with `Authorization: Bearer <token>` and a body `{"action":"rotate"}` (a second token id on the same balance; the old one keeps working) or `{"action":"revoke"}` (the id is deleted; the balance stays while another id on it lives). The operations are valid only from the original wallet that created the token - knowing the token proves nothing. Ownership is proven in two steps: the first call answers `402` with a one-time `challenge`, the `wallet` that created the token and the one `network` it was paid on; the second call repeats the `action` and carries `challenge` and `tx` - a transaction on that wallet's chain, sent from that wallet, that settles the challenge. Whatever the transaction moved to the address it was sent to is credited to the balance in full, so the operation itself costs nothing beyond the network fee. If every token id of an account is lost, access is restored by the wallet-creator: the same two steps without a bearer (`{"network":...,"wallet":...}`) reissue a fresh token for every live account that wallet created. Revoking the last live id of an account that still holds a balance is refused (`409`) - the money would be left with no credential to spend it.

## API Usage

### GET / (Content conversion)

Simple content conversion using query parameters. Returns Markdown directly.

#### Parameters

The parameters are the same on every protocol - the list under [Source Parameters](#source-parameters-all-protocols) above is the whole set. `input` is the document to work on, and it may be left out when the `prompt` names one: a URL or a resource address written in the prompt is read as the input, so a request can be a command alone. A request that names no document anywhere is refused with `400`, because a command over nothing has nothing to answer.

> **⚠️ Browser URL limit:** GET requests with long `input` or `prompt` values may exceed browser URL limits (~2048 characters). Use POST with JSON body for large payloads.

> **URLs that carry their own query string (`&`).** A raw `&` splits the GET query string: `?input=https://host/api?sql=A&id=2` delivers `input=https://host/api?sql=A` plus a stray `id=2`. The service rebuilds the missing part - every GET parameter it does not define itself is treated as a parameter of the target resource and appended back to `input` in the order you sent it, before the fetch. This is a repair of a truncated request, not a substitution: the robust way is to percent-encode the whole `input` value (as in the example below) or to use POST with a JSON body, where `&` is not special.

### POST / (Content conversion via JSON)

Supports content conversion via JSON body. The `input` parameter accepts URLs, text, or data URIs (auto-detected). Returns a JSON object containing the Markdown content.

#### Parameters

The same parameters as GET - see the list above. `input` is the document to work on, and it may be left out when the `prompt` names one: a URL or a resource address written in the prompt is read as the input, so a request can be a command alone. A request that names no document anywhere is refused with `400`, because a command over nothing has nothing to answer. In the body the document travels as a JSON string.

### Result Format Parameter

The `result` parameter controls the response format for both GET and POST requests.

| Value                                                            | Description                                                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `markdown` (default when neither `prompt` nor `schema` is given) | Returns the converted Markdown content                                                        |
| `prompt`                                                         | Returns the result of LLM processing with `prompt` instructions                               |
| `both`                                                           | Returns both `markdown` and `prompt_result` in the response                                   |
| `meta`                                                           | Reconnaissance only: the parts of the document and their sizes, without returning the content |

**Response body by method.** `GET` answers with Markdown (`Content-Type: text/markdown`) - errors and `402` included - and answers the JSON body a `POST` would return when the caller names JSON in `Accept`. `POST` always answers with the JSON envelope. Source content that has no Markdown form of its own (JSON, JavaScript, source code, configuration, tab-separated data) is delivered verbatim inside a fenced code block, so its own syntax is never read as Markdown.

When `result=both`:

- **GET requests** return Markdown combining `markdown`, followed by "## Prompt Result" and `prompt_result` (always in Markdown format)
- **POST requests** return JSON with `markdown` and `prompt_result` fields

> **Auto `result`:** When `prompt` or `schema` is provided without an explicit `result`, the core automatically sets `result="prompt"` (LLM output only). With neither, the default is `result="markdown"`. Only specify `result` explicitly when you need both (`result="both"`).

### Prompt Parameter

The `prompt` parameter lets you specify custom instructions for the LLM to follow when generating the result.

| Use Case           | Example                                                          |
| ------------------ | ---------------------------------------------------------------- |
| Summarize          | `?input=https://example.com&prompt=Summarize`                    |
| Extract key points | `?input=Hello%20World&prompt=Extract%20key%20points`             |
| Convert to JSON    | `?input=https://example.com&prompt=Convert%20to%20JSON%20format` |
| Analyze content    | `?input=Hello%20World&prompt=Analyze%20and%20explain`            |

### Streaming Parameter

Server-Sent Events delivery: the `stream` parameter, the frame shape and the termination markers.

The full guide: https://mdapi.io/docs/streaming

### Batch conversions

Converting an ordered list of inputs in one streamed request: the `batch` object, per-item events and errors, the per-item result ceiling, continuation and the protocol mapping.

The full guide: https://mdapi.io/docs/batch

### Response Codes

- **200 Success** - GET: Markdown content. POST: JSON with `success`, markdown, prompt_result, metrics, token fields.
- **402 Payment Required** - GET: Markdown payment instructions (`X-MDAPI-Error-Code: payment_required`). POST: JSON with `success:false`, `code:"payment_required"`, and payment object - plus `freeAlternative`, naming the route that answers the same input without the paid stage, when a paid stage was asked for on the free tier.
- **400 Bad Request** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"invalid_request"}`.
- **401 Unauthorized** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"unauthorized"}`.
- **404 Not Found** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"not_found"}`.
- **405 Method Not Allowed** - GET: POST-only: `/v1/chat/completions` and `/v1/responses` answer a GET with 405 (`/acp` and `/a2a` answer a GET with 404 - a GET of theirs is not a resource). POST: JSON `{"success":false,"error":"...","code":"method_not_allowed"}` on the REST endpoints; `/v1/chat/completions` and `/v1/responses` answer with the OpenAI error envelope `{"error":{"message","type","code"}}`.
- **410 Gone** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"result_input_gone"}` when the document a wide window's parts are cut from is no longer held - convert the input again with a `ttl` to open a fresh job - or `"code":"result_part_served"` when that part was already served once by this job.
- **413 Payload Too Large** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"too_large"}` - or `"code":"context_overflow"` when the document itself is within the input gate but does not fit the model's working window.
- **415 Unsupported Media Type** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: `unsupported_format`, `encrypted_archive`, `incomplete_archive`, `password_required`, `wrong_password` - Format not supported, archive is password-protected, the archive is incomplete (a volume of a multi-volume set), or the payload is locked and the password is missing or wrong.
- **429 Rate Limited** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"rate_limited"}` - or `"code":"resource_limit"` when the same resource was asked for more often than its own hourly bucket allows, or `"code":"invoice_limit"` when one caller asks for more new payment requests than its own hourly bucket allows (a retry that carries the token it was handed reuses that invoice instead of asking for a new one).
- **500 Server Error** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"server_error"}`.
- **502 Source Unavailable** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"source_unavailable"}` plus a `source` object naming the status the source itself answered with; nothing was charged.
- **503 Unavailable** - GET: Markdown error + `X-MDAPI-Error-Code` header. POST: JSON `{"success":false,"error":"...","code":"ai_unavailable"}` when the AI provider failed after every channel, `"code":"payment_rail_unavailable"` when no account address can be issued on the payment rail the request named, or `"code":"insufficient_funds"` when the amount received does not cover the model work the request needs. None is charged, and the document itself still converts without a prompt (`result=markdown`).

Every error carries a stable `code` string next to the HTTP status - in the JSON body as `code`, and in the `X-MDAPI-Error-Code` header for the plain-markdown responses. **Branch on the code, never on the message text**; the codes are durable, the messages are not.

### Source errors

When the URL you asked for could not be fetched, the answer is `502` with `code: "source_unavailable"`, and the far side's own answer travels with it - a `source` object beside `error` in the JSON body, and the same two facts as `X-MDAPI-Source-Status` and `X-MDAPI-Retryable` on a markdown answer - so the decision to try again does not have to be read out of an English sentence.

- `source.url` - The address the service actually fetched, after any redirects. It is the caller's own URL unless the source redirected it, and it names what the failure is about
- `source.status` / `X-MDAPI-Source-Status` - The HTTP status the source answered with, as a number. `null` when the source never answered at all (timeout or network failure)
- `source.status_text` - The reason phrase that came with that status, exactly as the source wrote it (`Not Found`). Absent when there was no answer
- `source.reason` - Which failure this was: `source_answered` (the source replied with a non-success status), `timeout` (the source did not answer in time) or `network_error` (the connection failed)
- `source.retryable` / `X-MDAPI-Retryable` - Whether asking again for this same URL can succeed. `false` means the source has given its verdict and a repeat gets the same answer - a different address or a different document is needed. `true` means the source was temporarily unable or unwilling and the same request may work later

The service answers `502` when the URL it was asked to convert could not be fetched, and the far side's answer travels with it - a `source` object in the JSON body, and the same two facts as `X-MDAPI-Source-Status` and `X-MDAPI-Retryable` on a markdown answer. The status stays the service's own: a source that answers `404` does not make the response a `404`, because the service's endpoint was reached and did its work - the failure is on the far side, which is what `502` means. `source.retryable` follows a fixed rule - `false` for a 4xx the source will repeat (a wrong or gone address, a refusal), `true` for a 5xx, for the 4xx that ask for a pause (408, 425, 429) and for a source that never answered. The body of the source's own error page is deliberately not passed through: it is untrusted third-party content and does not belong in a caller's context. Nothing is charged for this failure.

### Response metadata

The facts an answer carries in its headers: the service that replied, the document validators and the integrity field.

The full guide: https://mdapi.io/docs/response-metadata

### Token Status

The X-MDAPI-Token-Status header (and token_status field in responses) indicates the current state of authentication:

| Status             | Description                                                       |
| ------------------ | ----------------------------------------------------------------- |
| free               | Free tier (no token required, 10 conversions a day to one caller) |
| valid              | Paid token active with remaining balance                          |
| invalid            | Token not found or not provided                                   |
| expired            | Token validity period has ended                                   |
| exhausted          | Token balance has been fully used                                 |
| expired_pending    | Payment window has expired                                        |
| activated          | Token was just funded by this request                             |
| verification_error | Payment verification failed                                       |
| invalid_payment    | Payment transaction is invalid                                    |
| error              | Internal error during token processing                            |
| pending            | Payment required (no payment seen yet)                            |
| unverified         | A payment is being checked and is not confirmed yet               |

### Endpoints

| Method | Path                                                               | Description                        |
| ------ | ------------------------------------------------------------------ | ---------------------------------- |
| GET    | /about                                                             | About service                      |
| GET    | /privacy                                                           | Privacy                            |
| GET    | /contact                                                           | Contact                            |
| GET    | /AGENTS.md or /agents.md or /agent.md                              | Agent entry point                  |
| GET    | /auth.md                                                           | Agent access                       |
| GET    | /                                                                  | API documentation and conversion   |
| POST   | /                                                                  | Convert content (JSON body)        |
| GET    | /mcp                                                               | MCP server manifest                |
| POST   | /mcp                                                               | MCP RPC endpoint                   |
| POST   | /acp                                                               | ACP RPC endpoint (IDE agents)      |
| POST   | /a2a                                                               | A2A RPC endpoint (agent2agent)     |
| POST   | /v1/chat/completions                                               | OpenAI-compatible chat completions |
| POST   | /v1/responses                                                      | OpenAI-compatible Responses API    |
| GET    | /v1/models                                                         | OpenAI-compatible model list       |
| POST   | /token                                                             | Token operations                   |
| GET    | /health                                                            | Health check                       |
| GET    | /llms.txt                                                          | Documentation index                |
| GET    | /llms-full.txt                                                     | Full API documentation             |
| GET    | /.well-known/ai-discovery.json or /ai-discovery.json               | AI discovery                       |
| GET    | /.well-known/agent.json or /agent.json                             | AI Agent discovery                 |
| GET    | /.well-known/agent-card.json or /agent-card.json                   | A2A Agent card                     |
| GET    | /.well-known/acp.json or /acp.json                                 | ACP manifest                       |
| GET    | /.well-known/x402.json or /x402.json or /.well-known/x402          | x402 payment manifest              |
| GET    | /.well-known/api-onboarding                                        | API onboarding descriptor          |
| GET    | /.well-known/asyncapi.json                                         | AsyncAPI event surface             |
| GET    | /.well-known/openapi.json or /openapi.json                         | OpenAPI specification (JSON)       |
| GET    | /.well-known/openapi.yaml or /openapi.yaml                         | OpenAPI specification (YAML)       |
| GET    | /.well-known/mapi.md or /mapi.md                                   | MAPI specification                 |
| GET    | /.well-known/skill.md or /skill.md                                 | Skill specification                |
| GET    | /.well-known/skills/index.json                                     | Legacy skills index                |
| GET    | /.well-known/agent-skills/index.json                               | Agent Skills discovery index       |
| GET    | /.well-known/api-catalog                                           | API catalog                        |
| GET    | /.well-known/ard.json or /.well-known/ai-catalog.json or /ard.json | ARD manifest                       |
| GET    | /.well-known/mcp/server-cards.json                                 | MCP server cards index             |
| GET    | /.well-known/plugin/plugin.json or /.well-known/plugin.json        | Agent Plugins manifest             |
| GET    | /.well-known/plugin/mcp.json                                       | Agent Plugins MCP config           |
| GET    | /.well-known/plugin/skills/mdapi-conversion/SKILL.md               | Agent Plugins conversion skill     |
| GET    | /docs                                                              | API documentation pages            |
| GET    | /docs/examples                                                     | Example pages                      |

#### Examples

```bash
# URL conversion via GET (free)
curl "https://mdapi.io/?input=https://example.com"

# URL with prompt and result=both (returns markdown + prompt_result)
curl "https://mdapi.io/?input=https://example.com&prompt=Summarize&result=both"

# Text with prompt (auto result=prompt)
curl "https://mdapi.io/?input=Hello%20World&prompt=Summarize"

# URL that carries its own query string (percent-encode the whole input)
curl --get --data-urlencode "input=https://example.com?sql=SELECT%201&resource_id=abc" "https://mdapi.io/"

# Paid request via GET (the token is used as issued)
curl -H "Authorization: Bearer YOUR_TOKEN" "https://mdapi.io/?input=https://example.com"

# Paid request with token via GET (using token)
curl -H "Authorization: Bearer YOUR_TOKEN" "https://mdapi.io/?input=https://example.com"

# URL conversion via POST (free)
curl -X POST -H "Content-Type: application/json" -d '{"input":"https://example.com"}' "https://mdapi.io/"

# Text with prompt via POST
curl -X POST -H "Content-Type: application/json" -d '{"input":"Hello World","prompt":"Summarize","result":"both"}' "https://mdapi.io/"

# File upload via POST (data URI)
curl -X POST -H "Content-Type: application/json" -d '{"input":"data:text/plain;base64,SGVsbG8gV29ybGQ="}' "https://mdapi.io/"

# Paid request with token via POST
curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_TOKEN" -d '{"input":"https://example.com"}' "https://mdapi.io/"

```

### REST Examples

The conversion called over HTTP with `curl`: GET answers Markdown, POST answers JSON with metadata, and the token travels in the `Authorization` header.

The full guide: https://mdapi.io/docs/examples/rest

## MCP Configuration

Connect mdapi.io to your MCP-compatible client (spec 2026-07-28, stateless - the primary version; classic clients that negotiate one of 2025-11-25, 2025-06-18, 2025-03-26 through `initialize` are also served).

> **Single source via `input`:** the `convert` tool accepts a unified `input` parameter - the same source as every other protocol. Auto-detected: starts with "http(s)://" → URL mode (fetched), starts with "data:" → file mode (data URI decoded), starts with "mdapi:" → resource mode (the address of a document an earlier answer returned, for the lifetime of its cache entry), otherwise → text mode (processed as-is).
> See [Source Parameters (all protocols)](#source-parameters-all-protocols).

Available tools: `convert` (the conversion core), `batch` (an ordered list of conversions in one streamed answer), and read-only `list_formats` (the accepted format registry), `get_usage` (the caller's public token or free-tier state) and `read_result` (a result job's manifest or one part).

### Basic Configuration

Add to your MCP config file:

```json
{
  "mcpServers": {
    "mdapi": {
      "type": "http",
      "url": "https://mdapi.io/mcp"
    }
  }
}
```

> **Note:** No token is required to connect. Free tier: 10 conversions a day to one caller (no token required).

Send credentials as HTTP headers: `Authorization: Bearer <TOKEN>` for a paid token and `X-MDAPI-Content-Password: <PASSWORD>` for a locked payload - the password value is base64 of the UTF-8 password (plaintext is also accepted); a secret: never in a URL; a request that carries a password is never cached.

### MCP Tool Examples

The `convert` tool and the read-only tools called over MCP: JSON-RPC requests with a prompt, a result format, the accepted formats, the caller's usage state and a result job.

The full guide: https://mdapi.io/docs/examples/mcp

## ACP Configuration

Connect mdapi.io to your IDE or coding agent (JetBrains, Cursor, VS Code, etc.) via the Agent Client Protocol v1 (stable; spec 1.0.0). ACP is a JSON-RPC 2.0 endpoint at `POST /acp`. Its native surface is **session/turn**: create an ephemeral session, then send a prompt - the converted content streams back as `session/update` notifications. `initialize` carries `protocolVersion` as the integer `1`, echoes the client's `1` when requested, and otherwise answers the latest supported version `1`; the v2 preview is not served.

> **Single source via `input`:** each `session/prompt` carries a unified `input` - the same source as every other protocol. The core auto-detects whether the value is a URL, data URI, or text.
> See [Source Parameters (all protocols)](#source-parameters-all-protocols).

### Basic Configuration

ACP clients that launch a local agent use their own settings key (for example Zed's `agent_servers` or VS Code's `acp.agents`) together with a `command`. This service is a **remote ACP endpoint**: a client with a remote HTTP transport points at `POST /acp`; otherwise call the JSON-RPC endpoint directly with `POST /acp` (Content-Type: `application/json`). Sessions are **stateless and ephemeral** - no session state is kept server-side, so each `session/prompt` runs as an independent conversion:

```bash
# 1. Create a session
curl -X POST https://mdapi.io/acp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"session/new","params":{}}'

# 2. Send a prompt (content streams back as session/update notifications)
curl -X POST https://mdapi.io/acp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"session/prompt","params":{
    "sessionId":"<sessionId from session/new>",
    "prompt":[{"type":"text","text":"<instructions>"},
              {"type":"resource_link","uri":"https://example.com"}]
  }}'
```

> **Note:** `GET /acp` is not supported (ACP is POST-only). A free tier is available without a token.

Send credentials as HTTP headers: `Authorization: Bearer <TOKEN>` for a paid token and `X-MDAPI-Content-Password: <PASSWORD>` for a locked payload - the password value is base64 of the UTF-8 password (plaintext is also accepted); a secret: never in a URL; a request that carries a password is never cached. ACP does not use a session-level authenticate exchange.

### ACP Examples

Every ACP method called with `curl`: initialize, session/new, session/prompt with its `session/update` notifications, and session/cancel.

The full guide: https://mdapi.io/docs/examples/acp

## A2A Configuration

Connect mdapi.io to your A2A-compatible agent (Claude Code, Codex, OpenClaw, Hermes, etc.).

**Protocol version:** A2A spec v1.0.0; the wire protocol is Major.Minor `1.0` (the Agent Card's `protocolVersion`). Send `A2A-Version: 1.0` on requests (a patch suffix such as `1.0.0` is tolerated; an absent header is treated as `1.0`). Responses carry `A2A-Version: 1.0`; an unsupported version answers `-32009` VersionNotSupported (HTTP 400) with `supportedVersions: ["1.0"]`.

**Agent card:** `GET /.well-known/agent-card.json` returns the strict A2A v1.0 card as `Content-Type: application/a2a+json; charset=utf-8`; the legacy custom card at `GET /.well-known/agent.json` stays `application/json`. It declares 6 focused skills (`document_conversion` (Document Conversion), `image_conversion` (Image to Markdown and OCR), `llm_processing` (LLM Processing), `batch_conversions` (Batch Conversions), `streaming` (Streaming and Events), `part_selection` (Reading in Parts)) including Batch Conversions, `securitySchemes`/`securityRequirements`, iconUrl, documentationUrl and the A2A Registry payment extension `https://a2a-registry.org/extensions/registry/v1` (`freemium`, `x402`, rails for every advertised network and asset from `/.well-known/x402.json`), and stays under 10 KB. Examples: https://mdapi.io/docs/examples/a2a.

### Basic Configuration

Add to your A2A client configuration:

```json
{
  "agent": {
    "name": "mdapi",
    "agentCard": {
      "url": "https://mdapi.io/.well-known/agent-card.json"
    }
  }
}
```

Or use JSON-RPC directly:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "SendMessage",
  "params": {
      "message": {
        "messageId": "msg-uuid-1",
        "role": "user",
         "parts": [
           { "text": "https://example.com" }
        ]
      }
  }
}
```

**Part -> Core Parameter Mapping:** `text` Part -> `input` param (direct content) or JSON-encoded params; `raw` Part -> `input` param as a data URI; `data` Part -> merged as params (`input`, `prompt`, `result`, `schema`, `json`, `stream`, `batch`, `part`, `find`, `select`, `capacity`, `ttl`, `attachments`, `ocr`, `chain`); `url` Part -> `input` param (fetched and converted).

### A2A Examples

Every A2A method called with `curl`: sending a message, a file and structured data, reading and listing tasks, subscribing, cancelling, and what a stored task keeps.

The full guide: https://mdapi.io/docs/examples/a2a

### OpenAI-compatible endpoints

The `/v1/chat/completions` and `/v1/responses` endpoints: what a message may carry, the full request schema with every core parameter, and when custom instructions trigger a paid stage.

The full guide: https://mdapi.io/docs/openai-endpoints

## Code Examples

### JavaScript (fetch)

The conversion called from JavaScript with `fetch` - GET answers Markdown, POST answers JSON with metadata.

Full example: https://mdapi.io/docs/examples/javascript

### Python

The same conversion called from Python.

Full example: https://mdapi.io/docs/examples/python

### Go

The same conversion called from Go.

Full example: https://mdapi.io/docs/examples/go

### Rust

The same conversion called from Rust.

Full example: https://mdapi.io/docs/examples/rust

### OpenAI SDK

The conversion called through the OpenAI-compatible client, streaming included.

Full example: https://mdapi.io/docs/examples/openai

All examples, language and protocol, in one place: https://mdapi.io/docs/examples

## Discovery

Every machine description is generated from the same registry as this page, so a manifest cannot disagree with the reference. Read the one your client speaks:

| Manifest                          | Read by                                  |
| --------------------------------- | ---------------------------------------- |
| `/.well-known/ai-discovery.json`  | Any agent, as the first document to read |
| `/.well-known/agent.json`         | General agent frameworks                 |
| `/.well-known/agent-card.json`    | A2A-compatible agents                    |
| `/.well-known/acp.json`           | IDE agents that speak ACP                |
| `/.well-known/x402.json`          | Autonomous payment clients               |
| `/.well-known/openapi.json`       | SDK generators and programmatic clients  |
| `/.well-known/ard.json`           | ARD-aware crawlers                       |
| `/.well-known/skill.md`           | Skill loaders                            |
| `/.well-known/mapi.md`            | Protocol implementers                    |
| `/.well-known/plugin/plugin.json` | Agent Plugins hosts                      |

**Canonical identifiers:** display `mdapi.io`; human slug `mdapi`; MCP `io.mdapi/mdapi`; A2A Registry DNS `io.mdapi.mdapi`; A2APages/CoordinAgent `mdapi-3e679c`; skill/plugin `mdapi-conversion`.

## Links

- **About service:** https://mdapi.io/about
- **Privacy:** https://mdapi.io/privacy
- **Contact:** https://mdapi.io/contact
- **Agent entry point:** https://mdapi.io/AGENTS.md or https://mdapi.io/agents.md or https://mdapi.io/agent.md
- **Agent access:** https://mdapi.io/auth.md
- **API documentation and conversion:** https://mdapi.io
- **MCP server manifest:** https://mdapi.io/mcp
- **Health check:** https://mdapi.io/health
- **Documentation index:** https://mdapi.io/llms.txt
- **Full API documentation:** https://mdapi.io/llms-full.txt
- **AI discovery:** https://mdapi.io/.well-known/ai-discovery.json or https://mdapi.io/ai-discovery.json
- **AI Agent discovery:** https://mdapi.io/.well-known/agent.json or https://mdapi.io/agent.json
- **A2A Agent card:** https://mdapi.io/.well-known/agent-card.json or https://mdapi.io/agent-card.json
- **ACP manifest:** https://mdapi.io/.well-known/acp.json or https://mdapi.io/acp.json
- **x402 payment manifest:** https://mdapi.io/.well-known/x402.json or https://mdapi.io/x402.json or https://mdapi.io/.well-known/x402
- **API onboarding descriptor:** https://mdapi.io/.well-known/api-onboarding
- **AsyncAPI event surface:** https://mdapi.io/.well-known/asyncapi.json
- **OpenAPI specification (JSON):** https://mdapi.io/.well-known/openapi.json or https://mdapi.io/openapi.json
- **OpenAPI specification (YAML):** https://mdapi.io/.well-known/openapi.yaml or https://mdapi.io/openapi.yaml
- **MAPI specification:** https://mdapi.io/.well-known/mapi.md or https://mdapi.io/mapi.md
- **Skill specification:** https://mdapi.io/.well-known/skill.md or https://mdapi.io/skill.md
- **ARD manifest:** https://mdapi.io/.well-known/ard.json or https://mdapi.io/.well-known/ai-catalog.json or https://mdapi.io/ard.json
- **Agent Plugins manifest:** https://mdapi.io/.well-known/plugin/plugin.json or https://mdapi.io/.well-known/plugin.json
- **Agent Plugins MCP config:** https://mdapi.io/.well-known/plugin/mcp.json
- **Agent Plugins conversion skill:** https://mdapi.io/.well-known/plugin/skills/mdapi-conversion/SKILL.md
- **API documentation pages:** https://mdapi.io/docs
- **Example pages:** https://mdapi.io/docs/examples

## External Links

- **github.com** https://github.com/mdapiio/mdapi.io
- **skills.sh** https://www.skills.sh/mdapiio/mdapi.io
- **glama.ai** https://glama.ai/mcp/connectors/io.mdapi/mdapi
- **mcptry.com** https://mcptry.com/servers/io.mdapi/mdapi
- **clawhub.ai** https://clawhub.ai/mdapiio
- **coordinagent.org** https://coordinagent.org/research/agents/a/mdapi-3e679c.html
- **synthfide.com** https://synthfide.com/mcp/s/io.mdapi/mdapi/
- **ora.ai** https://ora.ai/score/mdapi.io
- **registry.modelcontextprotocol.io** https://registry.modelcontextprotocol.io/?q=io.mdapi%2Fmdapi
- **a2a-registry.org** https://www.a2a-registry.org/agent/io.mdapi.mdapi
- **x.com** https://x.com/mdapiio

## Disclaimer

**The service is provided "AS IS".**


> mdapi.io is an edge-native service-transport primitive for AI, autonomous agents, and the Web4 ecosystem.
