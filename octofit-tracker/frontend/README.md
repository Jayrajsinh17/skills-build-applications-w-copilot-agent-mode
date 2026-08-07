# Octofit Tracker Frontend

This presentation tier uses React 19 + Vite + react-router-dom.

## Environment Variable

Define `VITE_CODESPACE_NAME` so API calls target the Codespaces backend URL format:

```env
VITE_CODESPACE_NAME=your-codespace-name
```

Example location: `.env.local` in `octofit-tracker/frontend`.

When set, API requests use:

```text
https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/
```

If `VITE_CODESPACE_NAME` is unset, the frontend uses a safe fallback:

```text
http://localhost:8000/api/[component]/
```

This prevents broken URLs such as `https://undefined-8000...`.

## Run

```bash
npm run dev --prefix octofit-tracker/frontend
```
