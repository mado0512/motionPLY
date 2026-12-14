import { animate, drag, hover, press } from "motion"

export default function mount({ root }) {
  const hoverTile = root.querySelector(".l8-hover")
  const pressTile = root.querySelector(".l8-press")
  const dragCard = root.querySelector(".l8-drag")
  const status = root.querySelector(".l8-status")

  const running = new Set()
  const spring = { type: "spring", stiffness: 320, damping: 20 }

  const play = (element, keyframes) => {
    const animation = animate(element, keyframes, spring)
    running.add(animation)
    return animation
  }

  // hover：指针进入时抬起，返回的函数在离开时调用
  const stopHover = hover(hoverTile, (element) => {
    play(element, { y: -6, scale: 1.06 })
    return () => play(element, { y: 0, scale: 1 })
  })

  // press：按下时缩小，松开时恢复
  const stopPress = press(pressTile, (element) => {
    play(element, { scale: 0.92 })
    return () => play(element, { scale: 1 })
  })

  // drag：在约束范围内拖动，松手后用弹簧回到原点
  const stopDrag = drag(dragCard, {
    constraints: { left: -60, right: 60, top: -28, bottom: 28 },
    elastic: 0.25,
    snapToOrigin: true,
    onStart: () => {
      status.textContent = "拖动中…"
    },
    onEnd: () => {
      status.textContent = "松手：弹簧回弹到原位"
    },
  })

  return () => {
    stopHover()
    stopPress()
    stopDrag()
    running.forEach((animation) => animation.stop())
    running.clear()
  }
}
