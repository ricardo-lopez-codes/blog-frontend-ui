# Obsidian Dispatch — Developer Blog UI

A responsive React (Vite) + Tailwind CSS blog application featuring a Post List page and a Post Detail page, powered by local mock JSON data fetched asynchronously with simulated network states.

## Features

- **Obsidian Theme & Typography:** High-contrast dark palette (`#0B0D10` background, `#14171D` cards, `#E6E8EC` text, `#EF4444` crimson accents) paired with **Inter** for prose/UI and **JetBrains Mono** for dates, tags, and read times.
- **Async Data Hook (`useBlogData`):** Fetches `/data/blogData.json` via the Fetch API with a ~400ms simulated network delay and handles:
  - **Loading state:** Animated skeleton loaders for both the card grid and article detail view.
  - **Error state:** Error banner with a working **Retry** button, testable via `?error=true` or the **Dev: Simulate Error** toggle in the footer.
  - **Success state:** Full interactive blog experience.
- **Post List Page (`/`):**
  - Top navigation bar with live search filtering by title or excerpt.
  - Dynamic category/tag filter pills (`All` + tags derived from JSON).
  - Responsive card grid with cover images (and inline SVG fallbacks), tags, author info, publish date, and read time.
  - Empty state with a quick "Clear filters" action.
- **Post Detail Page (`/post/:id`):**
  - Supports matching by article `slug` or `id`.
  - "Back to all posts" navigation, full article header, cover banner, and multi-paragraph body.
  - Interactive **Comments Section** displaying existing mock comments and a local form to append new comments live.

## Folder Structure

```text
obsidian-blog/
├── public/
│   ├── data/
│   │   └── blogData.json       # Relational mock data (users, posts, comments)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CommentSection.jsx  # Comment list + live local comment form
│   │   ├── ErrorBanner.jsx     # Error UI with Retry action
│   │   ├── Footer.jsx          # Footer with dev error-simulation toggle
│   │   ├── ImageWithFallback.jsx
│   │   ├── Navbar.jsx          # Top bar with branding and live search
│   │   ├── PostCard.jsx        # Responsive article preview card
│   │   └── Skeletons.jsx       # Loading skeletons for list & detail views
│   ├── hooks/
│   │   └── useBlogData.js      # Async fetch hook with loading/error/retry state
│   ├── pages/
│   │   ├── PostDetailPage.jsx  # Full article + comments view (/post/:id)
│   │   └── PostListPage.jsx    # Filterable article grid (/)
│   ├── utils/
│   │   └── formatDate.js       # Date formatting helpers
│   ├── App.jsx                 # Router & shared state wiring
│   ├── index.css               # Tailwind CSS v4 + Obsidian theme tokens
│   └── main.jsx
├── index.html                  # Google Fonts (Inter & JetBrains Mono)
├── package.json
├── vite.config.js
└── README.md
```

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To test the error state directly via URL, append `?error=true` (e.g., `http://localhost:5173/?error=true`) or use the **Dev: Simulate Error** button in the footer.

## Screenshot

> _Add a screenshot of the Post List or Post Detail view here:_
>
> `![Obsidian Dispatch Screenshot](./docs/screenshot.png)`
