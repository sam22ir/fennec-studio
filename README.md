# Fennec Studio

## Development

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Cloudflare Pages

The production site is exported to `out/` and deployed to the `fennec-studio`
Cloudflare Pages project.

Every push to `main` builds the site and deploys it with the GitHub Actions
workflow in `.github/workflows/deploy.yml`. It needs the repository secret
`CLOUDFLARE_API_TOKEN` (a Cloudflare API token with "Cloudflare Pages: Edit").

To deploy by hand instead:

```bash
npm run build
npm run deploy
```
