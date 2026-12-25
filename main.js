:root {
  --bg: #0e1014;
  --surface: #161a21;
  --line: #28303d;
  --text: #f1f5f9;
  --muted: #9aa6b8;
  --accent: #38bdf8;
  --ink-dark: #07131a;
}

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.wrap { width: min(1040px, 100% - 2rem); margin: 0 auto; }

.site-header {
  position: sticky;
  top: 0;
  background: rgba(14, 16, 20, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--line);
}

.nav-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  gap: 1rem;
}

.brand { color: var(--text); text-decoration: none; font-weight: 700; }

.nav-menu { display: flex; gap: 1.25rem; }

.nav-menu a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.95rem;
}

.nav-menu a[aria-current="page"],
.nav-menu a:hover { color: var(--accent); }

.nav-toggle {
  display: none;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 0.45rem 0.75rem;
  cursor: pointer;
}

.hero { padding: 4.5rem 0 2.5rem; }
.tag { color: var(--accent); font-size: 0.9rem; margin: 0 0 0.5rem; }
h1 { margin: 0; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.15; }
.lead { color: var(--muted); max-width: 60ch; font-size: 1.05rem; }
.page-head { padding: 3rem 0 1.5rem; }

.actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }

.btn {
  display: inline-block;
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
}

.btn.primary { background: var(--accent); color: var(--ink-dark); }
.btn.ghost { border-color: var(--line); color: var(--text); }

.grid-3, .grid-2 {
  display: grid;
  gap: 1rem;
  margin: 1.5rem 0 3.5rem;
}

.grid-3 { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.grid-2 { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }

.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 1.35rem;
}

.card h2 { margin: 0 0 0.4rem; font-size: 1.15rem; }
.card p { margin: 0; color: var(--muted); }

.form-grid { display: grid; gap: 1rem; max-width: 600px; margin-bottom: 3.5rem; }
label { display: grid; gap: 0.35rem; font-size: 0.92rem; }

input, textarea {
  width: 100%;
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.status { min-height: 1.2rem; color: var(--accent); margin: 0; }

.site-footer { border-top: 1px solid var(--line); padding: 1.5rem 0; color: var(--muted); font-size: 0.9rem; }
.footer-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.75rem; }
.site-footer a { color: var(--text); text-decoration: none; }

@media (max-width: 700px) {
  .nav-toggle { display: inline-block; }
  .nav-menu {
    display: none;
    position: absolute;
    left: 0;
    right: 0;
    top: 64px;
    flex-direction: column;
    padding: 1rem;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
  }
  .nav-menu.open { display: flex; }
}