[![skills.sh](https://skills.sh/b/mdapiio/mdapi.io)](https://skills.sh/mdapiio/mdapi.io)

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

- **Documentation:** https://mdapi.io/docs
- **Full root documentation:** [ROOT.md](ROOT.md)
- **Agent skill:** https://mdapi.io/.well-known/skill.md
- **MCP server:** https://mdapi.io/mcp
- **Benchmarks:** https://mdapi.io/docs/benchmarks
- **Discovery manifest:** https://mdapi.io/.well-known/ai-discovery.json

If this saves you time, a star helps other agents and developers find it.

## License

MIT

---

mdapi.io is an edge-native service-transport primitive for AI, autonomous agents, and the Web4 ecosystem.
