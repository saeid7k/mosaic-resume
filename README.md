# Mosaic Resume

## Running locally (without Docker)

Create your env files from the examples (both are git-ignored), then fill in the values:

```bash
cp .env.example .env
cp .env.local.example .env.local
```

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page reloads automatically as you edit files under [src/](/var/www/mosaic-resume/src).

## Running locally with Docker (hot reload)

Starts `next dev` inside a container, with your source code mounted so edits on the host reload live:

```bash
docker compose up dev --build
```

Open [http://localhost:3000](http://localhost:3000). Use `--build` the first time or whenever `package.json`/`package-lock.json` or the [Dockerfile](/var/www/mosaic-resume/Dockerfile) change; otherwise `docker compose up dev` is enough.

Stop with `Ctrl+C`, or run `docker compose down` to stop and remove the container.

## Production

### Build and run without Docker

```bash
npm install
npm run build
npm run start
```

### Build and run with Docker

Builds the optimized production image (standalone output) and starts it:

```bash
docker compose up app --build
```

Open [http://localhost:3000](http://localhost:3000). Stop with `Ctrl+C`, or run `docker compose down` to stop and remove the container.

## Customizing Widgets
### Ordering widgets

Edit the `order` numbers in [`src/app/(main)/page.tsx`](src/app/(main)/page.tsx) to set each widget's position in the one-, two-, and three-column layouts. Lower numbers come first, filling columns from left to right and then continuing down each column. Use `null` to hide a widget in a layout; use distinct numbers to avoid ties.

The layouts switch at the Tailwind `sm` (40rem) and `lg` (64rem) breakpoints. Responsive placeholders are shown until hydration selects the appropriate layout. Without JavaScript, the server-rendered one-column layout remains visible. Changing breakpoints can reset widget-local state when a widget moves between columns. Keyboard and screen-reader navigation follows each column from top to bottom, then moves to the next column.