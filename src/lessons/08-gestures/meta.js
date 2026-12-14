import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "gestures",
  order: 8,
  group: "advanced",
  groupLabel: "进阶",
  short: "手势",
  title: "手势：hover、press 与 drag",
  subtitle: "把指针事件变成动画触发器。Motion 处理了触摸过滤、键盘可达和清理这些琐事。",
  concepts: ["hover()", "press()", "drag()", "snapToOrigin"],

  controls: [],

  body: `
    <p>
      原生 JavaScript 版的 Motion 同样提供手势函数。它们都是“注册一个手势，返回一个 cleanup 函数”的形式：
    </p>
<pre><code>import { animate, hover, press, drag } from "motion"

// hover：进入时触发；返回的函数会在指针离开时调用
const stopHover = hover(card, (element) => {
  animate(element, { scale: 1.06 }, { type: "spring" })
  return () => animate(element, { scale: 1 }, { type: "spring" })
})

// press：按下时触发；返回的函数会在松开或取消时调用
const stopPress = press(button, (element) => {
  animate(element, { scale: 0.92 })
  return () => animate(element, { scale: 1 })
})

// drag：让元素可拖动
const stopDrag = drag(card, {
  constraints: { left: -60, right: 60, top: -28, bottom: 28 },
  snapToOrigin: true,
  onStart: () => console.log("开始拖"),
  onEnd: () => console.log("松手了"),
})</code></pre>
    <p>三个函数的差别：</p>
    <ul>
      <li><code>hover()</code> 比 <code>pointerenter</code> 多做了一些事：过滤触摸模拟出来的假 hover、和拖拽手势互通、离开后自动清理监听。</li>
      <li><code>press()</code> 过滤了右键和多指触摸，还给不可聚焦的元素加上键盘支持（Enter 按下/松开也能触发）。</li>
      <li><code>drag()</code> 直接改写元素独立的 <code>x</code> / <code>y</code>，可以限定 <code>axis</code>、<code>constraints</code>、<code>elastic</code>，并用 <code>snapToOrigin</code> 在松手后弹回原点。触摸拖动时记得给元素设置 <code>touch-action: none</code>。</li>
    </ul>
    <p>
      每个手势函数都返回自己的清理函数。演示里把 <code>stopHover</code>、<code>stopPress</code>、<code>stopDrag</code>
      一起放进返回的清理函数，顺便也停掉了所有正在进行的弹簧动画。
    </p>
    <div class="callout">
      <p><strong>动手看看：</strong>把鼠标停在左边方块上、按住右边按钮，再拖一拖下面的卡片。卡片松手后会回到原位——如果它没有动，先检查是不是被文字选中了，或者 <code>touch-action</code> 没有设好。</p>
    </div>
  `,

  stageHtml: `
    <div class="l8-stage">
      <div class="l8-row">
        <div class="l8-hover l8-tile">
          <span class="l8-glyph" aria-hidden="true">↕</span>
          <span>hover 我</span>
        </div>
        <button class="l8-press l8-tile" type="button">
          <span class="l8-glyph" aria-hidden="true">◎</span>
          <span>press 我</span>
        </button>
      </div>
      <div class="l8-frame">
        <span class="l8-frame-label">drag · constraints + snapToOrigin</span>
        <div class="l8-drag">
          <span class="l8-glyph" aria-hidden="true">✥</span>
          <span>drag 我</span>
        </div>
      </div>
      <p class="l8-status demo-caption">hover 方块、按住按钮、拖动卡片——松手后它会弹回原位。</p>
    </div>
  `,

  challenge: {
    kicker: "只沿水平方向拖动",
    prompt: `
      <p>把卡片的拖拽改成只能水平拖动（<code>axis: "x"</code>），松手后仍然弹回原点。再把 hover 的弹簧换成普通 tween，比较一下两种手感；最后给 <code>drag()</code> 的 <code>onMove</code> 加一行日志，看它在拖动过程中被调用了多少次。</p>
    `,
    hint: `
      <p><code>drag(card, { axis: "x", constraints: { left: -60, right: 60 }, snapToOrigin: true })</code>。</p>
      <p><code>onMove</code> 会在每次指针移动时调用，参数里带着事件和 <code>info</code>（包含位置和速度）。</p>
    `,
  },

  docs: [
    { title: "hover()", url: "https://motion.dev/docs/hover" },
    { title: "press()", url: "https://motion.dev/docs/press" },
    { title: "drag()", url: "https://motion.dev/docs/drag" },
  ],

  demo,
  source,
}

export default meta
