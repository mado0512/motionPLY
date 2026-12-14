# motionPLY

用 **原生 JavaScript + Vite** 动手学习 [Motion](https://motion.dev/docs/quick-start) 的交互式游乐场。

10 节小课，每节都有：中文概念讲解 → 一个真的在跑的动画舞台 → 可以拖的参数 → 舞台背后的 `demo.js` 源码 → 一个小挑战。改 `demo.js` 保存，页面会立刻热更新；勾选完成会写进仓库里的 `progress.json`，再跑一条命令就推到 GitHub。

- 依赖版本：`motion@15.0.2`、`vite@8`
- 不需要 React，没有路由库、CSS 框架或别的动画依赖
- 在线仓库：<https://github.com/mado0512/motionPLY>

## 快速开始

要求 Node.js 20+（开发时用的是 Node 26）。

```bash
cd motionPLY
npm install
npm run dev
```

打开终端里显示的地址（默认 <http://localhost:5173>）。

> 如果 `npm install` 报 `~/.npm` 没有写权限（EPERM），改用项目内的缓存目录：
>
> ```bash
> npm install --cache .npm-cache
> ```
>
> `.npm-cache/` 已在 `.gitignore` 里，不会被提交。

其他脚本：

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器（包含写入 `progress.json` 的小 API） |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 预览构建产物（此时进度回退到浏览器 `localStorage`） |
| `npm run save -- "消息"` | 把当前改动和 `progress.json` 一起 commit 并 push 到 GitHub |

## 怎么学

1. **读一读，调一调**：先看讲解，再拖舞台下方的滑块 / 下拉框。每次改动都会用新参数重新挂载演示，方便对比手感。
2. **改 `demo.js`**：右侧源码面板就是舞台正在运行的代码。直接在编辑器里改它、保存，Vite 会热更新页面（通常是一整页刷新，当前课程和进度都不会丢）。
3. **做挑战**：每课末尾有一个小挑战，卡住了再展开提示。没有自动判分，看到效果后自己点“标记为已完成”。
4. **保存到 GitHub**：运行 `npm run save -- "完成第 3 课"`。它会 `git add -A`、用你的消息提交（没有改动时跳过提交）、再 `git push`。

> 小技巧：每节课的“重新播放”按钮会先调用上一轮演示返回的清理函数，再重新挂载。这也是学习清理时机的好机会——你的 `demo.js` 必须返回一个清理函数。

## 课程表

| # | 课程 | 核心 API | 你会搞明白的事 |
| --- | --- | --- | --- |
| 01 | [animate 基础](./src/lessons/01-animate-basics/) | `animate()`、`x/y/rotate/scale`、`duration`、`ease` | 目标值、独立 transform、关键帧数组 |
| 02 | [关键帧与 stagger](./src/lessons/02-keyframes-stagger/) | `stagger()`、`animate([...], { at })`、`times` | 多个元素的节奏、序列时间线 |
| 03 | [弹簧](./src/lessons/03-spring-physics/) | `type: "spring"`、`stiffness/damping/mass`、`bounce` | 物理弹簧 vs 时长型弹簧 |
| 04 | [播放控制](./src/lessons/04-playback-controls/) | `pause/play`、`speed`、`time/progress`、`reverse()`、`stop()` vs `cancel()` | 把动画当成可拖动的时间线 |
| 05 | [任意值与 MotionValue](./src/lessons/05-values-and-motion-values/) | `animate(0, 1)`、`onUpdate`、`motionValue()`、`transform()`、`mix()` | 数字、颜色、对象和 SVG 进度的驱动 |
| 06 | [滚动联动](./src/lessons/06-scroll-linked/) | `scroll()`、`container`、`target`、`offset` | 把滚动进度映射到任意样式 |
| 07 | [inView 视口触发](./src/lessons/07-in-view/) | `inView()`、`amount`、`root`、回调返回值 | 进入视口才播放，以及“只触发一次” |
| 08 | [手势](./src/lessons/08-gestures/) | `hover()`、`press()`、`drag()`、`snapToOrigin` | 进入/按下/离开/松开/拖拽的完整生命周期 |
| 09 | [SVG 线条](./src/lessons/09-svg-path/) | `pathLength`、`pathOffset`、`pathSpacing` | 不算路径长度也能画线和绕圈 |
| 10 | [结业挑战](./src/lessons/10-capstone/) | 综合 | 把 stagger + 弹簧 + scroll + inView + SVG 放进一个 `demo.js` |

结业挑战故意留了两个 `TODO`：绑定滚动进度条、让面板进入视口时淡入。做完它们，再把文件顶部的 `inView`、`scroll` import 打开。

## 目录结构

```
motionPLY/
├── index.html
├── vite.config.js            # 一个只在 dev 环境生效的 /api/progress 中间件
├── progress.json             # 学习进度，被 git 跟踪
├── scripts/save.mjs          # npm run save 的实现
├── public/favicon.svg
└── src/
    ├── main.js               # 入口：先读进度，再启动 app
    ├── app.js                # 侧栏 / 移动端导航 / hash 路由
    ├── store.js              # 进度：progress.json → localStorage → 内存
    ├── lesson-ids.js         # 课程的规范顺序（课程注册表、进度 API 共用）
    ├── utils.js
    ├── styles.css            # 设计 token 与全部全局样式
    ├── views/home.js
    ├── views/lesson.js       # 舞台挂载、参数控件、源码面板、挑战、进度
    └── lessons/
        ├── index.js          # 汇总并校验 10 节课的顺序
        └── 01-animate-basics/
            ├── meta.js       # 标题、讲解、控件、舞台 HTML、挑战、文档
            ├── demo.js       # 真正运行的示例（源码面板展示的就是它）
            └── style.css     # 这一课舞台内部的样式（用 .lN- 前缀避免冲突）
```

## 每一课是怎么工作的

每课由三个文件组成：

- **`meta.js`**：默认导出课程元数据。除了标题和文案，还有：
  - `controls`：舞台下方的通用控件。`type: "range"` 需要 `key/label/min/max/step/value[/unit]`；`type: "select"` 需要 `key/label/value/options`。
  - `stageHtml`：舞台的初始 HTML。每次挂载前，宿主会把它重新写进舞台（所以“重新播放”能回到初始状态）。
  - `body`：讲解 HTML，支持 `<p>`、`<ul>`、`<pre><code>`、`.callout`。
  - `challenge`：`{ kicker, prompt, hint }`，其中 `hint` 放在 `<details>` 里。
  - `demo`：`demo.js` 的默认导出；`source`：用 `?raw` 读到的真实源码。
  - `docs`：官方文档链接。
- **`demo.js`**：真正的 Motion 示例。

  ```js
  import { animate } from "motion"

  export default function mount({ root, params }) {
    const box = root.querySelector(".my-box")
    const animation = animate(box, { x: 100 }, { duration: params.duration })

    // 必须：停止动画、解绑事件、断开观察器
    return () => animation.stop()
  }
  ```

  宿主会传入当前舞台元素 `root`（用 `root.querySelector` 限定作用域）和控件值的副本 `params`。返回的清理函数会在换参数、点“重新播放”、切换课程和热更新前被调用。
- **`style.css`**：舞台专属样式。会被 `meta.js` 以普通 CSS import 的方式加载。请统一用 `.lN-` 前缀；共享的舞台工具类有 `.demo-btn`、`.demo-caption`、`.control-range` 等。

### 新增一课

1. 在 `src/lessons/` 下新建一个目录，例如 `11-my-lesson/`，仿照现有的课写 `meta.js`、`demo.js`、`style.css`。
2. 给课程选一个唯一的 `id` 和 `order`，在 `meta.js` 里 `import "./style.css"`、`import demo from "./demo.js"`、`import source from "./demo.js?raw"`。
3. 把 `id` 按顺序加进 `src/lesson-ids.js`，并在 `src/lessons/index.js` 里 import 它、加入 `modules` 数组。两者不一致时启动会直接抛错，避免课程顺序和进度校验对不上。
4. 需要中文标题和 `short`（导航里用的短标题）字段。`group` 用 `basics` / `advanced` / `final` 之一。

## 保存进度与 GitHub

- 勾选“标记为已完成”时，`src/store.js` 会先 `POST /api/progress`，开发服务器里的中间件把 `progress.json` 原子地写成：

  ```json
  {
    "version": 1,
    "completed": ["animate-basics", "keyframes-stagger"]
  }
  ```

  服务端只接受 `src/lesson-ids.js` 里列出的 id，去重并限制请求体积。这个 API 只在 `npm run dev` 下存在；用 `preview` 或静态部署时，进度会退回到 `localStorage`，侧栏的小字会显示当前保存位置。
- **浏览器里不会自动执行 git 或自动 push**。完成一节或改完代码之后，自己运行：

  ```bash
  npm run save -- "完成第 3 课：调了两个弹簧"
  ```

  `scripts/save.mjs` 的流程是：`git add -A` → 有暂存改动就 `git commit -m "<你的消息>"`（省略消息时默认 `study: save progress`）→ `git push`。首次推送会自动加 `-u origin main`。任何一步失败都会保留本地提交并打印明确提示。
- `node_modules/`、`dist/`、`.npm-cache/` 都在 `.gitignore` 里，不会被推送。
- 想换远端仓库：`git remote set-url origin <新地址>`。

## Motion 15 速查

```js
import {
  animate, stagger, spring, scroll, inView,
  hover, press, drag, motionValue, transform, mix, arc,
} from "motion"
```

| API | 一句话 |
| --- | --- |
| `animate(target, keyframes, options)` | 动画 DOM 元素、数字、对象、MotionValue；返回 Timeline（可暂停、变速、拖动）。 |
| `stagger(seconds)` | 给 `delay` 用一个递增延迟，一次动画多个元素。 |
| `spring(options)` | 作为 generator 传入 `type: spring` 或在 mini 版里使用；一般用 `type: "spring"` 即可。 |
| `scroll(callbackOrAnimation, opts)` | 把进度绑定到滚动；返回 stop。`container` / `target` / `offset` / `axis`。 |
| `inView(elements, callback, opts)` | 进入视口时回调；返回 stop；回调返回函数会在离开时调用并保留观察。 |
| `hover / press / drag` | 手势函数，各自返回清理函数；drag 支持 `constraints`、`elastic`、`snapToOrigin`。 |
| `motionValue(initial)` | 可观察的值：`.get()`、`.set()`、`.on("change", fn)`。 |
| `transform(value, [in], [out])` | 把数字从一个区间映射到另一个区间（也能映射颜色等）。 |
| `mix(from, to, progress)` | 按进度混合数字或颜色。 |
| `arc(opts)` | 放在 transition 的 `path` 选项里让 x/y 走弧线。 |

```js
// 最常用的一小段
import { animate, scroll, inView, stagger, hover } from "motion"

const cleanup = []
const scroller = document.querySelector(".scroller")

const bar = animate(".bar", { scaleX: [0, 1] }, { ease: "linear" })
cleanup.push(scroll(bar, { container: scroller }), () => bar.stop())

cleanup.push(inView(".card", (el) => {
  animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.5, ease: "easeOut" })
}, { root: scroller, amount: 0.5 }))
```

### 容易踩的坑

- **`x/y/rotate/scale` 是独立的 transform**，默认 `x`、`y` 的单位是 `px`；`rotate` 是角度数字（`90` = 90deg）。
- **spring 用 `duration` 时要配 `bounce` 或 `visualDuration`**。只给物理参数（`stiffness/damping/mass`）时不要期待固定时长。
- **`stop()` ≠ `cancel()`**：`stop()` 保留当前样式值且不能再继续；`cancel()` 恢复动画开始前的样式。`pause()` / `play()` 才是可继续的暂停。
- **清理很重要**：每个 `animate()` 都返回一个停止对象；`scroll()`、`inView()`、`hover()`、`press()`、`drag()` 都返回 stop；加在元素上的监听器可以用一个 `AbortController` 统一解绑。无限循环、观察器不清就会在切换课程后继续跑。
- **`stagger()` 是给 `delay` 的**，不是独立参数；`delay: stagger(0.1)`。
- **`scroll` 是连续的，`inView` 是离散的**：前者随滚动位置逐帧变化，后者只在进入（或离开）视口时触发回调。
- **`inView` 回调不返回值 = 只观察一次**；返回一个函数才会在离开时调用它，并在下次进入时再次触发。
- **只对 SVG 有效**：`pathLength` / `pathOffset` / `pathSpacing` 属于混合引擎 `import { animate } from "motion"`，不在 `motion/mini` 里。
- **`demo.js` 的清理函数**是宿主约定的一部分，不返回它，热更新和切课时上一轮动画会继续在后台运行。

## 官方文档

- [Quick start](https://motion.dev/docs/quick-start)
- [animate()](https://motion.dev/docs/animate) · [Timeline sequences](https://motion.dev/docs/timeline-sequences)
- [spring](https://motion.dev/docs/spring) · [stagger()](https://motion.dev/docs/stagger)
- [scroll()](https://motion.dev/docs/scroll) · [inView()](https://motion.dev/docs/inview)
- [hover()](https://motion.dev/docs/hover) · [press()](https://motion.dev/docs/press) · [drag()](https://motion.dev/docs/drag)
- [SVG animation](https://motion.dev/docs/svg-animation)
- [motion-value](https://motion.dev/docs/motion-value) · [transform-value](https://motion.dev/docs/transform-value) · [mix](https://motion.dev/docs/mix)

## 一些技术细节

- 路由用 `location.hash`（`#/`、`#/lesson/<id>`），不需要服务端配置。切换路由时会调用上一屏的清理函数，然后滚到顶部。
- 源码面板显示的是 `demo.js?raw` 读到的同一份文件，不是另抄一份的片段。
- 页面用系统字体，不加载任何外部图片、字体或 CDN 资源；断网也能跑。
- 页面 UI 的装饰动画（Hero 里的方块）在 `prefers-reduced-motion: reduce` 时会停掉；学习用的演示动画仍由你通过滑块或按钮控制。
- 开发和预览环境的进度保存方式不同是预期行为：`dev` 写文件，`preview` 写 `localStorage`。
