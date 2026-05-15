#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const marked = require('marked');
const matter = require('gray-matter');
const chokidar = require('chokidar');

const CONTENT_DIR = path.join(__dirname, 'content');
const DOCS_DIR = path.join(__dirname, 'docs');
const DIST_DIR = path.join(__dirname, 'dist');
const TEMPLATES_DIR = path.join(__dirname, 'templates');

// Ensure dist directory exists
if (!fs.existsSync(DIST_DIR)) {
    fs.mkdirSync(DIST_DIR, { recursive: true });
}

// Read template
function getTemplate(name = 'default') {
    const templatePath = path.join(TEMPLATES_DIR, `${name}.html`);
    return fs.readFileSync(templatePath, 'utf8');
}

// Generate table of contents from markdown headings
function generateTableOfContents(html) {
    const headings = [];
    const headingRegex = /<h([1-6])(?:\s[^>]*)?>([^<]+)<\/h\1>/gi;
    let match;

    while ((match = headingRegex.exec(html)) !== null) {
        const level = parseInt(match[1]);
        const text = match[2];
        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
        headings.push({ level, text, id });
    }

    let toc = '<nav class="toc">\n<h3>Contents</h3>\n<ul>\n';
    let currentLevel = 1;

    headings.forEach((h, i) => {
        if (h.level > currentLevel) {
            toc += '<ul>\n'.repeat(h.level - currentLevel);
            currentLevel = h.level;
        } else if (h.level < currentLevel) {
            toc += '</ul>\n'.repeat(currentLevel - h.level);
            currentLevel = h.level;
        }
        toc += `<li><a href="#${h.id}">${h.text}</a></li>\n`;
    });

    toc += '</ul>\n'.repeat(currentLevel - 1) + '</ul>\n</nav>\n';
    return toc;
}

// Add IDs to headings
function addHeadingIds(html) {
    return html.replace(/<h([1-6])(?:\s[^>]*)?>([^<]+)<\/h\1>/gi, (match, level, text) => {
        const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
        return `<h${level} id="${id}">${text}</h${level}>`;
    });
}

// Convert markdown file to HTML
function renderMarkdown(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const { data: frontmatter, content: markdown } = matter(content);

    let html = marked.parse(markdown);
    html = addHeadingIds(html);

    return { html, frontmatter };
}

// Generate HTML file
function generateHTML(markdown, filePath, template = 'default') {
    const { html, frontmatter } = renderMarkdown(markdown);
    const toc = generateTableOfContents(html);

    let htmlTemplate = getTemplate(template);

    htmlTemplate = htmlTemplate
        .replaceAll('{title}', frontmatter.title || path.basename(markdown, '.md'))
        .replaceAll('{description}', frontmatter.description || '')
        .replaceAll('{toc}', toc)
        .replaceAll('{content}', html)
        .replaceAll('{date}', frontmatter.date || new Date().toLocaleDateString());

    return htmlTemplate;
}

// Process markdown files
function processMarkdownFile(mdPath, outputDir) {
    const relativePath = path.relative(CONTENT_DIR, mdPath);
    const outputPath = path.join(outputDir, relativePath.replace('.md', '.html'));

    const outputSubDir = path.dirname(outputPath);
    if (!fs.existsSync(outputSubDir)) {
        fs.mkdirSync(outputSubDir, { recursive: true });
    }

    const html = generateHTML(mdPath, outputPath);
    fs.writeFileSync(outputPath, html, 'utf8');
    console.log(`✓ Built: ${relativePath}`);
}

// Copy static assets (CSS, images, etc)
function copyAssets() {
    const stylesSource = path.join(__dirname, 'styles');
    const stylesDest = path.join(DIST_DIR, 'styles');
    
    if (fs.existsSync(stylesSource)) {
        // Create styles directory in dist
        if (!fs.existsSync(stylesDest)) {
            fs.mkdirSync(stylesDest, { recursive: true });
        }
        
        // Copy all CSS files
        const files = fs.readdirSync(stylesSource);
        files.forEach(file => {
            const source = path.join(stylesSource, file);
            const dest = path.join(stylesDest, file);
            fs.copyFileSync(source, dest);
        });
        console.log(`✓ Copied assets`);
    }
}

// Build all markdown files
function buildAll() {
    console.log('🔨 Building static site...');

    // Process content files
    const walkContent = (dir) => {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            if (stat.isDirectory()) {
                walkContent(filePath);
            } else if (file.endsWith('.md')) {
                processMarkdownFile(filePath, DIST_DIR);
            }
        });
    };

    if (fs.existsSync(CONTENT_DIR)) {
        walkContent(CONTENT_DIR);
    }

    // Copy static assets
    copyAssets();

    console.log('✅ Build complete!');
}

// Watch mode
function watchFiles() {
    console.log('👀 Watching for changes...');

    chokidar.watch([CONTENT_DIR, TEMPLATES_DIR], {
        ignored: /node_modules/,
        persistent: true
    }).on('change', (filePath) => {
        console.log(`📝 Changed: ${filePath}`);
        buildAll();
    });
}

// Main
const args = process.argv.slice(2);
buildAll();

if (args.includes('--watch')) {
    watchFiles();
}
