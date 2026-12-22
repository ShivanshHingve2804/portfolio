# Shivansh Hingve — Systems & AI Engineering Portfolio

Interactive Figma V.2.1 IDE-styled engineering portfolio showcasing **AdOrchestrator**, **CodeDebugArena (CDA)**, and **RAG Document Analysis System**, complete with step-animated SVG workflow diagrams, chaos & latency traces, market-tool comparison matrices, and downloadable Deep-Dive PDF monographs.

## Local Development & Verification

```bash
npm install
npm run dev        # local Vite server
npm run typecheck  # strict TypeScript check
npm test           # Vitest component & state-machine suite
npm run build      # produces zero-backend static dist/
npm run cf:dry-run # validates Cloudflare Workers Static Assets packaging
```

## Hosting on Cloudflare Workers Static Assets (\$0/mo)

Configured via [`cloudflare.config.ts`](cloudflare.config.ts) (`shivansh-portfolio`, `single-page-application` asset routing).

### Manual CLI Deploy
```bash
npx cf auth login
npm run cf:deploy
```

### Automated GitHub Actions Deploy
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs `typecheck`, `vitest`, `vite build`, and `cf deploy ./dist` automatically on pushes to `main`. Add these repository secrets in **GitHub Settings -> Secrets and variables -> Actions**:
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN` (scoped to **Edit Cloudflare Workers**)
