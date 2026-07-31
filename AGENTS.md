<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Working agreements

- Think before coding: state material assumptions and surface tradeoffs.
- Prefer the minimum code that satisfies the request.
- Keep changes surgical; do not refactor unrelated code.
- Define a verifiable result and run `npm run lint` and `npm run build`.
- Use Server Components unless interactivity requires a Client Component.
- Keep route files in `src/app` small and organize substantial features under
  `src/modules/<feature>`.
- Reuse shadcn/ui components before writing custom equivalents.
- Never commit credentials, `.env` files, tokens, or personal local paths.
- Treat microphone, speech, transcription, and AI data as sensitive.
