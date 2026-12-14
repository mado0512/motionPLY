import {
  getProgress,
  isCompleted,
  modeLabel,
  subscribe,
  toggleCompleted,
} from "../store.js"
import { escapeHtml, pad2 } from "../utils.js"

function formatControlValue(control, value) {
  if (control.type === "select") return ""
  if (typeof control.format === "function") return control.format(value)
  const step = String(control.step ?? 0.1)
  const decimals = step.includes(".") ? step.split(".")[1].length : 0
  return `${Number(value).toFixed(decimals)}${control.unit ?? ""}`
}

function renderControl(control) {
  const id = `control-${control.key}`
  const label = escapeHtml(control.label ?? control.key)

  if (control.type === "select") {
    return `
      <label class="control" for="${id}">
        <span class="control-head"><span class="control-name">${label}</span></span>
        <select class="control-select" id="${id}" data-control="${control.key}">
          ${control.options
            .map(
              (option) =>
                `<option value="${escapeHtml(option)}"${option === control.value ? " selected" : ""}>${escapeHtml(option)}</option>`
            )
            .join("")}
        </select>
      </label>`
  }

  return `
    <label class="control" for="${id}">
      <span class="control-head">
        <span class="control-name">${label}</span>
        <output class="control-output" for="${id}" data-output="${control.key}"></output>
      </span>
      <input class="control-range" id="${id}" type="range" data-control="${control.key}"
        min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" />
    </label>`
}

