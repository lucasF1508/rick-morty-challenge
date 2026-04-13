# Rick & Morty Dashboard

A small dashboard with two tabs — **Characters** and **Locations** — on top of the [Rick & Morty API](https://rickandmortyapi.com/).

### How to run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### What was requested and what was implemented

A concrete stack was specified in the brief; the project was built with that: **Next.js (pages router)**, **TypeScript**, **styled-components**, **Axios** for API calls, and **TanStack React Query v5** to cache data and avoid refetching when switching tabs if the data was already loaded. Nothing was added beyond what was asked.

### What was assumed (not spelled out in the brief)

- The text says **“Locations tab”** twice, but the first block refers to image, status, species, etc. — that maps to **characters**. The first tab was wired to **`/character`** and the second to **`/location`**. If that was a copy-paste mistake in the brief, this interpretation is what was recorded.
- **No pagination** was required; only the **first page** of API results is shown.
- **No unnecessary refetch** on tab change was required, without a prescribed mechanism. **Both panels were kept mounted** and the inactive one hidden with CSS, plus **`staleTime: Infinity`** on the query client. That implies **two requests on first load** (one per tab) and instant tab switches. Lazy mounting would have been another valid approach.
- **Design** was stated not to be the evaluation focus; the UI was kept simple (dark layout and basic cards).

### Folder layout

- **`pages/`** — Next.js routes; `_app` wraps the app with the React Query client; `_document` wires styled-components to SSR.
- **`components/`** — Per-tab screens (cards and hooks) so `index` does not grow unwieldy.
- **`lib/`** — Axios calls and shared `QueryClient` configuration.
- **`types/`** — TypeScript API types reused across the codebase.

### If the product grew heavier

**Lazy-loading** tab content that has not been opened yet (while keeping the cache for later visits) would be reasonable, along with **prefetch** on tab hover where it helps.

### AI usage

The brief allowed AI tools. **Cursor** was used for the **UI** (cards, layout, styled-components) and for **code review**. This is documented for transparency only.
