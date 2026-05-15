---
title: Technical Specifications
description: Architecture and implementation details
date: 2026-05-15
---

# Technical Specifications

## 1. Architecture Overview

### 1.1 Project Structure

```
ssg-portfolio/
├── build.js              # Main build script
├── package.json          # npm configuration
├── content/              # User content (blog posts, projects)
├── docs/                 # Development documentation
├── templates/            # HTML templates
├── styles/               # CSS stylesheets
├── dist/                 # Generated output
└── .gitignore           # Git exclusions
```

### 1.2 Build Pipeline

1. **Read**: Load markdown files from `content/` and `docs/` directories
2. **Parse**: Extract front matter (YAML metadata) and convert markdown to HTML
3. **Transform**: 
   - Add heading IDs for linking
   - Generate table of contents
   - Apply templates
4. **Write**: Output HTML files to `dist/` directory

## 2. Technology Stack

### 2.1 Dependencies

- **marked** (v11.1.0): Markdown parser and compiler
  - Converts markdown to semantic HTML
  - Supports markdown extensions
  
- **gray-matter** (v4.0.3): Front matter parser
  - Extracts YAML metadata from markdown files
  - Separates content from configuration
  
- **chokidar** (v3.5.3): File watcher
  - Monitors files for changes
  - Triggers rebuilds in watch mode

### 2.2 Runtime Environment

- Node.js (v14+)
- npm (v6+)

## 3. API Design

### 3.1 Build Script Functions

#### `renderMarkdown(filePath)`
Converts markdown file to HTML with metadata.

**Parameters:**
- `filePath` (string): Path to markdown file

**Returns:**
```javascript
{
  html: string,           // Rendered HTML
  frontmatter: object     // YAML metadata
}
```

#### `generateTableOfContents(html)`
Extracts headings and creates navigable TOC.

**Parameters:**
- `html` (string): HTML content

**Returns:**
```html
<nav class="toc">
  <ul>
    <li><a href="#section-id">Section Title</a></li>
  </ul>
</nav>
```

#### `addHeadingIds(html)`
Adds unique IDs to all heading elements for internal linking.

**Parameters:**
- `html` (string): HTML content

**Returns:**
- `html` (string): Modified HTML with IDs

## 4. Styling System

### 4.1 CSS Modules

#### main.css
- Global typography and layout
- Navigation bar styling
- Article and content formatting
- Responsive breakpoints (768px, 1024px)

#### docs.css
- Documentation-specific sidebar layout
- Navigation components
- Documentation-focused typography

#### syntax.css
- Code block highlighting
- Monospace font styling

### 4.2 Design Tokens

```css
--primary-color: #0066cc;       /* Brand blue */
--secondary-color: #f0f2f5;     /* Light gray */
--text-color: #1a1a1a;          /* Dark text */
--text-light: #666;              /* Gray text */
--border-color: #e0e0e0;        /* Subtle borders */
--bg-color: #ffffff;             /* White background */
```

## 5. Markdown Format

### 5.1 Front Matter

```yaml
---
title: Page Title
description: Short description
date: 2026-05-15
---
```

### 5.2 Content Syntax

```markdown
# Heading 1
## Heading 2
### Heading 3

Paragraph text with **bold** and *italic*.

- Unordered list
- Another item

1. Ordered list
2. Another item

[Link text](https://example.com)

```code block```

> Blockquote
```

## 6. Build Commands

### 6.1 npm Scripts

```bash
npm run build        # One-time build
npm run dev         # Watch and rebuild
npm run serve       # Start local HTTP server
```

### 6.2 Output

- **dist/**: Generated HTML files mirror source structure
- **dist/styles/**: CSS files copied to output
- **dist/index.html**: Main entry point

## 7. File Processing Flow

```
Markdown File
    ↓
Parse Front Matter (gray-matter)
    ↓
Convert to HTML (marked)
    ↓
Add Heading IDs
    ↓
Generate TOC
    ↓
Apply HTML Template
    ↓
Write to dist/
```

## 8. Future Enhancements

- [ ] Static file copying (images, assets)
- [ ] Search functionality
- [ ] RSS feed generation
- [ ] Syntax highlighting for code blocks
- [ ] Sitemap generation
- [ ] Analytics integration
- [ ] Dark mode support

---

**Document Status**: Draft
**Last Updated**: May 15, 2026
**Version**: 1.0.0-alpha