export function renderLesson(container, lesson, { lessons }) {
  const controls = lesson.controls ?? []
  const params = Object.fromEntries(controls.map((control) => [control.key, control.value]))
  const index = lessons.findIndex((item) => item.id === lesson.id)
  const prev = lessons[index - 1]
  const next = lessons[index + 1]

  container.innerHTML = `
    <article class="lesson">
      <div class="lesson-main">
        <a class="back-link" href="#/">← 返回课程地图</a>

        <header class="lesson-head">
          <p class="eyebrow">第 ${pad2(lesson.order)} 课 <span aria-hidden="true">·</span> ${escapeHtml(lesson.groupLabel)}</p>
          <h1>${escapeHtml(lesson.title)}</h1>
          <p class="lesson-sub">${escapeHtml(lesson.subtitle)}</p>
          <ul class="chips">
            ${lesson.concepts.map((concept) => `<li><code>${escapeHtml(concept)}</code></li>`).join("")}
          </ul>
        </header>

        <div class="prose">${lesson.body}</div>

        <section class="stage-card" aria-label="实时演示">
          <div class="stage-bar">
            <span class="stage-label">
              <span class="live-dot" aria-hidden="true"></span>
              实时演示
              <span class="stage-file">demo.js</span>
            </span>
            <button class="stage-replay" type="button" data-replay>↻ 重新播放</button>
          </div>

          <div class="stage"><div class="stage-inner" data-stage></div></div>
          <p class="stage-error" data-error role="alert" hidden></p>

          ${
            controls.length
              ? `<div class="controls" data-controls>${controls.map(renderControl).join("")}</div>`
              : ""
          }

          <p class="stage-hint">舞台跑的就是 <code>demo.js</code> 里的代码。改它、保存，Vite 会立刻更新这里。</p>
        </section>

        <section class="challenge-card" aria-label="小挑战">
          <div class="challenge-top">
            <span class="challenge-badge">小挑战</span>
            <span class="challenge-kicker">${escapeHtml(lesson.challenge.kicker ?? "动手改一改")}</span>
          </div>
          <div class="challenge-prompt">${lesson.challenge.prompt}</div>
          <details class="challenge-hint">
            <summary>卡住了？展开提示</summary>
            <div class="challenge-hint-body">${lesson.challenge.hint}</div>
          </details>
          <div class="challenge-actions">
            <button class="btn btn-complete" type="button" data-complete aria-pressed="false"></button>
            <span class="challenge-status" data-status></span>
          </div>
        </section>

        <footer class="lesson-foot">
          <div class="lesson-docs">
            <span class="docs-label">官方文档</span>
            <ul>
              ${lesson.docs
                .map(
                  (doc) =>
                    `<li><a href="${doc.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.title)} ↗</a></li>`
                )
                .join("")}
            </ul>
          </div>

          <nav class="lesson-pager" aria-label="上一课与下一课">
            ${
              prev
                ? `<a class="pager-link pager-prev" href="#/lesson/${prev.id}">
                    <span>← 上一课</span>
                    <strong>${pad2(prev.order)} ${escapeHtml(prev.short)}</strong>
                  </a>`
                : `<span class="pager-placeholder" aria-hidden="true"></span>`
            }
            ${
              next
                ? `<a class="pager-link pager-next" href="#/lesson/${next.id}">
                    <span>下一课 →</span>
                    <strong>${pad2(next.order)} ${escapeHtml(next.short)}</strong>
                  </a>`
                : `<a class="pager-link pager-next" href="#/"><span>全部结束 ✓</span><strong>回到课程地图 →</strong></a>`
            }
          </nav>
        </footer>
      </div>

      <aside class="lesson-side" aria-label="示例源码">
        <div class="source-card">
          <div class="source-bar">
            <span class="source-file"><span class="source-dot" aria-hidden="true"></span>demo.js</span>
            <button class="source-copy" type="button" data-copy>复制代码</button>
          </div>
          <pre class="source-code" tabindex="0"><code>${escapeHtml(lesson.source)}</code></pre>
          <p class="source-foot">这个舞台运行的就是这个文件 · 修改后保存，页面会自动热更新</p>
        </div>
      </aside>
    </article>
  `

  const stage = container.querySelector("[data-stage]")
  const errorBox = container.querySelector("[data-error]")
  const replayButton = container.querySelector("[data-replay]")
  let stopDemo = null

  function stopCurrentDemo() {
    if (typeof stopDemo === "function") {
      try {
        stopDemo()
      } catch (error) {
        console.error("demo cleanup failed:", error)
      }
    }
    stopDemo = null
  }

  function restartDemo() {
    stopCurrentDemo()
    errorBox.hidden = true
    errorBox.textContent = ""
    stage.innerHTML = lesson.stageHtml

    try {
      const cleanup = lesson.demo({ root: stage, params: { ...params } })
      stopDemo = typeof cleanup === "function" ? cleanup : null
    } catch (error) {
      console.error(error)
      errorBox.hidden = false
      errorBox.textContent = `示例代码运行出错：${error instanceof Error ? error.message : String(error)}`
    }
  }

  // Generic parameter controls re-mount the demo with the new values.
  for (const input of container.querySelectorAll("[data-control]")) {
    const key = input.dataset.control
    const control = controls.find((item) => item.key === key)
    if (!control) continue

    const output = container.querySelector(`[data-output="${key}"]`)
    if (output) output.textContent = formatControlValue(control, input.value)

    input.addEventListener("input", () => {
      params[key] = control.type === "select" ? input.value : Number(input.value)
      if (output) output.textContent = formatControlValue(control, input.value)
      restartDemo()
    })
  }

  replayButton.addEventListener("click", restartDemo)

  // Copy source button
  const copyButton = container.querySelector("[data-copy]")
  let copyTimer = 0
  const handleCopy = async () => {
    copyButton.textContent = "复制中…"
    try {
      await navigator.clipboard.writeText(lesson.source)
      copyButton.textContent = "已复制 ✓"
      copyButton.classList.add("is-copied")
    } catch (error) {
      console.error(error)
      copyButton.textContent = "复制失败"
    }
    window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      copyButton.textContent = "复制代码"
      copyButton.classList.remove("is-copied")
    }, 1800)
  }
  copyButton.addEventListener("click", handleCopy)

  // Completion toggle
  const completeButton = container.querySelector("[data-complete]")
  const statusText = container.querySelector("[data-status]")

  function syncProgressUi() {
    const done = isCompleted(lesson.id)
    const { mode } = getProgress()
    completeButton.classList.toggle("is-done", done)
    completeButton.setAttribute("aria-pressed", String(done))
    completeButton.textContent = done ? "✓ 已完成 · 点击取消" : "标记为已完成"
    statusText.textContent = modeLabel(mode)
    statusText.dataset.mode = mode
  }

  const handleComplete = async () => {
    completeButton.disabled = true
    try {
      await toggleCompleted(lesson.id)
    } catch (error) {
      console.error(error)
    } finally {
      completeButton.disabled = false
      syncProgressUi()
    }
  }
  completeButton.addEventListener("click", handleComplete)

  const unsubscribe = subscribe(syncProgressUi)
  syncProgressUi()
  restartDemo()

  return () => {
    stopCurrentDemo()
    unsubscribe()
    window.clearTimeout(copyTimer)
  }
}
