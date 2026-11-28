# Services

Code that talks to the outside world lives here — for Sensnap, mainly the LLM that finds
the meaning of a word in its context, and later OCR for scanned pages.

- Server-only: start each file with `import 'server-only';` so API keys never reach the browser.
- One file per provider (`llm/client.ts`, `llm/prompts.ts`, `ocr/client.ts`).
- Validate every response before the UI uses it.
- Read secrets from environment variables (see `.env.example`), never from code.
