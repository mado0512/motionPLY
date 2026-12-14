import "./style.css"
import demo from "./demo.js"
import source from "./demo.js?raw"

const meta = {
  id: "playback-controls",
  order: 4,
  group: "basics",
  groupLabel: "基础",
  short: "播放控制",
  title: "播放控制：把时间线握在手里",
  subtitle: "animate() 返回的不只是一次性动画，而是一条能暂停、变速、拖动的时间线。",
  concepts: ["timeline", "pause() / play()", "time / progress", "stop() vs cancel()"],

  controls: [],

  body: `
    <p>
      <code>animate()</code> 创建一个动画后会立刻播放，同时返回一条 <strong>Timeline</strong>（时间线）。
      它提供了一整套播放控制，不需要你再去操作 <code>requestAnimationFrame</code>：
    </p>
<pre><code>const timeline = animate(card, { x: 130 }, { duration: 2.4 })

timeline.pause()
timeline.play()
timeline.speed = 0.5      // 半速；负值就是倒放
timeline.time = 1         // 跳到第 1 秒
timeline.progress = 0.5   // 或者用 0 到 1 的进度
timeline.reverse()        // 反转方向并开始播放

await timeline            // 等它播完</code></pre>
    <p>下面这些方法容易混淆，但差别很实用：</p>
    <ul>
      <li><code>pause()</code> 停在当前位置，<code>play()</code> 从当前位置继续；播完之后再 <code>play()</code> 会从头开始。</li>
      <li><code>stop()</code> 停下并把当前值留在元素的 <code>style</code> 上；<code>cancel()</code> 会撤销动画，把元素恢复到初始样式。</li>
      <li><code>complete()</code> 立刻跳到结束状态。</li>
      <li><code>await timeline</code> 或 <code>timeline.then(...)</code> 可以在播完时继续做下一件事。</li>
    </ul>
    <p>
      演示里的那个“拖动时间轴”滑块，做的事情只有一件：暂停，然后设置 <code>timeline.progress</code>。
      这就是 <em>scrubbing</em>（拖动预览）——有了它，调试一段复杂动画会轻松很多。
    </p>
    <div class="callout">
      <p><strong>动手看看：</strong>先点“倒放”让它从终点倒着播；再暂停后拖动时间轴，观察同一个 <code>progress</code> 对应的是哪一帧。</p>
    </div>
  `,

  stageHtml: `
    <div class="l4-stage">
      <div class="l4-track">
        <span class="l4-target" aria-hidden="true"></span>
        <div class="l4-card" aria-hidden="true"></div>
      </div>
      <div class="l4-controls">
        <button class="demo-btn" type="button" data-toggle>⏸ 暂停</button>
        <button class="demo-btn" type="button" data-reverse>倒放</button>
        <button class="demo-btn" type="button" data-restart>从头再来</button>
        <span class="l4-state" data-state>播放中</span>
      </div>
      <label class="l4-scrub-row">
        <span class="l4-scrub-head">
          <span>拖动时间轴</span>
          <output class="l4-readout" data-readout>0.00s / 2.40s</output>
        </span>
        <input class="control-range" data-scrub type="range" min="0" max="100" step="1" value="0" />
      </label>
    </div>
  `,

  challenge: {
    kicker: "扩展控制条",
    prompt: `
      <p>给控制条加一个“0.5× 慢放”按钮；再加一行文字，显示当前 <code>speed</code>。然后试着在动画播到一半时点暂停，调用 <code>timeline.cancel()</code> 再 <code>play()</code>，看看它停在哪里，和 <code>stop()</code> 有什么不同。</p>
    `,
    hint: `
      <p>慢放就是 <code>timeline.speed = 0.5</code>；读取同一个属性就能显示当前速度。</p>
      <p><code>stop()</code> 会保留当前位置的样式，并且动画不能再继续；<code>cancel()</code> 会让元素回到未播放动画前的样式，此时再调用 <code>play()</code> 就是从起点重新开始。</p>
    `,
  },

  docs: [
    { title: "animate() · Controls", url: "https://motion.dev/docs/animate" },
    { title: "Timeline sequences", url: "https://motion.dev/docs/timeline-sequences" },
  ],

  demo,
  source,
}

export default meta
