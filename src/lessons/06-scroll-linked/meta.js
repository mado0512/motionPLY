import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "scroll-linked",
  order: 6,
  group: "advanced",
  groupLabel: "进阶",
  short: "滚动联动",
  title: "滚动联动：把滚动条当成时间轴",
  subtitle: "滚动到哪，动画就走到哪。进度和滚动位置是绑定的，而不是“滚到某处就播一下”。",
  concepts: ["scroll()", "container", "target", "offset"],

  controls: [],

  body: `
    <p>
      <code>scroll()</code> 把滚动进度（<code>0</code> 到 <code>1</code>）和一个动画或回调绑在一起。
      它有两种用法，演示里都出现了：
    </p>
<pre><code>import { animate, scroll } from "motion"

// 用法一：直接绑定一个动画
const animation = animate(bar, { scaleX: [0, 1] }, { ease: "linear" })
const stop = scroll(animation, { container: scroller })

// 用法二：回调拿到进度，自己决定怎么用
const stop = scroll((progress) => {
  orb.style.transform = \`translateX(\${progress * 140}px)\`
}, { container: scroller })</code></pre>
    <p>几个关键选项：</p>
    <ul>
      <li><code>container</code>：要跟踪哪个滚动容器；不传时默认是 <code>window</code>。演示里用的是一个内部可滚动的 <code>&lt;div&gt;</code>，所以不会劫持整页滚动。</li>
      <li><code>target</code>：不传时进度对应整个容器的滚动长度；传入某个元素后，会跟踪这个元素在容器里的位置变化。</li>
      <li><code>offset</code>：目标与容器的“相遇点”，默认 <code>["start start", "end end"]</code>。比如 <code>["start end", "end start"]</code> 表示从目标顶部碰到容器底部开始，到目标底部离开容器顶部结束。</li>
      <li><code>scroll()</code> 返回一个 <code>stop</code> 函数；清理时记得调用它，再停掉被绑定的动画。此外还可以传 <code>axis: "x"</code> 来跟踪横向滚动。</li>
    </ul>
    <p>
      <strong>它和下一课的 inView 有什么区别？</strong> <code>scroll()</code> 是连续的、逐帧跟随的；
      <code>inView()</code> 则是离散的：元素进入视口时触发一次回调。
    </p>
    <div class="callout">
      <p><strong>动手看看：</strong>在框里慢慢滚动，盯着顶部的进度条、圆球和卡片。它们不是“播完就结束”，而是你滚到哪儿，它们就停在哪儿；往上滚它们也会原路返回。</p>
    </div>
  `,

  stageHtml: `
    <div class="l6-stage">
      <div class="l6-top">
        <span>scroll progress</span>
        <div class="l6-barwrap" aria-hidden="true"><span class="l6-bar"></span></div>
      </div>
      <div class="l6-scroll" tabindex="0" aria-label="可滚动示例区域，向下滚动查看滚动联动">
        <div class="l6-content">
          <div class="l6-sticky">
            <div class="l6-orb" aria-hidden="true"></div>
            <div class="l6-card">progress: 0 → 1</div>
          </div>
          <p class="l6-hint">继续往下滚 ↓</p>
          <div class="l6-gap" aria-hidden="true"></div>
          <p class="l6-end">END · 到底了</p>
        </div>
      </div>
    </div>
  `,

  challenge: {
    kicker: "做一层视差",
    prompt: `
      <p>加第二个会在滚动时移动的元素，给它一套不同的位移范围，做出一层视差。然后试着给 <code>scroll()</code> 传入 <code>target</code> 和 <code>offset</code>，让动画只在某个子元素“进入容器 → 离开容器”的过程中发生，而不是贯穿整段滚动。</p>
    `,
    hint: `
      <p>再调一次 <code>scroll((progress) => { ... }, { container: scroller })</code> 就能拿到另一份进度。</p>
      <p>跟踪某个元素时：<code>scroll(animation, { container: scroller, target: someElement, offset: ["start end", "end start"] })</code>。把 <code>offset</code> 改成自己想要的相遇点，进度就会重新映射到 0 → 1。</p>
    `,
  },

  docs: [
    { title: "scroll()", url: "https://motion.dev/docs/scroll" },
    { title: "animate()", url: "https://motion.dev/docs/animate" },
  ],

  demo,
  source,
}

export default meta
