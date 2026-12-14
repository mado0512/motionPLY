import { animate, hover, stagger } from "motion"

// TODO：完成挑战时，你会需要下面这两个
// import { inView, scroll } from "motion"

export default function mount({ root }) {
  const cleanups = []
  const q = (selector) => root.querySelector(selector)
  const qa = (selector) => root.querySelectorAll(selector)

  // 1. 入场：标题、说明、按钮依次出现
  const intro = animate(
    qa(".l10-reveal"),
    { opacity: [0, 1], y: [18, 0] },
    { duration: 0.55, ease: "easeOut", delay: stagger(0.08) }
  )
  cleanups.push(() => intro.stop())

  // 2. 标志：一笔一笔画出来
  const draw = animate(
    qa(".l10-mark"),
    { pathLength: [0, 1] },
    { duration: 1.1, ease: "easeInOut", delay: stagger(0.2) }
  )
  cleanups.push(() => draw.stop())

  // 3. CTA 的 hover：现在还是普通 tween，挑战里把它换成弹簧
  const hoverAnimations = new Set()
  const play = (element, keyframes) => {
    const animation = animate(element, keyframes, { duration: 0.18, ease: "easeOut" })
    hoverAnimations.add(animation)
    return animation
  }
  const stopHover = hover(q(".l10-cta"), (element) => {
    play(element, { y: -4, scale: 1.06 })
    return () => play(element, { y: 0, scale: 1 })
  })
  cleanups.push(stopHover, () => hoverAnimations.forEach((animation) => animation.stop()))

  // 4. TODO：让进度条跟着滚动走
  // 提示：scroll(animate(bar, { scaleX: [0, 1] }, { ease: "linear" }), { container: scroller })

  // 5. TODO：让面板进入视口时再淡入
  // 提示：inView(panel, (element) => { ... }, { root: scroller, amount: 0.4 })

  return () => cleanups.forEach((cleanup) => cleanup())
}
