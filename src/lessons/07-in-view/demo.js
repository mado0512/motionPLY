import { animate, inView } from "motion"

export default function mount({ root, params }) {
  const scroller = root.querySelector(".l7-scroll")
  const items = root.querySelectorAll(".l7-item")
  const counter = root.querySelector(".l7-count")
  const animations = new Map()
  let entries = 0

  const stop = inView(
    items,
    (element) => {
      entries += 1
      counter.textContent = String(entries)
      animations.get(element)?.stop()

      const animation = animate(
        element,
        { opacity: [0, 1], y: [34, 0], scale: [0.96, 1] },
        { duration: 0.55, ease: "easeOut" }
      )
      animations.set(element, animation)

      // 返回的函数会在元素离开视口时调用。
      // 有返回值，观察器会保留，下次进入还能再触发
      return () => {
        // 停止这次动画，并清掉它留在元素上的内联样式，
        // 让元素回到 CSS 里的初始状态（透明、无位移）
        animation.cancel()
        element.style.removeProperty("opacity")
        element.style.removeProperty("transform")
      }
    },
    { root: scroller, amount: params.amount }
  )

  return () => {
    stop()
    animations.forEach((animation) => animation.stop())
    animations.clear()
  }
}
