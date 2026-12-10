# Lottery Data Project

A small learning project that uses historical Powerball winning numbers. Built with **Vite**, **React**, and **Tailwind CSS**, using public data from [Data.gov](https://catalog.data.gov/dataset/lottery-powerball-winning-numbers-beginning-2010).

> **This is purely a learning project.** It is not affiliated with Powerball, any state lottery, or Data.gov, and it is not meant to predict, analyze odds for, or encourage playing the lottery. The data just happens to be a clean, public, regularly updated dataset to practice with.

## AI Policy

**No AI is used to write the code in this project.** Every line of code is written by hand on my Windows 11 desktop, or Linux Mint laptop.

AI tools are used only to:

- **Review code** (point out bugs, bad patterns, or things worth reading up on)
- **Tutor** (explain concepts, answer questions, suggest what to learn next)
- **Generate this REAMDE.md** to summarize the project.

If an AI review suggests a change, I make it myself after understanding why.

## What It Does

- Loads the Powerball dataset from a local JSON file (`public/data.json`)

## Tech Stack

| Tool | Purpose |
| --- | --- |
| [Vite](https://vite.dev/) | Dev server and build tool |
| [React 19](https://react.dev/) | UI components and state |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling, via the `@tailwindcss/vite` plugin |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | Linting |

## Data Source

**Dataset:** [Lottery Powerball Winning Numbers: Beginning 2010](https://catalog.data.gov/dataset/lottery-powerball-winning-numbers-beginning-2010) on Data.gov (published by the State of New York).

The included snapshot in `public/data.json` has 2,035 draws, from **February 3, 2010** through **December 7, 2026**, sorted newest first.

Each record looks like this:

```json
{
  ":id": "row-fmnm_z2dv~auym",
  "draw_date": "2026-12-07T00:00:00.000",
  "winning_numbers": "03 06 19 60 69 19",
  "multiplier": "3",
  "double_play_winning_numbers": "12 15 33 38 41 20"
}
```

| Field | Description |
| --- | --- |
| `:id` | Unique row ID from the dataset (used as the React `key`) |
| `draw_date` | Date of the drawing (ISO 8601 string) |
| `winning_numbers` | Six space-separated numbers; the last one is the Powerball |
| `multiplier` | Power Play multiplier for that draw |
| `double_play_winning_numbers` | Double Play numbers (only present on newer draws) |

The dataset also includes `:version`, `:created_at`, and `:updated_at` metadata fields.

### Updating the data

The JSON is a static snapshot, so it does not update on its own. To refresh it, download the latest JSON export from the dataset page and replace `public/data.json`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (a current LTS version)
- npm (comes with Node)

### Install and run

```bash
# Install dependencies
npm install

# Start the dev server (with hot reload)
npm run dev
```

Then open the local URL Vite prints in the terminal (usually `http://localhost:5173`).

### Other scripts

```bash
# Build for production (output goes to dist/)
npm run build

# Preview the production build locally
npm run preview

# Lint the source
npm run lint
```

## Project Structure

```
.
├── public/
│   ├── data.json                  # Powerball dataset snapshot
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                    # Images and SVGs
│   ├── components/
│   │   └── WinningNumbersCard.jsx # Card for a single draw
│   ├── styles/
│   │   └── global.css             # Tailwind import and theme colors
│   ├── App.jsx                    # Fetches data and renders the card grid
│   └── main.jsx                   # React entry point
├── index.html
├── package.json
└── vite.config.js                 # Vite config with React and Tailwind plugins
```

## Theming

Custom colors are defined with Tailwind v4's `@theme` block in `src/styles/global.css`, which makes them available as utility classes (for example `bg-surface`, `text-muted`, `border-surface`):

| Token | Value |
| --- | --- |
| `bg` | `#ffffff` |
| `surface` | `#efefef` |
| `ink` | `#111111` |
| `muted` | `#666666` |
| `primary` | `#C8102E` |
| `accent` | `#FFCC0E` |

## Learning Goals

- Fetching and rendering JSON data in React with `useState` and `useEffect`
- Breaking UI into reusable components with props
- Using Tailwind v4's CSS-first configuration and theme tokens
- Building responsive layouts with CSS
- Working with a real public dataset
- Show data in a paginated layout
- Data analysis

## License

This project is for personal learning. The lottery data comes from Data.gov and is subject to the dataset's own terms of use; see the dataset page for details.