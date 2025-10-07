import React, { useState } from "react";
import { Copy, Menu ,Check } from "lucide-react";


const lessons = [
  {
    id: 1,
    level: "Junior",
    title: "Introduction to HTML",
    content: `
      <div class="lesson">
        <h3>Introduction to HTML</h3>
        <p><strong>HTML</strong> (HyperText Markup Language) is the standard markup language used to create web pages. It defines the structure of content using elements (tags).</p>

        <h4>Why HTML?</h4>
        <ul>
          <li>Provides the structure of web pages.</li>
          <li>Is interpreted by browsers to render content.</li>
          <li>Works together with CSS (presentation) and JavaScript (behavior).</li>
        </ul>

        <h4>Basic concept</h4>
        <p>HTML documents are tree structures of elements such as <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, <code>&lt;body&gt;</code>, headings, paragraphs, links, lists, images, and more.</p>
      </div>
    `,
    code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My First HTML Page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>This is a simple HTML page.</p>
  </body>
</html>`,
    example: `
Open the file in your browser to see the rendered page.`,
    resources: [
      { name: "MDN HTML Guide", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "WHATWG HTML Standard", link: "https://html.spec.whatwg.org/" }
    ]
  },

  {
    id: 2,
    level: "Junior",
    title: "Setting Up Your Environment & Tools",
    content: `
      <div class="lesson">
        <h3>Setting Up Environment & Tools</h3>
        <p>You only need a text editor and a browser to start writing HTML. Recommended editors: VS Code, Sublime Text, or any lightweight editor.</p>

        <h4>Helpful tools</h4>
        <ul>
          <li>Developer Tools in browsers (Inspect Element)</li>
          <li>Live Server extensions to auto-reload pages</li>
          <li>Validators like W3C HTML Validator</li>
        </ul>
      </div>
    `,
    code: `# Example of opening a folder and starting VS Code (CLI)
code .`,
    example: `Use Live Server extension in VS Code to view changes automatically.`,
    resources: [
      { name: "Visual Studio Code", link: "https://code.visualstudio.com/" },
      { name: "Live Server (VSCode extension)", link: "https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer" }
    ]
  },

  {
    id: 3,
    level: "Junior",
    title: "HTML Document Structure",
    content: `
      <div class="lesson">
        <h3>HTML Document Structure</h3>
        <p>Every HTML document follows a basic structure. Key parts: DOCTYPE, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, and <code>&lt;body&gt;</code>.</p>

        <h4>Main elements</h4>
        <ul>
          <li><code>&lt;!doctype html&gt;</code> — declares the document type.</li>
          <li><code>&lt;html lang="en"&gt;</code> — root element.</li>
          <li><code>&lt;head&gt;</code> — metadata (title, meta, links).</li>
          <li><code>&lt;body&gt;</code> — visible content (text, images, forms).</li>
        </ul>
      </div>
    `,
    code: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Document structure</title>
</head>
<body>
  <!-- visible content goes here -->
</body>
</html>`,
    example: `Inspect a basic page and view the head and body sections in DevTools.`,
    resources: [
      { name: "MDN: Document structure", link: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure" }
    ]
  },

  {
    id: 4,
    level: "Junior",
    title: "Text Content & Headings",
    content: `
      <div class="lesson">
        <h3>Text Content & Headings</h3>
        <p>Use semantic elements to represent text: headings (<code>&lt;h1&gt;..&lt;h6&gt;</code>), paragraphs (<code>&lt;p&gt;</code>), and text-level tags like <code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code>.</p>

        <h4>Best practices</h4>
        <ul>
          <li>Use one <code>&lt;h1&gt;</code> per page for the main heading.</li>
          <li>Use headings to express document outline (accessibility & SEO).</li>
        </ul>
      </div>
    `,
    code: `<h1>Main Title</h1>
<h2>Section Title</h2>
<p>This is a paragraph. Use <strong>strong</strong> for important text and <em>em</em> for emphasis.</p>`,
    example: `Search engine crawlers use headings to understand page structure.`,
    resources: [
      { name: "MDN: Headings and structure", link: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements" }
    ]
  },

  {
    id: 5,
    level: "Junior",
    title: "Links & Anchors",
    content: `
      <div class="lesson">
        <h3>Links & Anchors</h3>
        <p>Use <code>&lt;a&gt;</code> to create links between pages, external resources, or different positions within the same page.</p>

        <h4>Attributes</h4>
        <ul>
          <li><code>href</code> — link URL</li>
          <li><code>target="_blank"</code> — open in new tab (add <code>rel="noopener noreferrer"</code>)</li>
          <li><code>title</code> — optional tooltip text</li>
        </ul>
      </div>
    `,
    code: `<a href="https://example.com" target="_blank" rel="noopener noreferrer">Visit Example</a>
<a href="#section1">Jump to section 1</a>`,
    example: `Use anchor links for a single-page table of contents.`,
    resources: [
      { name: "MDN: <a> element", link: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a" }
    ]
  },

  {
    id: 6,
    level: "Junior",
    title: "Images & Media Basics",
    content: `
      <div class="lesson">
        <h3>Images & Media Basics</h3>
        <p>Use <code>&lt;img&gt;</code> for images and provide <code>alt</code> for accessibility. Use <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code> for image captions.</p>

        <h4>Important attributes</h4>
        <ul>
          <li><code>src</code> — image source</li>
          <li><code>alt</code> — alternative text for screen readers</li>
          <li><code>width</code>, <code>height</code> — recommended to improve layout stability</li>
        </ul>
      </div>
    `,
    code: `<figure>
  <img src="/images/logo.png" alt="Company logo" width="200" height="80" />
  <figcaption>Company logo</figcaption>
</figure>`,
    example: `Always include descriptive alt text for accessibility and SEO.`,
    resources: [
      { name: "MDN: Images in HTML", link: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img" }
    ]
  },

  {
    id: 7,
    level: "Junior",
    title: "Lists (Ordered & Unordered) & Description Lists",
    content: `
      <div class="lesson">
        <h3>Lists</h3>
        <p>Use lists to group related items: <code>&lt;ul&gt;</code> (unordered), <code>&lt;ol&gt;</code> (ordered), and <code>&lt;dl&gt;</code> (description lists).</p>

        <h4>Examples</h4>
        <ul>
          <li>Navigation menus</li>
          <li>Steps in a process</li>
          <li>FAQ pairs with description lists</li>
        </ul>
      </div>
    `,
    code: `<ul>
  <li>First item</li>
  <li>Second item</li>
</ul>

<ol>
  <li>Step one</li>
  <li>Step two</li>
</ol>

<dl>
  <dt>Term</dt>
  <dd>Definition of the term</dd>
</dl>`,
    example: `Use CSS to style list markers or create custom navigation lists.`,
    resources: []
  },

  {
    id: 8,
    level: "Junior",
    title: "Tables & Tabular Data",
    content: `
      <div class="lesson">
        <h3>Tables</h3>
        <p>Use tables to present tabular data. Avoid using tables for layout. Use <code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code>, and <code>&lt;td&gt;</code>.</p>

        <h4>Accessibility tips</h4>
        <ul>
          <li>Include <code>scope</code> attributes on header cells when appropriate.</li>
          <li>Use captions with <code>&lt;caption&gt;</code> to describe the table.</li>
        </ul>
      </div>
    `,
    code: `<table>
  <caption>Monthly sales</caption>
  <thead>
    <tr><th scope="col">Month</th><th scope="col">Sales</th></tr>
  </thead>
  <tbody>
    <tr><td>January</td><td>$1,200</td></tr>
    <tr><td>February</td><td>$900</td></tr>
  </tbody>
</table>`,
    example: `Use CSS for responsive table handling (scrolling container) on small screens.`,
    resources: []
  },

  {
    id: 9,
    level: "Junior",
    title: "Forms Basics",
    content: `
      <div class="lesson">
        <h3>Forms Basics</h3>
        <p>Forms collect user input. Use <code>&lt;form&gt;</code> with inputs like <code>&lt;input&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;select&gt;</code>, and <code>&lt;button&gt;</code>.</p>

        <h4>Key attributes</h4>
        <ul>
          <li><code>action</code> — where the form data is sent</li>
          <li><code>method</code> — HTTP method (GET or POST)</li>
          <li><code>name</code> — input identifier</li>
        </ul>
      </div>
    `,
    code: `<form action="/submit" method="POST">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" required />
  <button type="submit">Submit</button>
</form>`,
    example: `Always associate <code>&lt;label&gt;</code> with inputs for accessibility.`,
    resources: [
      { name: "MDN: Forms", link: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form" }
    ]
  },

  {
    id: 10,
    level: "Junior",
    title: "Form Inputs & Validation",
    content: `
      <div class="lesson">
        <h3>Form Inputs & Validation</h3>
        <p>HTML provides many input types: <code>text</code>, <code>email</code>, <code>number</code>, <code>checkbox</code>, <code>radio</code>, <code>file</code>, and more. Use built-in validation attributes like <code>required</code>, <code>minlength</code>, <code>pattern</code>.</p>

        <h4>Example attributes</h4>
        <ul>
          <li><code>required</code> — field must be filled</li>
          <li><code>pattern</code> — regex pattern for input validation</li>
          <li><code>type="email"</code> — browser-level email validation</li>
        </ul>
      </div>
    `,
    code: `<form>
  <input type="email" name="email" required placeholder="you@example.com" />
  <input type="password" name="password" minlength="8" required />
  <button type="submit">Register</button>
</form>`,
    example: `Use client-side validation for UX and server-side validation for security.`,
    resources: []
  },

  {
    id: 11,
    level: "Mid",
    title: "Semantic HTML & Accessibility",
    content: `
      <div class="lesson">
        <h3>Semantic HTML & Accessibility</h3>
        <p>Semantic HTML uses elements that describe their meaning: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>.</p>

        <h4>Accessibility basics</h4>
        <ul>
          <li>Use ARIA roles when needed (but prefer semantic elements).</li>
          <li>Provide <code>alt</code> text, label form fields, and ensure keyboard navigation.</li>
        </ul>
      </div>
    `,
    code: `<header>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Article title</h1>
    <p>Article content</p>
  </article>
</main>`,
    example: `Use semantic elements to improve screen reader navigation and SEO.`,
    resources: [
      { name: "WebAIM: Accessibility", link: "https://webaim.org/" },
      { name: "MDN: Accessibility", link: "https://developer.mozilla.org/en-US/docs/Web/Accessibility" }
    ]
  },

  {
    id: 12,
    level: "Mid",
    title: "Meta Tags, Document Head & SEO Basics",
    content: `
      <div class="lesson">
        <h3>Meta Tags, Document Head & SEO Basics</h3>
        <p>The <code>&lt;head&gt;</code> contains metadata: title, meta description, viewport, canonical links, and Open Graph tags for social sharing.</p>

        <h4>Important meta tags</h4>
        <ul>
          <li><code>&lt;title&gt;</code> — page title</li>
          <li><code>&lt;meta name="description" content="..."&gt;</code> — short description for search engines</li>
          <li><code>&lt;meta name="viewport" ...&gt;</code> — responsive behavior on mobile</li>
        </ul>
      </div>
    `,
    code: `<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>My Page Title</title>
  <meta name="description" content="Short description of the page." />
  <link rel="canonical" href="https://example.com/current-page" />
</head>`,
    example: `Use unique titles and descriptions for each page for better SEO.`,
    resources: [
      { name: "Google SEO Starter Guide", link: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },

  {
    id: 13,
    level: "Mid",
    title: "Responsive Images & Picture Element",
    content: `
      <div class="lesson">
        <h3>Responsive Images & &lt;picture&gt;</h3>
        <p>Use <code>srcset</code> and the <code>&lt;picture&gt;</code> element to serve appropriately sized images to different devices and resolutions.</p>

        <h4>Example usage</h4>
        <ul>
          <li><code>&lt;img srcset="..." sizes="..."&gt;</code> for resolution switching</li>
          <li><code>&lt;picture&gt;</code> for art direction (different crops at different widths)</li>
        </ul>
      </div>
    `,
    code: `<picture>
  <source media="(min-width: 800px)" srcset="/images/hero-large.jpg">
  <source media="(min-width: 480px)" srcset="/images/hero-medium.jpg">
  <img src="/images/hero-small.jpg" alt="Hero image" />
</picture>`,
    example: `Use optimized formats (WebP) and size attributes for performance.`,
    resources: []
  },

  {
    id: 14,
    level: "Mid",
    title: "HTML5 APIs (Canvas, Drag & Drop, Web Storage)",
    content: `
      <div class="lesson">
        <h3>HTML5 APIs</h3>
        <p>HTML provides built-in APIs that interact with the DOM and browser features: <code>canvas</code>, Drag & Drop, Web Storage (localStorage/sessionStorage), Geolocation, and more.</p>

        <h4>Examples</h4>
        <ul>
          <li><code>&lt;canvas&gt;</code> for custom graphics</li>
          <li>Drag & Drop for interactive UIs</li>
          <li>localStorage for storing small data on the client</li>
        </ul>
      </div>
    `,
    code: `<!-- Canvas -->
<canvas id="myCanvas" width="300" height="150"></canvas>

<!-- localStorage -->
<script>
  localStorage.setItem('name', 'Alice');
  console.log(localStorage.getItem('name'));
</script>`,
    example: `Use canvas with JS for charts or simple games; use localStorage for saving user preferences.`,
    resources: [
      { name: "MDN: Web APIs", link: "https://developer.mozilla.org/en-US/docs/Web/API" }
    ]
  },

  {
    id: 15,
    level: "Mid",
    title: "Web Components & Custom Elements (Intro)",
    content: `
      <div class="lesson">
        <h3>Web Components & Custom Elements</h3>
        <p>Web Components allow you to create reusable custom HTML elements with encapsulated structure and styles (Shadow DOM).</p>

        <h4>Core parts</h4>
        <ul>
          <li>Custom Elements</li>
          <li>Shadow DOM</li>
          <li>HTML Templates</li>
        </ul>
      </div>
    `,
    code: `<!-- template -->
<template id="my-card">
  <style> .card { padding: 1em; border: 1px solid #ddd; }</style>
  <div class="card">
    <slot></slot>
  </div>
</template>

<script>
  class MyCard extends HTMLElement {
    constructor() {
      super();
      const template = document.getElementById('my-card').content;
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.appendChild(template.cloneNode(true));
    }
  }
  customElements.define('my-card', MyCard);
</script>

<my-card>Content inside card</my-card>`,
    example: `Web Components work natively in browsers and can be used without frameworks.`,
    resources: [
      { name: "MDN: Web Components", link: "https://developer.mozilla.org/en-US/docs/Web/Web_Components" }
    ]
  },

  {
    id: 16,
    level: "Mid",
    title: "Performance Best Practices & Accessibility Checklist",
    content: `
      <div class="lesson">
        <h3>Performance & Accessibility</h3>
        <p>Improve performance and accessibility by following best practices: optimize images, use semantic HTML, lazy-load resources, minimize render-blocking scripts, and add ARIA where needed.</p>

        <h4>Quick checklist</h4>
        <ul>
          <li>Optimize and compress images</li>
          <li>Use <code>loading="lazy"</code> for offscreen images</li>
          <li>Defer or async scripts when possible</li>
          <li>Use semantic tags and proper labels for forms</li>
          <li>Test with Lighthouse and screen readers</li>
        </ul>
      </div>
    `,
    code: `<!-- lazy loading -->
<img src="/images/hero.jpg" loading="lazy" alt="Hero image">`,
    example: `Run Lighthouse audit in Chrome DevTools and follow recommendations.`,
    resources: [
      { name: "Google Lighthouse", link: "https://developers.google.com/web/tools/lighthouse" }
    ]
  },

  {
    id: 17,
    level: "Mid",
    title: "Progressive Enhancement & Offline (Service Workers Intro)",
    content: `
      <div class="lesson">
        <h3>Progressive Enhancement & Offline</h3>
        <p>Progressive enhancement builds sites that work on basic browsers and enhance for advanced browsers. For offline capability, Service Workers allow caching and offline responses.</p>

        <h4>Basic service worker registration</h4>
        <p>Service workers are JavaScript files that run in the background and manage cache and network requests.</p>
      </div>
    `,
    code: `// Register a service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('Service worker registered', reg);
    });
  });
}

// Example sw.js (very basic)
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('v1').then(cache => cache.addAll(['/','/index.html','/styles.css']))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});`,
    example: `Use service workers carefully; test caching logic to avoid stale content.`,
    resources: [
      { name: "Google Workbox", link: "https://developers.google.com/web/tools/workbox" },
      { name: "MDN: Service Workers", link: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API" }
    ]
  }
];

// export default lessons;
// export default lessons;


const HtmlDocs = () => {
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
       setCopied(true);
  setTimeout(() => setCopied(false), 2000);
    
  };

  

  // فلترة الدروس حسب البحث
  const filteredLessons = lessons.filter(
    (lesson) =>
      lesson.title.toLowerCase().includes(search.toLowerCase()) ||
      lesson.level.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-gray-800 text-gray-100">
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 rounded-md shadow-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
     {/* 🔹 Mobile Sidebar Toggle Icon (يظهر فقط في الشاشات الصغيرة) */}
<button
  onClick={() => setSidebarOpen(!sidebarOpen)}
  className="md:hidden fixed bottom-6 left-6 z-50 p-4 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg transition-all duration-300 active:scale-95"
>
  {sidebarOpen ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )}
</button>

{/* 🔹 Sidebar ثابت */}
{/* 🔹 Mobile Sidebar Toggle Icon (يظهر فقط في الشاشات الصغيرة) */}
<button
  onClick={() => setSidebarOpen(!sidebarOpen)}
  className="md:hidden fixed bottom-6 left-6 z-50 p-4 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg transition-all duration-300 active:scale-95"
>
  {sidebarOpen ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )}
</button>

{/* 🔹 Sidebar ثابت مع Scroll داخلي */}
<aside
  className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-72 p-5 
  bg-slate-800/90 border-r border-gray-700 backdrop-blur-md shadow-xl 
  transition-transform duration-300 z-40 
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
  md:translate-x-0 md:flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800`}
>
  <h2 className="text-2xl font-bold text-blue-400 mb-5 tracking-wide">
    Laravel Docs
  </h2>

  <input
    type="text"
    placeholder="Search lessons..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full mb-5 px-3 py-2 text-sm bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
  />

  <ul className="space-y-3 flex-1">
    {filteredLessons.length > 0 ? (
      filteredLessons.map((lesson) => (
        <li
          key={lesson.id}
          onClick={() => {
            setSelectedLesson(lesson);
            setSidebarOpen(false);
          }}
          className={`cursor-pointer px-3 py-2 rounded-lg text-sm font-medium transition-all ${
            selectedLesson.id === lesson.id
              ? "bg-blue-600 text-white shadow-md"
              : "hover:bg-gray-700 text-gray-300"
          }`}
        >
          {lesson.level} → {lesson.title}
        </li>
      ))
    ) : (
      <li className="text-gray-400 text-sm italic">No lessons found.</li>
    )}
  </ul>
</aside>



      {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto ml-0 md:ml-72">
      <div className="max-w-3xl w-full mx-auto">
        <div className="bg-slate-800/60 border border-gray-700 backdrop-blur-lg shadow-lg rounded-2xl p-8 transition-all hover:shadow-blue-800/40">
          <h1 className="text-3xl font-extrabold text-blue-400 mb-4">
            {selectedLesson.title}
          </h1>
          <p className="text-gray-300 whitespace-pre-wrap mb-6 leading-relaxed">
            {selectedLesson.content}
          </p>

          {selectedLesson.code && (
            <div className="relative bg-gray-900 text-gray-100 rounded-xl overflow-hidden border border-gray-700">
              <button
                onClick={() => copyToClipboard(selectedLesson.code)}
                className={`absolute top-0 right-2 text-xs px-3 py-1 rounded flex items-center gap-1 transition-all ${
                  copied
                    ? "bg-green-600 text-white"
                    : "bg-blue-600 hover:bg-blue-500"
                }`}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied!" : "Copy"}
              </button>

              <pre className="p-4 overflow-x-auto text-sm font-mono">
                {selectedLesson.code}
              </pre>
            </div>
          )}
        </div>
      </div>
    </main>
    </div>
  );
};

export default HtmlDocs;
