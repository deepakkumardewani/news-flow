# Product Requirements Document

## NewsFlow — News Reader App

**Version:** 2.0  
**Date:** 2026-03-10  
**Tech Stack:** Next.js 15 · Tailwind CSS · shadcn/ui · Zustand · TanStack Query

---

## 1. Overview

A modern, responsive news reader web application powered by the [NewsAPI.org](https://newsapi.org) REST API. Users can browse breaking headlines, search and filter articles, explore publishers, and save bookmarks — all in a clean, accessible interface.

**App name:** NewsFlow  
**Brand:** Blue primary (`#2563EB`), clean white/light-grey surfaces, bold sans-serif typography.

---

## 2. API Analysis

### Base URL

`https://newsapi.org/v2/`

### Endpoints

| Endpoint          | Path                            | Use Case                                       |
| ----------------- | ------------------------------- | ---------------------------------------------- |
| **Everything**    | `GET /v2/everything`            | Full-text article search with advanced filters |
| **Top Headlines** | `GET /v2/top-headlines`         | Breaking news by country and category          |
| **Sources**       | `GET /v2/top-headlines/sources` | List available publishers                      |

### Everything — Key Parameters

| Param            | Type     | Notes                                                                               |
| ---------------- | -------- | ----------------------------------------------------------------------------------- |
| `q`              | string   | Keyword/phrase. Supports `AND`, `OR`, `NOT`, `"exact phrase"`, `+must`, `-must_not` |
| `qInTitle`       | string   | Restricts keyword search to titles only                                             |
| `sources`        | string   | Comma-separated source IDs (max 20)                                                 |
| `domains`        | string   | Comma-separated domains (e.g. `bbc.co.uk`)                                          |
| `excludeDomains` | string   | Domains to suppress                                                                 |
| `from` / `to`    | ISO 8601 | Date range filter                                                                   |
| `language`       | string   | ISO-639-1 code (`en`, `fr`, `de`, `ar`, etc.)                                       |
| `sortBy`         | enum     | `relevancy`, `popularity`, `publishedAt`                                            |
| `pageSize`       | int      | Default 20, max 100                                                                 |
| `page`           | int      | Pagination cursor                                                                   |

### Top Headlines — Key Parameters

| Param               | Type       | Notes                                                                               |
| ------------------- | ---------- | ----------------------------------------------------------------------------------- |
| `country`           | ISO 3166-1 | `us`, `gb`, `in`, etc. Cannot mix with `sources`                                    |
| `category`          | enum       | `business`, `entertainment`, `general`, `health`, `science`, `sports`, `technology` |
| `sources`           | string     | Cannot mix with `country` or `category`                                             |
| `q`                 | string     | Keyword filter                                                                      |
| `pageSize` / `page` | int        | Pagination                                                                          |

### Article Response Shape

```ts
type Article = {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string; // ISO 8601 UTC
  content: string | null; // Truncated to 200 chars on free plan
};
```

### API Limitations (Free / Developer Plan)

- Content body truncated to **200 characters** — detail page links out to the original
- Historical articles limited to **1 month**
- Max **100 results per page**, up to 100 pages (10,000 results per query)
- Rate limited — responses cached at both Route Handler and TanStack Query layers

---

## 3. Navigation & Layout Architecture

### 3.1 The Sidebar Decision

The UI designs show **two distinct navigation patterns** that serve different purposes:

#### Top Navbar — global, all pages (✅ correct approach)

```
[Logo] Home  News  Sources  Bookmarks  |  [Search...]  🌙  🌐 US▾  🔔  👤
```

A **horizontal top navbar** is the right global nav pattern here because:

- The app has 4 top-level destinations — a sidebar would over-engineer a flat structure
- A persistent left sidebar would consume ~240px of width on every page, which is wasteful for a content-heavy reading app
- Top nav is the standard pattern for news/media products (NYT, The Guardian, Reuters)
- Sidebars are appropriate for deep-tree navigation in dashboards (Figma, Notion, admin panels) — not for news apps

The navbar is **not** a sidebar. It does not appear as a left panel on desktop.

#### Filter Sidebar — contextual, `/news` page only

A **collapsible 260px left panel** containing filter controls for the article listing page:

- Keywords input
- Language checkbox group (expandable)
- Date range pickers
- Sources checkbox group (expandable)
- **Apply Filters** sticky CTA at bottom
- **Clear All** link at top right

This is purely a contextual filter tool. It does not exist on any other page. On mobile it becomes a **bottom sheet** triggered by a Filters button.

#### Category Sidebar Nav — `/news` table view only

When table view is active, the filter sidebar is replaced by a **category navigation list**:

- All News · Business · Technology · Science · Health · Sports
- Active item highlighted in blue
- Apply Filters CTA still pinned at the bottom

---

## 4. Pages & Routes

### 4.1 Home / Top Headlines — `/`

The landing page displaying curated breaking news.

**Layout:** Top Navbar · full-width content · footer

**Sections:**

- **Hero split card** — left: large article image; right: "TODAY'S TOP STORY" label, title, description, author avatar + name + source + time ago, "Read Full Story" CTA button
- **Category tab strip** — All Headlines · Business · Technology · Science · Sports · Health · Entertainment (switches `category` param, no full page reload)
- **4-column article grid** — each card: image, category badge overlay, time ago, title, source logo + name, bookmark icon (top-right)
- Skeleton loading states during fetch
- **Footer** — logo + tagline, About Us, Privacy Policy, API Source, Terms of Service, copyright

**Interactions:**

- Country selector in navbar updates all headlines
- Category tab click triggers TanStack Query refetch
- Bookmark icon is an optimistic toggle

---

### 4.2 Article Listing / Search — `/news`

The main discovery page. Powered by `/v2/everything`.

**Layout:** Top Navbar · left filter sidebar (260px) · main content area · footer

**Filter sidebar:**

- KEYWORDS — text input with search icon
- Language — expandable checkboxes (English, Spanish, French, …)
- Date Range — two `mm/dd/yyyy` date inputs (shadcn Calendar + Popover)
- Sources — expandable checkboxes (TechCrunch, Wired, The Verge, Reuters, Bloomberg, …)
- Apply Filters — sticky blue CTA at bottom
- Clear All — link at top of sidebar

**Main content:**

- Heading "Search Results" + count line: `Showing 1–20 of 4,302 results for "Technology"`
- Top-right controls: Sort dropdown (`Date (Newest)` default) · Grid / Table toggle buttons
- **Grid view (default):** 2-column card grid. Each card: image, category badge, source + time, title, description snippet, author avatar + name, "Read more →", bookmark icon
- **Table view:** shadcn DataTable — see §5.4
- Bottom: "Show per page" (10 / 20 / 50) + shadcn Pagination

---

### 4.3 Article Detail — `/news/[slug]`

Individual article view. Two-column layout.

**Layout:** Top Navbar · 65/35 two-column content · footer

**Main column (65%):**

- Breadcrumb: Home › Technology › Article Title
- Category badge (e.g. "TECHNOLOGY TREND")
- Title (large, bold)
- Author meta row: avatar initials chip · author name · source (linked) · time ago · reading time
- Hero image with photo credit caption
- Left-edge share strip: Share · Facebook · Twitter/X · Bookmark
- Body paragraphs (truncated preview — free plan ~200 chars)
- **"Read Full Article →"** prominent CTA button
- Fine print: "Subscription required for premium content"

**Right sidebar (35%):**

- **Related Articles** — 3 stacked cards (image, category badge, title) fetched via `/api/news/search` scoped to same source or keyword
- **Stay Updated** — email input + Subscribe CTA (UI only in v1)

---

### 4.4 Sources Explorer — `/sources`

Full-width publisher discovery page.

**Layout:** Top Navbar · full-width content · footer

**Sections:**

- Page header: "Explore Sources" + subtitle + "142 Premium Sources Available" pill badge
- **Filter bar** — Search input · Category dropdown · Language dropdown · Country dropdown · filter icon button
- **Active filter chips** row — e.g. `TECHNOLOGY ×` · `CLEAR ALL`
- **3-column source card grid** — each card: source logo, country label, bookmark icon, source name, description, category badge, "Visit site ↗" link
- **Load More** button + "Showing 6 of 142 sources" count
- Clicking a source card navigates to `/news?sources=<id>`

---

### 4.5 Bookmarks — `/bookmarks`

Saved articles view.

**Layout:** Top Navbar · full-width content

**Sections:**

- Heading: "Saved Articles · 12 items" + Clear All button (red) + search icon
- **3-column article card grid** — each card: image, category badge overlay, title, description, reading time, "Read Article" link, filled bookmark icon (toggle to remove)
- **Load More** button when items exceed initial view
- Empty state: illustration + "No saved articles yet" + link to browse news

---

### 4.6 Category Hub — `/category/[slug]`

Reuses the Home page layout with `category` param pre-set from the URL slug. Shareable, URL-driven.

---

### 4.7 (Optional) Trending — `/trending`

Uses `sortBy=popularity` from `/v2/everything` with curated default queries to surface trending stories.

---

## 5. Feature Specifications

### 5.1 Search

- Global navbar search navigates to `/news?q=<term>`
- Debounced input (300ms) in the `/news` filter sidebar
- URL-synced state — all searches and filters are shareable links
- Search history in Zustand (last 10 queries), shown as suggestions on input focus

### 5.2 Pagination

- Server-side pagination via `page` + `pageSize` API params
- shadcn `Pagination` component: Prev · numbers · ellipsis · last · Next
- Page state synced to URL `?page=N`
- Page size selector: 10 / 20 / 50

### 5.3 Filtering & Sorting

- All filter state in `useFiltersStore` (Zustand), serialised to URL params
- **Apply Filters** triggers a single consolidated API call (avoids per-keystroke rate limiting)
- Clear All resets both Zustand store and URL params
- Sort: shadcn `Select` — `publishedAt` (default), `relevancy`, `popularity`

### 5.4 Table View — shadcn DataTable

Built with **shadcn DataTable** (`shadcn/ui` + `@tanstack/react-table`).

| Column         | Content                     | Sortable |
| -------------- | --------------------------- | -------- |
| Thumbnail      | 48×48 article image         | No       |
| Title          | Truncated with ellipsis     | Yes      |
| Source         | Coloured pill badge         | Yes      |
| Author         | Plain text                  | Yes      |
| Published Date | Formatted date              | Yes      |
| Actions        | Bookmark icon + Read button | No       |

- Column visibility toggle via shadcn `DropdownMenu` (Columns button)
- Inline search above table — client-side filter on title/source/author within current page
- Sticky header
- Row click → article detail
- shadcn `Pagination` below the table
- **Export CSV** button exports the current page as `.csv`

### 5.5 Bookmarks

- One-click toggle on article cards, table rows, and detail page
- Persisted to `localStorage` via Zustand `persist` middleware
- Optimistic UI — no loading state on toggle
- Bookmark count badge on the nav Bookmarks link

### 5.6 Dark Mode

- System `prefers-color-scheme` detected on first load
- Manual toggle in navbar (moon/sun icon)
- Persisted in `useThemeStore` + `localStorage`
- Applied via Tailwind `dark:` classes on `<html>`

### 5.7 Accessibility

- Full keyboard navigation (Tab, Enter, Space, Arrow keys)
- ARIA labels on all icon-only buttons
- `role="status"` + `aria-live="polite"` on loading and result-count regions
- WCAG 2.1 AA colour contrast
- Focus-visible rings on all focusable elements
- Meaningful `alt` text on article images; decorative images use `alt=""`

---

## 6. Backend — Next.js Route Handlers

All NewsAPI requests are proxied through Next.js Route Handlers. The client never calls NewsAPI directly.

### Why Route Handlers (not a separate server)

- **Single deployment** — no extra service to host or version
- **Key security** — `NEWSAPI_KEY` never reaches the browser
- **ISR-style caching** — `next: { revalidate: N }` deduplicates upstream calls within the cache window; two users hitting the same query produce only one NewsAPI request
- **No CORS** — same-origin requests, no preflight
- A separate server is only warranted when multiple clients share a backend or logic is too heavy for Node/Edge — neither applies here

### Route Handler Structure

```
src/app/api/
  news/
    headlines/
      route.ts     # proxies GET /v2/top-headlines
                   # params: country, category, q, page, pageSize
                   # revalidate: 300s (5 min)
    search/
      route.ts     # proxies GET /v2/everything
                   # params: q, qInTitle, sources, domains, from, to,
                   #         language, sortBy, page, pageSize
                   # revalidate: 600s (10 min)
    sources/
      route.ts     # proxies GET /v2/top-headlines/sources
                   # params: category, language, country
                   # revalidate: 3600s (1 hr)
```

Each handler: validate + sanitise params → call NewsAPI with key injected → normalise errors → return JSON.

```ts
// app/api/news/headlines/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?${searchParams}`,
    {
      headers: { "X-Api-Key": process.env.NEWSAPI_KEY! },
      next: { revalidate: 300 },
    },
  );
  const data = await res.json();
  return Response.json(data, { status: res.status });
}
```

### TanStack Query Hooks

```
hooks/
  useTopHeadlines.ts       → GET /api/news/headlines
  useEverything.ts         → GET /api/news/search
  useSources.ts            → GET /api/news/sources
  useRelatedArticles.ts    → GET /api/news/search (scoped by source/keyword)
