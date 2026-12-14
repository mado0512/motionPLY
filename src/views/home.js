import { getProgress } from "../store.js"
import { escapeHtml, pad2 } from "../utils.js"

function lessonCard(lesson, done) {
  return `
    <li>
      <a class="lesson-card${done ? " is-done" : ""}" href="#/lesson/${lesson.id}">
        <span class="lesson-card-top">
          <span class="lesson-card-num">${pad2(lesson.order)}</span>
          <span class="lesson-card-state">${done ? "已完成 ✓" : "去学习 →"}</span>
        </span>
        <h3>${escapeHtml(lesson.short)}</h3>
        <p class="lesson-card-sub">${escapeHtml(lesson.subtitle)}</p>
        <ul class="chips chips-small">
          ${lesson.concepts
            .slice(0, 3)
            .map((concept) => `<li><code>${escapeHtml(concept)}</code></li>`)
            .join("")}
        </ul>
      </a>
    </li>`
}

export function renderHome(container, { lessons }) {
  const { completed, count, total } = getProgress()
  const done = new Set(completed)
  const nextLesson = lessons.find((lesson) => !done.has(lesson.id)) ?? lessons[0]
  const allDone = count >= total
  const primaryLabel =
    count === 0
      ? "从第 01 课开始"
      : allDone
        ? "全部学完，回去复习"
        : `继续第 ${pad2(nextLesson.order)} 课`

  container.innerHTML = `
    <div class="home">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Motion 15 · 原生 JavaScript · Vite</p>
          <h1>把动画，<br /><em>一帧一帧</em>搞明白。</h1>
          <p class="hero-lede">
            10 节动手小课：从 <code>animate()</code> 到弹簧、滚动、手势和 SVG。
            每一节都能调参数、改源码、马上看到结果。
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/lesson/${nextLesson.id}">
              ${escapeHtml(primaryLabel)}
              <span class="btn-arrow" aria-hidden="true">→</span>
            </a>
            <button class="btn btn-secondary" type="button" data-scroll-lessons>看看课程表</button>
          </div>
          <dl class="hero-facts">
            <div><dt>${total}</dt><dd>节互动课</dd></div>
            <div><dt>0</dt><dd>个额外框架</dd></div>
            <div><dt>${count}/${total}</dt><dd>已完成</dd></div>
          </dl>
        </div>

        <div class="hero-art" aria-hidden="true">
          <div class="hero-art-grid"></div>
          <span class="hero-art-coord">x: 0 → 180</span>
          <div class="hero-art-track">
            <span class="hero-art-ghost ghost-1"></span>
            <span class="hero-art-ghost ghost-2"></span>
            <span class="hero-art-ball"></span>
          </div>
          <div class="hero-art-tag"><code>animate(box, { x: 180 })</code></div>
          <span class="hero-art-spark spark-a"></span>
          <span class="hero-art-spark spark-b"></span>
        </div>
      </section>

      <section class="curriculum" id="curriculum">
        <header class="section-head">
          <div>
            <p class="eyebrow">Curriculum</p>
            <h2>课程地图</h2>
          </div>
          <p class="section-desc">按顺序来最顺；想先看哪节，也可以直接跳进去。</p>
        </header>
        <ol class="lesson-grid">
          ${lessons.map((lesson) => lessonCard(lesson, done.has(lesson.id))).join("")}
        </ol>
      </section>

      <section class="how">
        <header class="section-head">
          <div>
            <p class="eyebrow">How to learn</p>
            <h2>怎么用这个游乐场</h2>
          </div>
        </header>
        <ol class="how-grid">
          <li>
            <span class="how-num">01</span>
            <h3>读一读，调一调</h3>
            <p>先看讲解，再拖一拖舞台下面的参数。留意同一个属性，在弹簧和缓动下有什么不同的手感。</p>
          </li>
          <li>
            <span class="how-num">02</span>
            <h3>改 demo.js，保存</h3>
            <p>源码面板就是舞台正在跑的代码。改一个数字、加一个属性，保存后 Vite 会立刻刷新它。</p>
          </li>
          <li>
            <span class="how-num">03</span>
            <h3>做挑战，推上 GitHub</h3>
            <p>每课末尾有一个小挑战。勾选完成会写入 <code>progress.json</code>，再运行 <code>npm run save -- "消息"</code> 就存到了 GitHub。</p>
          </li>
        </ol>
      </section>

      <footer class="home-foot">
        <p>用 <a href="https://motion.dev/docs/quick-start" target="_blank" rel="noopener noreferrer">Motion 15.0.2</a> 和原生 JavaScript 搭成。</p>
        <a href="https://github.com/mado0512/motionPLY" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a>
      </footer>
    </div>
  `

  const scrollButton = container.querySelector("[data-scroll-lessons]")
  const handleScrollClick = () => {
    const target = container.querySelector("#curriculum")
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
  }
  scrollButton?.addEventListener("click", handleScrollClick)

  return () => {
    scrollButton?.removeEventListener("click", handleScrollClick)
  }
}
