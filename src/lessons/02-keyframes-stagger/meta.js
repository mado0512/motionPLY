import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "keyframes-stagger",
  order: 2,
  group: "basics",
  groupLabel: "基础",
  short: "关键帧与 stagger",
  title: "关键帧、stagger 与序列时间线",
  subtitle: "多个关键帧描述一条路径，stagger 错开多个元素，数组把多个动画排成一条时间线。",
  concepts: ["keyframes", "stagger()", "animate([...])", "at"],

  controls: [
    {
      key: "duration",
      label: "duration",
      type: "range",
      min: 0.3,
      max: 1.6,
      step: 0.1,
      value: 0.8,
      unit: "s",
    },
    {
      key: "gap",
      label: "stagger gap",
      type: "range",
      min: 0.02,
      max: 0.3,
      step: 0.02,
      value: 0.1,
      unit: "s",
    },
  ],

  body: `
    <p>
      到目前为止，一个属性只有一个目标值。把目标值写成数组，就得到<strong>关键帧</strong>：
      Motion 会按顺序经过每一个值。默认情况下时间被均匀分配，也可以用 <code>times</code> 手动指定每个关键帧的位置。
    </p>
<pre><code>animate(box, {
  x: [0, 100, 0],
  rotate: [0, 180, 90],
}, {
  duration: 1.2,
  ease: ["easeOut", "easeInOut"], // 每两帧之间各用一条曲线
  times: [0, 0.6, 1],
})</code></pre>
    <p>
      当一次动画很多个元素时，<strong>stagger</strong> 会把同一个延迟按顺序分给每个元素。
      它其实就是给 <code>delay</code> 用的一个动态值：
    </p>
<pre><code>import { animate, stagger } from "motion"

animate(".dot", { y: [0, -24, 0] }, { delay: stagger(0.1) })</code></pre>
    <p>
      要编排不同元素的不同动作，可以把多个动画放进数组，交给同一个 <code>animate()</code>。
      这就是一条<strong>时间线</strong>，默认一段接一段地播放；<code>at</code> 可以改开始时间：
      <code>"&lt;"</code> 和上一段同时开始，<code>"+0.3"</code> 在上一段结束后 0.3s 开始，
      <code>"-0.25"</code> 在上一段结束前 0.25s 开始。
    </p>
<pre><code>const timeline = animate([
  [bar, { scaleX: [0, 1] }, { duration: 1 }],
  [label, { opacity: [0, 1] }, { at: "-0.25" }],
])

timeline.pause() // 它和普通动画一样可以播放、暂停、拖动</code></pre>
    <div class="callout">
      <p><strong>动手看看：</strong>拖动 <code>stagger gap</code>，圆点之间的“波浪”会被拉开或收紧；<code>at</code> 只是改文字开始出现的时间，不会改进度条那一段的长度。</p>
    </div>
  `,

  stageHtml: `
    <div class="l2-stage">
      <div class="l2-dots" aria-hidden="true">
        <span class="l2-dot"></span>
        <span class="l2-dot"></span>
        <span class="l2-dot"></span>
        <span class="l2-dot"></span>
        <span class="l2-dot"></span>
      </div>
      <div class="l2-progress" aria-hidden="true"><span class="l2-bar"></span></div>
      <p class="l2-label">motion is ready</p>
      <p class="demo-caption">
        上面是 <code>stagger</code> 的无限波动，下面是 <code>animate([...])</code> 时间线（播放一次，点“重新播放”再看）。
      </p>
    </div>
  `,

  challenge: {
    kicker: "做一个小型加载指示器",
    prompt: `
      <p>把 5 个圆点改成一排“波浪”并加上一个循环的进度条，然后让一行文字在进度条结束前 0.25s 开始淡入。接着把 <code>at</code> 依次改成 <code>"&lt;"</code>、<code>"+0.3"</code>，比较三种写法开始时间的不同。</p>
    `,
    hint: `
      <p><code>at: "&lt;"</code> 和上一段同时开始；<code>at: "+0.3"</code> 在上一段结束之后 0.3s；<code>at: "-0.25"</code> 在上一段结束之前 0.25s。</p>
      <p>想让进度条也循环，可以把它拆成单独的 <code>animate(bar, { scaleX: [0, 1] }, { repeat: Infinity, repeatType: "reverse" })</code>，或者把整个序列包成更长的数组。</p>
    `,
  },

  docs: [
    { title: "animate()", url: "https://motion.dev/docs/animate" },
    { title: "stagger()", url: "https://motion.dev/docs/stagger" },
    { title: "Timeline sequences", url: "https://motion.dev/docs/timeline-sequences" },
  ],

  demo,
  source,
}

export default meta