```

**staleTime:** 5 min (headlines) · 10 min (search) · 1 hr (sources)  
Query keys include all active filter params for correct cache invalidation.

---

## 7. State Management (Zustand Stores)

| Store                   | State                                                                         | Actions                                         |
| ----------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------- |
| `useFiltersStore`       | `query`, `language`, `from`, `to`, `sortBy`, `sources`, `country`, `category` | `setFilter`, `resetFilters`                     |
| `useBookmarksStore`     | `bookmarks: Article[]`                                                        | `addBookmark`, `removeBookmark`, `isBookmarked` |
| `useThemeStore`         | `theme: 'light' \| 'dark' \| 'system'`                                        | `setTheme`                                      |
| `useSearchHistoryStore` | `history: string[]`                                                           | `addSearch`, `clearHistory`                     |
| `useUIStore`            | `viewMode: 'grid' \| 'table'`                                                 | `setViewMode`                                   |

Stores that persist across sessions use Zustand `persist` middleware with `localStorage`. Components consume stores directly via hooks — no prop drilling of store values.

---

## 8. Code Quality Guidelines

### DRY — Don't Repeat Yourself

- All NewsAPI param types defined once in `types/filters.ts` and imported everywhere — never redeclared inline
- `ArticleCard.tsx` is the **single card component** used across Home grid, Search grid, Bookmarks, and Related Articles — variation controlled via props (`size`, `showSource`, etc.), not separate components
- Date formatting, slug generation, reading-time estimation live in `lib/utils.ts` — imported, never re-implemented
- API proxy logic lives exclusively in Route Handlers; TanStack hooks live exclusively in `hooks/` — never duplicated in page files or components

### No Prop Drilling

- Zustand stores consumed directly in the component that needs them via hooks — not passed as props through intermediate components
- TanStack Query hooks called at the closest component that renders the data — not fetched at page level and threaded down
- Shared UI state (view mode, active filters, theme) always lives in Zustand

### Component Responsibilities

- **Page files** (`app/*/page.tsx`) — layout composition only; zero business logic, zero direct API calls
- **Feature components** (`components/articles/`, `components/filters/`) — own their data via hooks; accept only the minimal props needed for variation
- **Common/shared components** (`components/common/`) — purely presentational; no store access, no data fetching; all inputs via props

### Readability & Maintainability

- TypeScript strict mode; no `any` types
- All API response shapes typed in `types/`
- Component files kept under ~200 lines; split into sub-components if longer
- Named exports throughout (no anonymous default-export components)
- Column definitions co-located with their table (`ArticleTableColumns.tsx` next to `ArticleTable.tsx`)
- Constants (categories, languages, countries) defined once in `lib/constants.ts`
- Consistent error boundary pattern: each data-fetching region wrapped, showing `ErrorState` on failure with a retry action

---

## 9. Project Structure

```
src/
  app/
    page.tsx                          # Home / Top Headlines
    news/
      page.tsx                        # Article listing + search
      [slug]/
        page.tsx                      # Article detail
    sources/
      page.tsx                        # Sources explorer
    category/
      [slug]/
        page.tsx                      # Category hub
    bookmarks/
      page.tsx                        # Saved bookmarks
    api/
      news/
        headlines/
          route.ts                    # → proxies /v2/top-headlines
        search/
          route.ts                    # → proxies /v2/everything
        sources/
          route.ts                    # → proxies /v2/top-headlines/sources
  components/
    articles/
      ArticleCard.tsx                 # Single card component — grid, bookmarks, related
      ArticleTable.tsx                # shadcn DataTable wrapper
      ArticleTableColumns.tsx         # @tanstack/react-table ColumnDef array
      ArticleDetail.tsx               # Detail page main content column
      RelatedArticles.tsx             # Detail page right sidebar
    filters/
      FilterSidebar.tsx               # Container for all filter controls (/news)
      CategorySidebarNav.tsx          # Category list (table view on /news)
      DateRangePicker.tsx             # shadcn Calendar + Popover
      SourceCheckboxList.tsx          # Expandable source checkboxes
      SortSelect.tsx                  # shadcn Select for sortBy
    layout/
      Navbar.tsx                      # Top navbar (all pages)
      Footer.tsx                      # Full-width footer
      CategoryTabs.tsx                # Home page tab strip
    ui/                               # shadcn generated components — do not edit
    common/
      SkeletonCard.tsx
      EmptyState.tsx
      ErrorState.tsx
      BookmarkButton.tsx              # Standalone bookmark toggle (card, table, detail)
      ShareButtons.tsx                # Share strip (detail page)
      CategoryBadge.tsx               # Coloured category chip
      ExportCSV.tsx                   # CSV export button for table view
      SearchBar.tsx                   # Used in Navbar and /news filter sidebar
  hooks/
    useTopHeadlines.ts                # → /api/news/headlines
    useEverything.ts                  # → /api/news/search
    useSources.ts                     # → /api/news/sources
    useRelatedArticles.ts             # → /api/news/search (scoped)
  store/
    filtersStore.ts
    bookmarksStore.ts
    themeStore.ts
    searchHistoryStore.ts
    uiStore.ts
  lib/
    newsapi.ts                        # Server-side fetch helper (route handlers only)
    utils.ts                          # slugify, formatDate, readingTime, exportToCSV
    constants.ts                      # CATEGORIES, LANGUAGES, COUNTRIES
  types/
    article.ts
    source.ts
    filters.ts
```

---

## 10. Environment Variables

```env
# Server-side only — no NEXT_PUBLIC_ prefix
NEWSAPI_KEY=your_api_key_here

# Client-safe
NEXT_PUBLIC_DEFAULT_COUNTRY=us
NEXT_PUBLIC_APP_NAME=NewsFlow
```

> **Security:** `NEWSAPI_KEY` is excluded from the client bundle by Next.js. The browser only ever calls `/api/news/*`.

---

## 11. Non-Functional Requirements

| Requirement     | Target                                                                         |
| --------------- | ------------------------------------------------------------------------------ |
| Page load (LCP) | < 2.5s on 4G                                                                   |
| API caching     | Route Handler `revalidate` + TanStack Query `staleTime` (dual layer)           |
| Accessibility   | WCAG 2.1 AA                                                                    |
| Mobile support  | Fully responsive, 320px minimum; filter sidebar becomes bottom sheet on mobile |
| Error handling  | Graceful degradation with retry button; toast for transient errors             |
| SEO             | Dynamic `<title>` and `<meta description>` via Next.js `generateMetadata`      |
| TypeScript      | Strict mode; zero `any` types                                                  |

---

## 12. Out of Scope (v1)

- User authentication / personal accounts
- Server-side bookmark sync
- Push notifications for breaking news
- Full article body (not available on free API plan)
- Commenting or social features
- Newsletter subscription backend (Subscribe button is UI-only)

---

## 13. Suggested Future Enhancements (v2+)

- **Personalised feed** — user picks preferred categories/sources, stored in account profile
- **News digest email** — scheduled summary of top stories by category
- **Sentiment badge** — lightweight ML label (positive/neutral/negative) per article
- **Trending topics chart** — keyword frequency over time using `/everything` date range queries
- **Offline mode** — cache last-fetched articles via service worker
- **Source comparison** — same-topic coverage side-by-side from different outlets
- **Keyboard shortcuts** — `j/k` navigation, `b` bookmark, `o` open original
