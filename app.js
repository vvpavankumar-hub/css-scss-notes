const MODULES = [
  { id: "01", file: "module-01.md", title: "CSS Basics", topics: "Syntax, adding CSS to a page, basic selectors, comments" },
  { id: "02", file: "module-02.md", title: "Selectors, Cascade & Specificity", topics: "Combinators, pseudo-classes, pseudo-elements, inheritance, !important" },
  { id: "03", file: "module-03.md", title: "Box Model", topics: "Margin, border, padding, box-sizing, margin collapsing, overflow" },
  { id: "04", file: "module-04.md", title: "Units, Colors & Typography", topics: "px, em, rem, %, vh/vw, dvh, color formats, oklch, web fonts, clamp()" },
  { id: "05", file: "module-05.md", title: "Display & Positioning", topics: "block, inline, static to sticky, z-index, stacking context" },
  { id: "06", file: "module-06.md", title: "Flexbox", topics: "Axes, alignment, grow/shrink/basis, wrapping, common layouts" },
  { id: "07", file: "module-07.md", title: "CSS Grid", topics: "Tracks, areas, fr, minmax(), auto-fit/auto-fill, subgrid, Grid vs Flexbox" },
  { id: "08", file: "module-08.md", title: "Responsive Design", topics: "Mobile-first, media queries, container queries, responsive images" },
  { id: "09", file: "module-09.md", title: "Visual Effects & Animation", topics: "Backgrounds, shadows, transforms, transitions, keyframes" },
  { id: "10", file: "module-10.md", title: "Modern CSS", topics: "Variables, :is(), :where(), :has(), native nesting, cascade layers, logical properties" },
  { id: "11", file: "module-11.md", title: "Performance, Accessibility & Architecture", topics: "Reflow and repaint, critical CSS, focus styles, BEM, prefers-reduced-motion" },
  { id: "12", file: "module-12.md", title: "SCSS Basics", topics: "Setup, compiling, variables, nesting, &, data types" },
  { id: "13", file: "module-13.md", title: "SCSS Modularity & Reuse", topics: "Partials, @use, @forward, mixins, functions, @extend, placeholders" },
  { id: "14", file: "module-14.md", title: "Advanced SCSS", topics: "Conditions, loops, lists, maps, built-in modules, interpolation" },
  { id: "15", file: "module-15.md", title: "SCSS in Real Projects", topics: "7-1 folder pattern, theming, design tokens, Angular component styles, moving from @import to @use" },
  { id: "16", file: "module-16.md", title: "Interview Mastery", topics: "Coding challenges, debugging scenarios, tricky questions, mock interview, final revision" }
];

// State
let currentIndex = 0;
let completedModules = JSON.parse(localStorage.getItem("completedModules") || "[]");

// DOM Elements
const moduleListEl = document.getElementById("module-list");
const markdownBodyEl = document.getElementById("markdown-body");
const searchInputEl = document.getElementById("search-input");
const currentModuleTagEl = document.getElementById("current-module-tag");
const completeCheckboxEl = document.getElementById("complete-checkbox");
const progressTextEl = document.getElementById("progress-text");
const progressFillEl = document.getElementById("progress-fill");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const prevTitleEl = document.getElementById("prev-title");
const nextTitleEl = document.getElementById("next-title");
const sidebarEl = document.getElementById("sidebar");
const overlayEl = document.getElementById("sidebar-overlay");

// Initialize Theme
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

// Render Sidebar List
function renderSidebar(filter = "") {
  const query = filter.toLowerCase().trim();
  moduleListEl.innerHTML = "";

  MODULES.forEach((mod, index) => {
    const matches =
      mod.title.toLowerCase().includes(query) ||
      mod.topics.toLowerCase().includes(query) ||
      mod.id.includes(query);

    if (!matches) return;

    const li = document.createElement("li");
    li.className = `module-item ${index === currentIndex ? "active" : ""} ${
      completedModules.includes(mod.id) ? "completed" : ""
    }`;

    li.innerHTML = `
      <span class="module-num">${mod.id}</span>
      <span class="module-name" title="${mod.title}">${mod.title}</span>
      <span class="check-dot"></span>
    `;

    li.addEventListener("click", () => {
      loadModule(index);
      closeMobileSidebar();
    });

    moduleListEl.appendChild(li);
  });

  updateProgressUI();
}

function updateProgressUI() {
  const count = completedModules.length;
  const total = MODULES.length;
  progressTextEl.textContent = `${count} / ${total}`;
  progressFillEl.style.width = `${(count / total) * 100}%`;
}

// Load & Parse Markdown File
async function loadModule(index) {
  if (index < 0 || index >= MODULES.length) return;
  currentIndex = index;
  const mod = MODULES[index];

  // Update URL hash
  window.history.replaceState(null, "", `#module-${mod.id}`);

  // Update Top Bar & Checkbox
  currentModuleTagEl.textContent = `Module ${mod.id}`;
  completeCheckboxEl.checked = completedModules.includes(mod.id);

  // Update Pagination Buttons
  prevBtn.disabled = index === 0;
  prevTitleEl.textContent = index > 0 ? MODULES[index - 1].title : "None";

  nextBtn.disabled = index === MODULES.length - 1;
  nextTitleEl.textContent = index < MODULES.length - 1 ? MODULES[index + 1].title : "Completed";

  renderSidebar(searchInputEl.value);
  window.scrollTo({ top: 0, behavior: "smooth" });

  try {
    const response = await fetch(`./notes/${mod.file}`);
    if (!response.ok) throw new Error("File not found");
    const markdownText = await response.text();
    renderMarkdown(markdownText);
  } catch (err) {
    // Fallback preview if .md file isn't created yet or opened without a server
    const fallbackMd = `
# Module ${mod.id}: ${mod.title}

> **Note:** Could not load \`./notes/${mod.file}\`. Make sure the file exists in your \`notes/\` folder and you are running a local server (e.g., VS Code Live Server).

### Covered Topics
${mod.topics.split(", ").map((t) => `- ${t}`).join("\n")}

### Example Code Block
\`\`\`scss
// Sample SCSS for ${mod.title}
$primary-color: #4f46e5;

.interview-card {
  display: flex;
  align-items: center;
  border-left: 3px solid $primary-color;
  padding: 1rem;
}
\`\`\`
    `;
    renderMarkdown(fallbackMd);
  }
}

