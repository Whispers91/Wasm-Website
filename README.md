# Ledger Website

The official website for **Ledger**, a WebAssembly component capability analysis project.

This repository contains the frontend application, including the landing page, project information, examples, and blog.

## Tech Stack

- **React 19** – UI development
- **Vite 8** – Development server and build tooling
- **Tailwind CSS 4** – Styling
- **React Router 7** – Client-side routing
- **Framer Motion** – Animations and transitions
- **Lucide React** – Icons

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Whispers91/Wasm-Website.git
```

Navigate into the project directory:

```bash
cd Wasm-Website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local URL where you can view the website.

## Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Builds the application for production |
| `npm run preview` | Previews the production build locally |
| `npm run lint`    | Runs ESLint to check the code         |

## Project Structure

```text
Wasm-Website/
├── public/          # Static assets
├── src/             # Application source code
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

The `src/` directory contains the website's React application, including its pages and reusable components.

## Development

When working on the website:

1. Create a separate branch for your changes.
2. Keep components organized and reusable.
3. Follow the existing styling conventions.
4. Run the linter before committing.
5. Verify the production build before submitting changes.

```bash
npm run lint
npm run build
```

## Project Status

The website is actively developed alongside the broader Ledger project. Its purpose is to serve as the project's public-facing frontend and provide a central place for its documentation, updates, and related information.

---

**Repository:** [Whispers91/Wasm-Website](https://github.com/Whispers91/Wasm-Website)
