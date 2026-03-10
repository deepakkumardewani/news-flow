# NewsFlow 📰

A modern, responsive news reader web application powered by [NewsAPI.org](https://newsapi.org). Browse breaking headlines, search and filter articles, explore publishers, and save bookmarks — all in a clean, accessible interface.

---

## ✨ Features

- **Top Headlines** — Browse curated breaking news by country and category with a hero card and 4-column article grid
- **Article Search** — Full-text search powered by `/v2/everything` with advanced filter controls
- **Filter Sidebar** — Filter by keywords, language, date range, and sources; all state is URL-serialised for shareability
- **Table View** — shadcn DataTable with sortable columns, column visibility toggle, inline search, and CSV export
- **Sources Explorer** — Discover and filter news publishers; click any source to browse its articles
- **Bookmarks** — One-click save with optimistic UI; persisted to `localStorage`
- **Dark Mode** — System preference detection + manual toggle, persisted across sessions
- **Article Detail** — Share strip, related articles sidebar, and a direct "Read Full Article" CTA
- **Dual-layer Caching** — Next.js Route Handler `revalidate` + TanStack Query `staleTime` to minimise upstream API calls

---

## 🛠 Tech Stack

| Layer            | Technology                                                                             |
| ---------------- | -------------------------------------------------------------------------------------- |
| Framework        | [Next.js 15](https://nextjs.org) (App Router)                                          |
| Language         | TypeScript (strict mode)                                                               |
| Styling          | Tailwind CSS v4                                                                        |
| UI Components    | [shadcn/ui](https://ui.shadcn.com)                                                     |
| Data Fetching    | [TanStack Query v5](https://tanstack.com/query)                                        |
| Table            | [@tanstack/react-table v8](https://tanstack.com/table)                                 |
| State Management | [Zustand v5](https://zustand-demo.pmnd.rs)                                             |
| Icons            | [Lucide React](https://lucide.dev)                                                     |
| Toasts           | [Sonner](https://sonner.emilkowal.ski)                                                 |
| Date Handling    | [date-fns](https://date-fns.org) + [react-day-picker](https://react-day-picker.js.org) |
| Themes           | [next-themes](https://github.com/pacocoursey/next-themes)                              |
| Package Manager  | [Bun](https://bun.sh)                                                                  |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Home / Top Headlines
│   ├── news/
│   │   ├── page.tsx                # Article listing + search
│   │   └── [slug]/
│   │       └── page.tsx            # Article detail
│   ├── sources/
│   │   └── page.tsx                # Sources explorer
│   ├── bookmarks/
│   │   └── page.tsx                # Saved bookmarks
│   ├── category/
│   │   └── [slug]/
│   │       └── page.tsx            # Category hub
│   └── api/
│       └── news/
│           ├── headlines/route.ts  # Proxies /v2/top-headlines
│           ├── search/route.ts     # Proxies /v2/everything
│           └── sources/route.ts    # Proxies /v2/top-headlines/sources
├── components/
│   ├── articles/                   # ArticleCard, ArticleTable, ArticleDetail…
│   ├── filters/                    # FilterSidebar, DateRangePicker, SortSelect…
│   ├── layout/                     # Navbar, Footer, CategoryTabs
│   ├── common/                     # SkeletonCard, EmptyState, BookmarkButton…
│   └── ui/                         # shadcn generated components
├── hooks/
│   ├── useTopHeadlines.ts
│   ├── useEverything.ts
│   ├── useSources.ts
│   └── useRelatedArticles.ts
├── store/
│   ├── filtersStore.ts
│   ├── bookmarksStore.ts
│   ├── themeStore.ts
│   ├── searchHistoryStore.ts
│   └── uiStore.ts
├── lib/
│   ├── newsapi.ts                  # Server-side fetch helper
│   ├── utils.ts                    # slugify, formatDate, readingTime, exportToCSV
│   └── constants.ts                # CATEGORIES, LANGUAGES, COUNTRIES
└── types/
    ├── article.ts
    ├── source.ts
    └── filters.ts
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) ≥ 18
- [Bun](https://bun.sh) ≥ 1.0 (recommended) **or** npm / pnpm / yarn
- A free [NewsAPI.org](https://newsapi.org/register) API key

### 1. Clone the repository

```bash
git clone https://github.com/your-username/news-flow.git
cd news-flow
```

### 2. Install dependencies

```bash
bun install
# or
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Server-side only — never exposed to the browser
NEWSAPI_KEY=your_newsapi_key_here

# Client-safe defaults
NEXT_PUBLIC_DEFAULT_COUNTRY=us
NEXT_PUBLIC_APP_NAME=NewsFlow
```

> **Security:** `NEWSAPI_KEY` is never bundled into the client. All NewsAPI calls are proxied through Next.js Route Handlers at `/api/news/*`.

### 4. Run the development server

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Script      | Description                                  |
| ----------- | -------------------------------------------- |
| `bun dev`   | Start the development server with hot reload |
| `bun build` | Build the production bundle                  |
| `bun start` | Start the production server                  |
| `bun lint`  | Run ESLint across the project                |

---

## 🌐 API Architecture

All NewsAPI requests are proxied through Next.js Route Handlers. The browser **never** calls NewsAPI directly.

```
Browser → /api/news/headlines  →  https://newsapi.org/v2/top-headlines
Browser → /api/news/search     →  https://newsapi.org/v2/everything
Browser → /api/news/sources    →  https://newsapi.org/v2/top-headlines/sources
```

**Caching strategy:**

| Route Handler         | `revalidate`  | TanStack `staleTime` |
| --------------------- | ------------- | -------------------- |
| `/api/news/headlines` | 300s (5 min)  | 5 min                |
| `/api/news/search`    | 600s (10 min) | 10 min               |
| `/api/news/sources`   | 3600s (1 hr)  | 1 hr                 |

---

## 🗂 State Management

Zustand stores handle all shared client state:

| Store                   | Persisted       | Responsibility                                                           |
| ----------------------- | --------------- | ------------------------------------------------------------------------ |
| `useFiltersStore`       | ❌              | Active filters (query, language, date, sources, country, category, sort) |
| `useBookmarksStore`     | ✅ localStorage | Saved article bookmarks                                                  |
| `useThemeStore`         | ✅ localStorage | Light / dark / system theme                                              |
| `useSearchHistoryStore` | ✅ localStorage | Last 10 search queries                                                   |
| `useUIStore`            | ❌              | View mode (grid / table)                                                 |

---

## ♿ Accessibility

- Full keyboard navigation (Tab, Enter, Space, Arrow keys)
- ARIA labels on all icon-only buttons
- `role="status"` + `aria-live="polite"` on loading and result-count regions
- WCAG 2.1 AA colour contrast throughout
- Focus-visible rings on all interactive elements
- Meaningful `alt` text on article images

---

## 📊 Non-Functional Targets

| Requirement    | Target                                                          |
| -------------- | --------------------------------------------------------------- |
| LCP (4G)       | < 2.5s                                                          |
| Accessibility  | WCAG 2.1 AA                                                     |
| Mobile support | Fully responsive, 320px minimum                                 |
| TypeScript     | Strict mode, zero `any` types                                   |
| SEO            | Dynamic `<title>` + `<meta description>` via `generateMetadata` |

## 📄 License

This project is for personal/educational use. News content is provided by [NewsAPI.org](https://newsapi.org).
