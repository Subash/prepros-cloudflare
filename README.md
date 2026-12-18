# Prepros + Cloudflare

A small site built with [Prepros](https://prepros.io) and served by a Cloudflare Worker. Prepros builds the front end in `public/` into `build/`. The Worker in `api/` serves those files and handles the `/api/message` endpoint.

## Project layout

```
api/index.ts          Cloudflare Worker: POST /api/message, everything else goes to static assets
public/index.html     Page markup
public/site.scss      Styles
public/_components/   React components included in the page (form.tsx)
wrangler.jsonc        Worker config (serves ./build as assets)
config.prepros        Prepros project settings (managed by Prepros, don't edit by hand)
```

## Requirements

- Prepros, with the `prepros` command installed from App Settings → Agents
- A Cloudflare account, only if you're deploying

## Getting started

Add the project to Prepros and install its packages:

```sh
prepros project add
prepros packages install-all
```

The project comes with a **Start Dev Server** script that runs `npm run dev` whenever the project is activated. It starts the Worker on port 9009, and Prepros proxies its preview to it. Prepros watches `public/`, rebuilds into `build/` on every save, and reloads the browser.

Open the preview:

```sh
prepros preview open
```

After editing files, check that the build succeeded:

```sh
prepros --wait-settlement
```

## Deploy

```sh
prepros scripts run deploy --follow
```

This runs `npm run deploy`: a clean production build with Prepros, then `wrangler deploy`. Run `npx wrangler login` first if you haven't signed in to Cloudflare.

## API

`POST /api/message` takes form data with a `message` field.

- `200`: `{ "message": "“hello” from worker" }`
- `400`: `{ "error": "Enter a message." }` if the message is empty
- `405`: any method other than POST
