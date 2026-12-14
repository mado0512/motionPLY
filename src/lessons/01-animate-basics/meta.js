import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "animate-basics",
  order: 1,
  group: "basics",
  groupLabel: "基础",
  short: "animate 基础",
  title: "animate 基础：让元素动起来",
  subtitle: "一个函数、几个目标属性，Motion 就会替你算好中间的每一帧。",
  concepts: ["animate()", "x / rotate / scale", "duration", "ease"],

  controls: [
    {
      key: "duration",
      label: "duration",
      type: "range",
      min: 0.3,
      max: 2.5,
      step: 0.1,
      value: 1,
      unit: "s",
    },
    {
      key: "ease",
      label: "ease",
      type: "select",
      value: "easeOut",
      options: ["easeOut", "easeInOut", "backOut", "linear"],
    },
  ],

  body: `
    <p>
      Motion 最常用的入口是 <code>animate()</code>。把元素、想让它变成什么样子的目标值、
      以及可选的过渡参数交给它，剩下的交给引擎：它会在每一帧算出中间值并写回样式。
    </p>
<pre><code>import { animate } from "motion"

animate(".box", { x: 140, rotate: 90 }, { duration: 1, ease: "easeOut" })</code></pre>
    <p>几个容易忽略、但很重要的点：</p>
    <ul>
      <li><code>animate()</code> 接受 CSS 选择器、单个元素，也接受多个元素（数组 / NodeList）。演示里先 <code>querySelector</code> 拿到元素再传进去。</li>
      <li><code>x</code>、<code>y</code>、<code>rotate</code>、<code>scale</code> 是独立的 transform 属性，可以直接混着写，不用自己拼 <code>translate()</code>。<code>x</code> 的默认单位是 <code>px</code>。</li>
      <li>关键帧可以是数组：<code>x: [0, 140]</code> 就是从 0 到 140；<code>scale: [1, 1.1, 1]</code> 表示先放大、再回到 1。</li>
      <li>不写 <code>type</code> 时默认是 tween（按时间推进），所以 <code>duration</code> 和 <code>ease</code> 决定节奏。下一课之前还会遇到另一种：弹簧。</li>
    </ul>
    <div class="callout">
      <p><strong>动手看看：</strong>把 <code>ease</code> 换成 <code>backOut</code>，它会在到达前先冲过头再退回来；把 <code>duration</code> 拖慢，更容易看清曲线造成的差别。</p>
    </div>
  `,

  stageHtml: `
    <div class="l1-stage">
      <div class="l1-track">
        <span class="l1-mark l1-mark-a" aria-hidden="true"></span>
        <span class="l1-mark l1-mark-b" aria-hidden="true"></span>
        <div class="l1-box" aria-hidden="true"></div>
      </div>
      <p class="demo-caption">
        <code>x: 0 → 140</code> 的同时旋转 90°，并用三个关键帧让它在途中放大再回来。
      </p>
    </div>
  `,

  challenge: {
    kicker: "改造这个方块",
    prompt: `
      <p>让方块反向运动：从右往左移动，并且中途放大到 1.2 倍；再试试用分属性过渡，让 <code>rotate</code> 的持续时间是 <code>x</code> 的两倍。</p>
    `,
    hint: `
      <p>反向最省事的做法是把 <code>x</code> 写成 <code>[140, 0]</code>，<code>rotate</code> 写成 <code>[90, 0]</code>。</p>
      <p>分属性过渡：给第三个参数里的某个属性再传一个小对象，比如 <code>{ duration: 1, rotate: { duration: 2 } }</code>。</p>
    `,
  },

  docs: [
    { title: "Quick start", url: "https://motion.dev/docs/quick-start" },
    { title: "animate()", url: "https://motion.dev/docs/animate" },
  ],

  demo,
  source,
}

export default meta
