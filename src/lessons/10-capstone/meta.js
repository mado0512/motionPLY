import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "capstone",
  order: 10,
  group: "final",
  groupLabel: "综合",
  short: "结业挑战",
  title: "结业挑战：组合一个迷你 Hero",
  subtitle: "不再学新 API。把 stagger、弹簧、滚动、视口和 SVG 线条放进同一个 demo.js 里。",
  concepts: ["stagger", "hover()", "scroll()", "inView()", "pathLength"],

  controls: [],

  body: `
    <p>
      这是别人给你留的半成品：一个能运行的小 Hero —— 标题会依次入场、SVG 标志会被画出来、按钮会响应 hover。
      还有两块功能等着你补全，源码里的 <code>TODO</code> 已经标出了位置。
    </p>
    <p>开始之前，先确认你已经掌握这几件事：</p>
    <ul>
      <li>用 <code>stagger()</code> 让一组元素错开入场（第 2 课）。</li>
      <li>用 <code>type: "spring"</code> 替换 tween，让 hover 更有手感（第 3 课）。</li>
      <li>用 <code>scroll(animation, { container })</code> 把进度条绑到内部滚动容器上（第 6 课）。</li>
      <li>用 <code>inView(element, callback, { root, amount })</code> 让面板在进入视口时淡入（第 7 课）。</li>
      <li>把每个清理函数都放进 <code>cleanups</code> 数组——否则切换课程后，监听和动画还会留在后台（第 4、6、7 课）。</li>
    </ul>
    <div class="callout">
      <p><strong>关于“完成”：</strong>挑战没有自动判分。改完源码、看到效果之后，自己点“标记为已完成”，再运行 <code>npm run save -- "完成 motionPLY 全部课程"</code>，把这份代码和进度一起推到 GitHub。</p>
    </div>
  `,

  stageHtml: `
    <div class="l10-stage">
      <div class="l10-hero">
        <svg class="l10-logo" viewBox="0 0 64 64" aria-hidden="true">
          <circle class="l10-mark l10-mark-ring" cx="32" cy="32" r="24" />
          <path class="l10-mark l10-mark-check" d="M21 33 L29 41 L44 24" />
        </svg>
        <div class="l10-copy">
          <p class="l10-reveal l10-kicker">MOTION PLAYGROUND</p>
          <h3 class="l10-reveal">把想法，动起来。</h3>
          <p class="l10-reveal l10-desc">这一页的所有动效，都来自一个 demo.js。</p>
          <button class="l10-cta demo-btn l10-reveal" type="button">hover 我</button>
        </div>
      </div>
      <div class="l10-progress" aria-hidden="true"><span class="l10-bar"></span></div>
      <div class="l10-scroll" tabindex="0" aria-label="可滚动示例区域，向下滚动查看面板与进度条">
        <div class="l10-content">
          <p class="l10-scroll-hint">继续向下滚动 ↓</p>
          <article class="l10-panel">
            <span>01</span>
            <h4>Stagger 入场</h4>
            <p>标题、说明、按钮依次出现 —— 已经在 demo.js 里了。</p>
          </article>
          <article class="l10-panel">
            <span>02</span>
            <h4>SVG 线条</h4>
            <p>pathLength 从 0 画到 1 —— 也已经在 demo.js 里了。</p>
          </article>
          <article class="l10-panel">
            <span>03</span>
            <h4>inView</h4>
            <p>面板进入视口再淡入 —— 轮到你补上这一段。</p>
          </article>
          <article class="l10-panel">
            <span>04</span>
            <h4>Scroll</h4>
            <p>进度条跟着滚动走 —— 轮到你补上这一段。</p>
          </article>
          <p class="l10-end">END · 都看到了吗？</p>
        </div>
      </div>
    </div>
  `,

  challenge: {
    kicker: "把骨架补完整",
    prompt: `
      <ol>
        <li>把 CTA 的 hover 从 tween 换成弹簧：修改 <code>play()</code> 里的 transition 选项。</li>
        <li>绑定滚动进度条：创建 <code>animate(bar, { scaleX: [0, 1] }, { ease: "linear" })</code>，用 <code>scroll(...)</code> 接到 <code>.l10-scroll</code> 上，并把清理函数放进 <code>cleanups</code>。</li>
        <li>让四个面板在进入视口时淡入：用 <code>inView()</code>，<code>root</code> 是滚动容器，<code>amount</code> 用 <code>0.4</code>，别忘了清理。</li>
        <li>完成之后，勾选完成并运行 <code>npm run save -- "完成 motionPLY 全部课程"</code>。</li>
      </ol>
    `,
    hint: `
      <p>滚动进度条：</p>
<pre><code>const scroller = q(".l10-scroll")
const barAnimation = animate(q(".l10-bar"), { scaleX: [0, 1] }, { ease: "linear" })
cleanups.push(scroll(barAnimation, { container: scroller }))
cleanups.push(() => barAnimation.stop())</code></pre>
      <p>面板淡入：</p>
<pre><code>qa(".l10-panel").forEach((panel) => {
  const stop = inView(panel, (element) => {
    const animation = animate(
      element,
      { opacity: [0, 1], y: [24, 0] },
      { duration: 0.5, ease: "easeOut" }
    )
    cleanups.push(() => animation.stop())
  }, { root: q(".l10-scroll"), amount: 0.4 })
  cleanups.push(stop)
})</code></pre>
      <p>最后记得把文件顶部的注释去掉：<code>import { inView, scroll } from "motion"</code>。</p>
    `,
  },

  docs: [
    { title: "animate()", url: "https://motion.dev/docs/animate" },
    { title: "scroll()", url: "https://motion.dev/docs/scroll" },
    { title: "inView()", url: "https://motion.dev/docs/inview" },
    { title: "hover()", url: "https://motion.dev/docs/hover" },
    { title: "SVG animation", url: "https://motion.dev/docs/svg-animation" },
  ],

  demo,
  source,
}

export default meta
