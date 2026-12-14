import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "in-view",
  order: 7,
  group: "advanced",
  groupLabel: "进阶",
  short: "inView 视口触发",
  title: "inView：元素进入视口时再出现",
  subtitle: "和滚动联动不同，inView() 是一个“触发开关”：进入视口那一刻，才发生某件事。",
  concepts: ["inView()", "amount", "root", "回调的返回值"],

  controls: [
    {
      key: "amount",
      label: "amount",
      type: "range",
      min: 0.1,
      max: 1,
      step: 0.1,
      value: 0.5,
    },
  ],

  body: `
    <p>
      <code>inView()</code> 在元素进入视口时调用回调。它底层用的是 IntersectionObserver，但 API 更顺手：
      自动清理监听，也可以直接传入选择器或多个元素。
    </p>
<pre><code>import { animate, inView } from "motion"

const stop = inView(
  ".card",
  (element, entry) => {
    animate(element, { opacity: [0, 1], y: [34, 0] })
  },
  { root: scroller, amount: 0.5 }
)

// 不再需要时停止观察
stop()</code></pre>
    <p>几个关键选项：</p>
    <ul>
      <li><code>amount</code>：元素露出多少才算进入。<code>0</code> 是刚露一点就算，<code>1</code> 要完整可见，数字表示比例，也可以写 <code>"some"</code> / <code>"all"</code>。</li>
      <li><code>root</code>：用哪个元素作为视口；不传时是浏览器视口。演示里是那个内部可滚动的容器。</li>
      <li><code>margin</code>：扩大或收缩判断区域的边距，类似 CSS 的 margin（例如把触发点提前）。</li>
    </ul>
    <p>
      回调的返回值很有意思：<strong>如果返回一个函数，它会在元素离开视口时被调用，观察器会保留，下次进入还能再次触发。</strong>
      所以想“每次进入都播”和“只播一次”的写法不一样：
    </p>
<pre><code>inView(card, (element) => {
  animate(element, { opacity: [0, 1] })
  return () => element.style.opacity = "0"   // 离开时重置，下次还能再播
}, { root: scroller })

inView(card, (element) => {                   // 不返回函数 → 只观察一次
  animate(element, { opacity: [0, 1] })
}, { root: scroller })</code></pre>
    <p>
      演示里卡片离开视口时会被重置为透明，所以再滚回来它又会出现。顺便注意“进入次数”的计数：
      因为回调返回了函数，每张卡片每次进入都会让数字 +1。
    </p>
    <div class="callout">
      <p><strong>动手看看：</strong>把 <code>amount</code> 拖到 1 再滚到某张卡片只露出半个，它不会触发；拖回 0.2 再试一次。对比一下触发时机。</p>
    </div>
  `,

  stageHtml: `
    <div class="l7-stage">
      <div class="l7-head">
        <span>在下方区域里滚动</span>
        <span class="l7-counter">进入次数 <strong class="l7-count" data-count>0</strong></span>
      </div>
      <div class="l7-scroll" tabindex="0" aria-label="可滚动示例区域，向下滚动让卡片进入视口">
        <div class="l7-content">
          <p class="l7-start">↓ 向下滚动，看看卡片什么时候出现</p>
          <div class="l7-list">
            <article class="l7-item">
              <span class="l7-num">01</span>
              <div><h4>进入视口</h4><p>amount 决定露出多少才算“进入”。</p></div>
            </article>
            <article class="l7-item">
              <span class="l7-num">02</span>
              <div><h4>播放动画</h4><p>进入时才 animate()，所以一开始可以藏起来。</p></div>
            </article>
            <article class="l7-item">
              <span class="l7-num">03</span>
              <div><h4>离开时重置</h4><p>返回的函数在离开视口时被调用。</p></div>
            </article>
            <article class="l7-item">
              <span class="l7-num">04</span>
              <div><h4>再次进入</h4><p>因为回调有返回值，观察器会继续观察。</p></div>
            </article>
            <article class="l7-item">
              <span class="l7-num">05</span>
              <div><h4>停在这里</h4><p>想只触发一次？让回调什么都不返回。</p></div>
            </article>
          </div>
        </div>
      </div>
    </div>
  `,

  challenge: {
    kicker: "改成只触发一次",
    prompt: `
      <p>把演示改成“只触发一次”：卡片第一次进入视口后播放动画，离开时不再重置，也不再重复观察。想一想需要删掉回调里的什么，又为什么删掉以后它就不会再触发第二次。</p>
    `,
    hint: `
      <p>删掉回调里的 <code>return () =&gt; { ... }</code>。Motion 看到没有返回值，就会在第一次进入之后 <code>unobserve</code> 这个元素，之后它进出视口都不再触发回调。</p>
      <p>如果已经不需要再观察所有元素，也可以调用 <code>stop()</code> 停止 <code>inView()</code> 返回的清理函数。</p>
    `,
  },

  docs: [
    { title: "inView()", url: "https://motion.dev/docs/inview" },
    { title: "animate()", url: "https://motion.dev/docs/animate" },
  ],

  demo,
  source,
}

export default meta