// function renderMarkdown(mdText) {
//   markdownBodyEl.innerHTML = marked.parse(mdText);

//   // Syntax highlight & add Copy buttons
//   markdownBodyEl.querySelectorAll("pre code").forEach((block) => {
//     hljs.highlightElement(block);

//     const pre = block.parentElement;
//     const wrapper = document.createElement("div");
//     wrapper.className = "code-block-wrapper";
//     pre.parentNode.insertBefore(wrapper, pre);
//     wrapper.appendChild(pre);

//     const copyBtn = document.createElement("button");
//     copyBtn.className = "copy-code-btn";
//     copyBtn.textContent = "Copy";
//     copyBtn.addEventListener("click", () => {
//       navigator.clipboard.writeText(block.innerText);
//       copyBtn.textContent = "Copied!";
//       setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
//     });
//     wrapper.appendChild(copyBtn);
//   });
// }

function parseMarkdownOffline(md) {
  const escapeHtml = (str) =>
    str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Extract fenced code blocks first so their contents aren't parsed as Markdown
  const codeBlocks = [];
  let text = md.replace(/```(\w*)\n([\s\(\S\)]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push({ lang: lang || "code", code: escapeHtml(code.trimEnd()) });
    return `@@CODEBLOCK_${idx}@@`;
  });

  // Escape remaining HTML
  text = escapeHtml(text);

  // Headings
  text = text.replace(/^### (.*$)/gm, "<h3>$1</h3>");
  text = text.replace(/^## (.*$)/gm, "<h2>$1</h2>");
  text = text.replace(/^# (.*$)/gm, "<h1>$1</h1>");

  // Blockquotes
  text = text.replace(/^&gt; (.*$)/gm, "<blockquote><p>$1</p></blockquote>");

  // Bold, Italic, Inline Code
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Markdown Tables
  text = text.replace(/((?:^\|.*\|\r?\n)+)/gm, (tableMatch) => {
    const rows = tableMatch.trim().split(/\r?\n/).filter((r) => !/^\|[\s:-]+\|$/.test(r.trim()));
    if (rows.length === 0) return tableMatch;
    const htmlRows = rows
      .map((row, i) => {
        const tag = i === 0 ? "th" : "td";
        const cells = row
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => `<${tag}>${c.trim()}</${tag}>`)
          .join("");
        return `<tr>${cells}</tr>`;
      })
      .join("");
    return `<table>${htmlRows}</table>\n`;
  });

  // Unordered Lists
  text = text.replace(/((?:^- .*\r?\n?)+)/gm, (listMatch) => {
    const items = listMatch
      .trim()
      .split(/\r?\n/)
      .map((item) => `<li>${item.replace(/^- /, "")}</li>`)
      .join("");
    return `<ul>${items}</ul>\n`;
  });

  // Paragraphs (wrap plain lines)
  text = text
    .split(/\n{2,}/)
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (/^<(h[1-3]|ul|ol|table|blockquote)|^@@CODEBLOCK_/.test(trimmed)) {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, "<br>")}</p>`;
    })
    .join("\n");

  // Restore fenced code blocks
  text = text.replace(/@@CODEBLOCK_(\d+)@@/g, (_, idx) => {
    const { lang, code } = codeBlocks[idx];
    return `<div class="code-block-wrapper"><pre><code class="language-${lang}">${code}</code></pre></div>`;
  });

  return text;
}

function renderMarkdown(mdText) {
  markdownBodyEl.innerHTML = parseMarkdownOffline(mdText);

  // Add Copy buttons to code blocks
  markdownBodyEl.querySelectorAll(".code-block-wrapper").forEach((wrapper) => {
    const codeEl = wrapper.querySelector("code");
    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-code-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(codeEl.innerText);
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    });
    wrapper.appendChild(copyBtn);
  });
}


// Event Listeners
completeCheckboxEl.addEventListener("change", (e) => {
  const modId = MODULES[currentIndex].id;
  if (e.target.checked) {
    if (!completedModules.includes(modId)) completedModules.push(modId);
  } else {
    completedModules = completedModules.filter((id) => id !== modId);
  }
  localStorage.setItem("completedModules", JSON.stringify(completedModules));
  renderSidebar(searchInputEl.value);
});

searchInputEl.addEventListener("input", (e) => renderSidebar(e.target.value));
prevBtn.addEventListener("click", () => loadModule(currentIndex - 1));
nextBtn.addEventListener("click", () => loadModule(currentIndex + 1));
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
document.getElementById("mobile-theme-toggle").addEventListener("click", toggleTheme);

// Mobile Drawer
function closeMobileSidebar() {
  sidebarEl.classList.remove("open");
  overlayEl.classList.remove("open");
}
document.getElementById("menu-toggle").addEventListener("click", () => {
  sidebarEl.classList.add("open");
  overlayEl.classList.add("open");
});
overlayEl.addEventListener("click", closeMobileSidebar);

// Boot App
initTheme();
const hashMatch = window.location.hash.match(/#module-(\d+)/);
const initialIndex = hashMatch
  ? Math.max(0, MODULES.findIndex((m) => m.id === hashMatch[1]))
  : 0;
loadModule(initialIndex);
