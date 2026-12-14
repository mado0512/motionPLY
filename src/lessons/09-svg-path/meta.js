import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "svg-path",
  order: 9,
  group: "advanced",
  groupLabel: "进阶",
  short: "SVG 线条",
  title: "SVG 线条动画：把路径画出来",
  subtitle: "不用量 SVG 路径有多长，也不用手写 stroke-dasharray。Motion 给了三个 0 到 1 的属性。",
  concepts: ["pathLength", "pathOffset", "pathSpacing", "SVG"],

  controls: [
    {
      key: "duration",
      label: "duration",
      type: "range",
      min: 0.6,
      max: 3,
      step: 0.1,
      value: 1.6,
      unit: "s",
    },
  ],

  body: `
    <p>
      通过 <code>animate()</code> 的混合引擎，可以直接对 SVG 元素使用三个特殊属性。
      它们都是 <code>0</code> 到 <code>1</code> 的进度值，作用相当于自动帮你算好
      <code>stroke-dasharray</code> / <code>stroke-dashoffset</code>：
    </p>
<pre><code>import { animate } from "motion"

// 从无到有画出来
animate("path", { pathLength: [0, 1] }, { duration: 1.5, ease: "easeInOut" })

// 一段线条沿着路径循环移动
animate("circle", { pathOffset: [0, 1] }, {
  duration: 2,
  ease: "linear",
  repeat: Infinity,
})</code></pre>
    <ul>
      <li><strong>pathLength</strong>：路径被绘制的比例。<code>0</code> 完全看不到，<code>1</code> 完整显示。最适合做“描线入场”。</li>
      <li><strong>pathOffset</strong>：线段的起点在路径上的位置。配合 <code>ease: "linear"</code> 和无限循环，就能让一段线沿着路径跑。</li>
      <li><strong>pathSpacing</strong>：线段之间的间隔比例。默认值会随循环自动计算；如果你想要一段固定长度的“彗星”，就显式设置它（例如 <code>0.85</code> 表示只有 15% 的长度可见）。</li>
    </ul>
    <p>
      这三个属性适用于 <code>circle</code>、<code>ellipse</code>、<code>line</code>、<code>path</code>、
      <code>polygon</code>、<code>polyline</code> 和 <code>rect</code>。演示里用 <code>stagger</code>
      让圆环、勾选和波浪依次出发，再整体反向循环，像在“画出来 → 擦掉 → 再画出来”。
    </p>
    <div class="callout">
      <p><strong>小提示：</strong>这些特殊属性只在 <code>import { animate } from "motion"</code> 的混合版里可用；<code>motion/mini</code> 的 WAAPI 版不支持。</p>
    </div>
  `,

  stageHtml: `
    <div class="l9-stage">
      <svg class="l9-svg" viewBox="0 0 260 172" role="img" aria-label="圆环、勾选和波浪线依次被画出来的 SVG 动画">
        <line class="l9-guide" x1="12" y1="150" x2="248" y2="150" />
        <circle class="l9-shape l9-ring" cx="130" cy="72" r="50" />
        <path class="l9-shape l9-check" d="M104 74 L121 91 L155 54" />
        <path class="l9-shape l9-wave" d="M12 150 C 34 126, 56 172, 78 150 S 122 126, 144 150 S 188 172, 210 150 S 236 132, 248 150" />
      </svg>
      <p class="demo-caption l9-caption">
        <code>pathLength: [0, 1]</code> 让每一段线条从无到有；<code>stagger</code> 让三个形状错开出发。
      </p>
    </div>
  `,

  challenge: {
    kicker: "做一颗绕圈的彗星",
    prompt: `
      <p>用 <code>pathOffset</code> 让一小段亮色线条沿着圆环不停地跑（<code>repeat: Infinity</code>、<code>ease: "linear"</code>），再用 <code>pathSpacing</code> 控制这一小段有多长。然后给“勾选”加一个延迟，让它在圆环画到一半时才开始。</p>
    `,
    hint: `
      <p>参考写法：<code>animate(ring, { pathOffset: [0, 1] }, { duration: 2, ease: "linear", repeat: Infinity })</code>，并在 options 里加上 <code>pathSpacing: 0.85</code>。想先看到彗星，可以把原来同时动画 <code>pathLength</code> 的代码注释掉。</p>
      <p>延迟可以让 <code>delay</code> 变成 <code>stagger(0.25)</code>，或者在某个元素的 transition 上单独写 <code>delay: 0.8</code>。</p>
    `,
  },

  docs: [
    { title: "SVG animation", url: "https://motion.dev/docs/svg-animation" },
    { title: "animate()", url: "https://motion.dev/docs/animate" },
  ],

  demo,
  source,
}

export default meta
