# DSA Mastery — Placement 2029

A dark-themed, beginner-friendly Data Structures & Algorithms learning platform built with **React 19, Vite, Tailwind CSS v4, React Router v7, and Lucide React**.

## Features

- **11 Structured Phases · 120 Curated Questions**
  - Arrays + Hashing (20)
  - Two Pointers + Sliding Window (12)
  - Binary Search (10)
  - Strings (8)
  - Linked List (10)
  - Stack + Queue (10)
  - Recursion + Backtracking (8)
  - Binary Tree + BST (12)
  - Heap + Priority Queue (6)
  - Graphs (10)
  - Greedy + Dynamic Programming (14)
- **Beginner-Friendly Lessons** for all 120 questions with 33 shared fundamental deep-dives, real-life analogies, Hinglish intuition tags, pattern recognition clues, edge cases, and interview relevance.
- **Interactive Visualization Engine** covering all 120 questions (607 real algorithm steps) with Play/Pause, Prev/Next, Reset, scrubber, speed control (0.5×–2×), variable-diff highlighting, and a 5-part teaching card.
- **C++17 Master Guide** with problem understanding, progressive hints, brute-force & optimized approaches, line-by-line explanations, dry-run tables, Big-O comparison, edge cases, interview scripts, and "Remember This Forever" cards. *(Note: all 120 optimized solutions and 72 brute-force solutions are full C++17 code; 48 brute-force panels currently use concise conceptual pseudocode comments explaining the naive idea.)*
- **165 Phase-Wise MCQs (15 per phase)** with a timed 15-minute test runner, question navigator, Mark for Review, auto-submit, weak-area detection (<70%), wrong-option explanations, and saved test history.
- **Interview Practice Mode** with attempt-before-reveal flashcards covering core interview questions plus follow-ups sourced from all 120 solutions.
- **Smart Revision Center** with spaced repetition (`Same day`, `1d`, `3d`, `7d`, `14d`, `30d`), Due Today, Overdue, Weak Concepts, Bookmarks, History, and a Mistake Notebook.
- **6-Stage Mastery Tracking** (`Not Started`, `Learning`, `Understood`, `Needs Revision`, `Solved Independently`, `Interview Ready` — gated by a 3-item self-assessment checklist).
- **Analytics & Persistence**: Real metrics derived from `localStorage` (`dsa_mastery_state_v1`), JSON export/import backup, and full reset control. Zero fake progress or test scores.
- **Performance & Resilience**: Route-level lazy loading (`React.lazy` + `Suspense`), manual vendor/data chunk splitting, and a React ErrorBoundary.

## Local Development

```bash
cd DSA-mastery
npm install
npm run dev
```

Open `http://localhost:5173`.

## Verification & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to Vercel

This app includes [vercel.json](./vercel.json) with SPA fallback rewrites so nested routes (e.g., `/practice/ah-01`, `/roadmap`, `/mcq`, `/revision`) work cleanly on page refresh.

### Option 1: Vercel Dashboard (GitHub / GitLab / Bitbucket)
1. Push your repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Set **Root Directory** to `DSA-mastery` (important if deploying from the monorepo parent folder `DSA-Notebook`).
4. Confirm build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
cd DSA-mastery
npx vercel --prod
```

## Tech Stack

- React 19 (JSX)
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7
- Lucide React
- Browser `localStorage` (schema version 2, backward compatible with earlier versions)
