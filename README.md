# SSG Portfolio

A custom static site generator built with JavaScript and npm for portfolio, blog, and beautiful development documentation.

## Quick Start

### Installation

```bash
npm install
```

### Build

```bash
npm run build
```

### Development

```bash
npm run dev
```

### Serve Locally

```bash
npm run serve
```

Then open `http://localhost:8000` in your browser.

## Project Structure

- **content/** - Blog posts and portfolio content
- **docs/** - Development documentation (PRD, technical specs)
- **templates/** - HTML page templates
- **styles/** - CSS stylesheets
- **dist/** - Generated static HTML output
- **build.js** - The SSG build script

## Creating Content

### 1. Create a Markdown File

Create files in `content/` or `docs/` directory:

```markdown
---
title: My Blog Post
description: A brief description
date: 2026-05-15
---

# Heading

Your content here...
```

### 2. Build

```bash
npm run build
```

The HTML will be generated in `dist/` with the same directory structure.

## Features

✅ Markdown to HTML conversion  
✅ Auto-generated table of contents  
✅ Internal page linking  
✅ Responsive design  
✅ Watch mode for development  
✅ Beautiful CSS styling  
✅ Front matter metadata support  

## File Naming

- Markdown files: `*.md`
- Generated HTML: `*.html`
- Directory structure is preserved in output

## Customization

### Templates

Edit HTML templates in `templates/` directory:
- `default.html` - Main template
- `docs.html` - Documentation template

### Styling

Modify CSS files in `styles/`:
- `main.css` - Core styles
- `docs.css` - Documentation-specific styles
- `syntax.css` - Code highlighting

## License

MIT
