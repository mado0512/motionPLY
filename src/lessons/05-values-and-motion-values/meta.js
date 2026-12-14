import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "values-and-motion-values",
  order: 5,
  group: "basics",
  groupLabel: "基础",
  short: "任意值与 MotionValue",
  title: "驱动任意值：数字、颜色与 MotionValue",
  subtitle: "Motion 不只动画 DOM 元素。数字、颜色、对象都可以被 animate() 驱动。",
  concepts: ["animate(0, 1)", "onUpdate", "motionValue()", "transform()", "颜色插值"],

  controls: [],

  body: `
    <p>
      <code>animate()</code> 的第一个参数不一定非要是元素。它可以是一个数字、一个颜色字符串，
      甚至一个普通对象；这时结果不再直接写进样式，而是交给你在 <code>onUpdate</code> 里处理：
    </p>
<pre><code>animate(0, 100, {
  duration: 1.5,
  ease: "easeOut",
  onUpdate: (latest) => {
    counter.textContent = Math.round(latest)
  },
})

// 对象也可以：值会直接写回对象属性
const settings = { x: 0, opacity: 1 }
animate(settings, { x: 100, opacity: 0.5 })</code></pre>
    <p>
      <strong>MotionValue</strong> 是 Motion 里用来存这些中间值的可观察对象：<code>.get()</code> 读取，
      <code>.set()</code> 写入，<code>.on("change", callback)</code> 订阅变化（返回值用来取消订阅）。
      它非常适合把“同一份进度”分给多个地方用：
    </p>
<pre><code>import { motionValue, transform } from "motion"

const progress = motionValue(0)
const unsubscribe = progress.on("change", (value) => {
  count.textContent = Math.round(value * 100)
  // 把 [0, 1] 映射成任意范围
  ring.style.strokeDashoffset = transform(value, [0, 1], [302, 0])
})

// 动画可以直接驱动 MotionValue
const animation = animate(progress, 1, { duration: 2 })</code></pre>
    <p>
      演示里用 <code>animate(0, 1, ...)</code> 加 <code>onUpdate</code> 把进度写进 MotionValue；
      圆环的 <code>strokeDashoffset</code> 是用 <code>transform()</code> 映射出来的，
      而颜色那一块则是 <code>animate(swatch, { backgroundColor: [...] })</code> 直接插值的。
    </p>
    <div class="callout">
      <p><strong>小提示：</strong>需要同时混合两个颜色或数字时，可以看 <code>mix(from, to, progress)</code>。它和 <code>transform()</code> 都是线性映射，区别是 <code>mix()</code> 直接以进度取值，而 <code>transform()</code> 先定义区间再映射。</p>
    </div>
  `,

  stageHtml: `
    <div class="l5-stage">
      <div class="l5-ring-wrap" aria-hidden="true">
        <svg class="l5-ring" viewBox="0 0 120 120">
          <circle class="l5-ring-track" cx="60" cy="60" r="48" />
          <circle class="l5-progress" cx="60" cy="60" r="48" />
        </svg>
        <span class="l5-count">0</span>
      </div>
      <div class="l5-side">
        <div class="l5-swatch" aria-hidden="true"></div>
        <p class="l5-note">animate(0, 1) 的每一帧<br />都交给 <code>motionValue</code></p>
        <p class="demo-caption">圆环、数字、颜色：三个不同的东西，同一个进度驱动。</p>
      </div>
    </div>
  `,

  challenge: {
    kicker: "让颜色也跟进度走",
    prompt: `
      <p>让圆环的描边颜色也随进度变化：在 <code>progress.on("change")</code> 里用 <code>mix()</code> 混合两种颜色，写回 <code>ring.style.stroke</code>。再把计数器改成保留一位小数的百分比。</p>
    `,
    hint: `
      <p><code>mix("#c8f169", "#7a5cff", value)</code> 会按进度返回混合后的颜色字符串；<code>value</code> 就是回调收到的 0 到 1。</p>
      <p>保留小数：<code>(value * 100).toFixed(1)</code>。记得 <code>import { animate, mix, motionValue, transform } from "motion"</code>。</p>
    `,
  },

  docs: [
    { title: "motion-value", url: "https://motion.dev/docs/motion-value" },
    { title: "transform-value", url: "https://motion.dev/docs/transform-value" },
    { title: "mix", url: "https://motion.dev/docs/mix" },
  ],

  demo,
  source,
}

export default meta
