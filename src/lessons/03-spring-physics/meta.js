import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "spring-physics",
  order: 3,
  group: "basics",
  groupLabel: "基础",
  short: "弹簧",
  title: "弹簧：给运动一点物理感",
  subtitle: "不是按时间跑完，而是让质量和力决定它怎样冲出去、怎样停下来。",
  concepts: ["type: \"spring\"", "stiffness", "damping", "mass"],

  controls: [
    {
      key: "stiffness",
      label: "stiffness",
      type: "range",
      min: 60,
      max: 600,
      step: 10,
      value: 220,
    },
    {
      key: "damping",
      label: "damping",
      type: "range",
      min: 2,
      max: 40,
      step: 1,
      value: 14,
    },
    {
      key: "mass",
      label: "mass",
      type: "range",
      min: 0.4,
      max: 4,
      step: 0.1,
      value: 1,
    },
  ],

  body: `
    <p>
      前两课的 tween 是“在 <code>duration</code> 秒内从 A 走到 B”。弹簧则是另一套模型：
      给它一个目标位置，引擎根据物理参数一帧帧算它当前应该在哪。它可能冲过头、来回摆动，也可能稳稳停住。
    </p>
<pre><code>animate(dot, { x: 140 }, {
  type: "spring",
  stiffness: 220, // 越硬：越急着回到目标
  damping: 14,    // 越大：越快消耗振荡的能量
  mass: 1,        // 越大：惯性越大，启动和停下都更慢
})</code></pre>
    <p>三个物理参数是互相影响的，最好靠手感去记：</p>
    <ul>
      <li><strong>stiffness</strong> 越大，运动越快、越“紧”。</li>
      <li><strong>damping</strong> 越小，回弹越明显；小于某个值会一直来回振荡。</li>
      <li><strong>mass</strong> 越大，越笨重、反应越慢。</li>
    </ul>
    <p>
      如果不想算物理参数，也可以用时长型的弹簧：指定 <code>duration</code> + <code>bounce</code>，
      或者用 <code>visualDuration</code> + <code>bounce</code>。<code>bounce</code> 从 <code>0</code>（不弹）
      到 <code>1</code>（很弹）。和真实物理弹簧相比，它更容易和界面里其他按时间进行的过渡对齐：
    </p>
<pre><code>animate(dot, { x: 140 }, {
  type: "spring",
  duration: 0.6,
  bounce: 0.3,
})</code></pre>
    <div class="callout">
      <p><strong>动手看看：</strong>固定另外两个参数，只拖 <code>damping</code>：从 40 慢慢拖到 4，看小球从“稳稳停住”变成“来回振荡”。再把 <code>mass</code> 拉大，感受一下惯性。</p>
    </div>
  `,

  stageHtml: `
    <div class="l3-stage">
      <div class="l3-track">
        <span class="l3-target" aria-hidden="true"></span>
        <div class="l3-dot" aria-hidden="true"></div>
      </div>
      <div class="l3-scale" aria-hidden="true">
        <span>x: 0</span>
        <span>目标：x = 140</span>
      </div>
      <p class="demo-caption">
        改任何一个滑块，小球都会按新的物理参数重新出发；它会自动来回往返。
      </p>
    </div>
  `,

  challenge: {
    kicker: "调两版手感",
    prompt: `
      <p>先调出一版“完全不回弹”的弹簧，再调出一版“明显来回弹几下”的弹簧，并记下它们各自的 <code>stiffness</code>、<code>damping</code>、<code>mass</code>。最后用 <code>duration + bounce</code> 重写同一颗小球，比较两种写法的差别。</p>
    `,
    hint: `
      <p>想减少回弹：增大 <code>damping</code>，或者减小 <code>stiffness</code>。想增加回弹：反过来做，同时让 <code>mass</code> 接近 1。</p>
      <p>时长型弹簧：<code>{ type: "spring", duration: 0.6, bounce: 0.35 }</code>。它一定会在 <code>duration</code> 结束，便于和别的动画对齐，但不会像物理弹簧那样自动继承中断前的速度。</p>
    `,
  },

  docs: [
    { title: "spring", url: "https://motion.dev/docs/spring" },
    { title: "animate()", url: "https://motion.dev/docs/animate" },
  ],

  demo,
  source,
}

export default meta
