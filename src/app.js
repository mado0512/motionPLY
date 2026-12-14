import { getProgress, modeLabel, subscribe } from "./store.js"
import { renderHome } from "./views/home.js"
import { renderLesson } from "./views/lesson.js"
import { escapeHtml, pad2 } from "./utils.js"

const GROUP_TITLES = {
  basics: "基础",
  advanced: "进阶",
  final: "综合",
}

function brandMark() {
  return `
    <span class="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="32" height="32">
        <rect width="64" height="64" rx="16" fill="#141318" />
        <circle cx="20" cy="40" r="8" fill="#c8f169" opacity=".3" />
        <circle cx="31" cy="33" r="9.5" fill="#c8f169" opacity=".55" />
        <circle cx="44" cy="25" r="11" fill="url(#brand-g)" />
        <defs>
          <linearGradient id="brand-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#c8f169" />
            <stop offset="1" stop-color="#7a5cff" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  `
}

function buildSideNav(lessons) {
  let html = ""
  let currentGroup = null
  for (const lesson of lessons) {
    if (lesson.group !== currentGroup) {
      if (currentGroup !== null) html += "</div>"
      currentGroup = lesson.group
      html += `<div class="nav-group">`
      html += `<p class="nav-group-title">${escapeHtml(GROUP_TITLES[currentGroup] ?? currentGroup)}</p>`
    }
    html += `
      <a class="nav-item" href="#/lesson/${lesson.id}" data-nav-id="${lesson.id}">
        <span class="nav-num">${pad2(lesson.order)}</span>
        <span class="nav-name">${escapeHtml(lesson.short)}</span>
        <span class="nav-tick" aria-hidden="true">✓</span>
      </a>`
  }
  if (currentGroup !== null) html += "</div>"
  return html
}

function buildMobileNav(lessons) {
  return lessons
    .map(
      (lesson) => `
      <a class="mobile-chip" href="#/lesson/${lesson.id}" data-nav-id="${lesson.id}">
        <span class="mobile-chip-num">${pad2(lesson.order)}</span>
        <span class="mobile-chip-name">${escapeHtml(lesson.short)}</span>
        <span class="mobile-chip-tick" aria-hidden="true">✓</span>
      </a>`
    )
    .join("")
}

export function startApp({ lessons }) {
  const app = document.getElementById("app")
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]))

  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar">
        <a class="brand" href="#/" aria-label="motionPLY 首页">
          ${brandMark()}
          <span class="brand-text"><strong>motion<span>PLY</span></strong><small>动手学 Motion</small></span>
        </a>

        <div class="side-progress">
          <div class="side-progress-row">
            <span>学习进度</span>
            <strong><span data-count>0</span><span class="side-total"> / ${lessons.length}</span></strong>
          </div>
          <div class="progress-track" data-bar role="progressbar" aria-label="学习进度" aria-valuemin="0" aria-valuemax="${lessons.length}" aria-valuenow="0">
            <span data-bar-fill></span>
          </div>
          <p class="mode-note" data-mode></p>
        </div>

        <nav class="side-nav" aria-label="课程目录">
          ${buildSideNav(lessons)}
        </nav>

        <div class="side-foot">
          <span class="side-version">Motion 15.0.2 · 原生 JS</span>
          <a href="https://github.com/mado0512/motionPLY" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </aside>

      <header class="mobile-bar">
        <a class="brand brand-mobile" href="#/" aria-label="motionPLY 首页">
          ${brandMark()}
          <span class="brand-text"><strong>motion<span>PLY</span></strong></span>
        </a>
        <span class="mobile-count"><span data-count>0</span> / ${lessons.length} 完成</span>
      </header>

      <nav class="mobile-nav" aria-label="课程目录">
        ${buildMobileNav(lessons)}
      </nav>

      <main class="main">
        <div id="view"></div>
      </main>
    </div>
  `

  const view = app.querySelector("#view")
  let dispose = null
  let currentLessonId = null

  function readRoute() {
    const raw = location.hash.replace(/^#\/?/, "")
    const match = raw.match(/^lesson\/([a-z0-9-]+)\/?$/)
    return { lesson: match ? byId.get(match[1]) ?? null : null }
  }

  function updateChrome() {
    const { completed, count, total, mode } = getProgress()
    const done = new Set(completed)
    const percent = total ? Math.round((count / total) * 100) : 0

    app.querySelectorAll("[data-count]").forEach((node) => {
      node.textContent = String(count)
    })

    app.querySelectorAll("[data-bar]").forEach((bar) => {
      bar.setAttribute("aria-valuenow", String(count))
      bar.setAttribute("aria-valuemax", String(total))
    })
    app.querySelectorAll("[data-bar-fill]").forEach((fill) => {
      fill.style.width = `${percent}%`
    })
    app.querySelectorAll("[data-mode]").forEach((node) => {
      node.textContent = modeLabel(mode)
    })

    app.querySelectorAll("[data-nav-id]").forEach((node) => {
      const id = node.getAttribute("data-nav-id")
      node.classList.toggle("is-done", done.has(id))
      const active = id === currentLessonId
      node.classList.toggle("is-active", active)
      if (active) node.setAttribute("aria-current", "page")
      else node.removeAttribute("aria-current")
    })
  }

  function renderRoute() {
    if (typeof dispose === "function") {
      try {
        dispose()
      } catch (error) {
        console.error(error)
      }
    }
    dispose = null

    const { lesson } = readRoute()
    currentLessonId = lesson?.id ?? null
    view.innerHTML = ""

    if (lesson) {
      document.title = `${pad2(lesson.order)} · ${lesson.short} — motionPLY`
      dispose = renderLesson(view, lesson, { lessons, byId })
    } else {
      document.title = "motionPLY — 动手学 Motion"
      dispose = renderHome(view, { lessons })
    }

    updateChrome()
    window.scrollTo(0, 0)
  }

  window.addEventListener("hashchange", renderRoute)
  subscribe(updateChrome)
  renderRoute()
}
