import { animate, scroll } from "motion"

export default function mount({ root }) {
  const scroller = root.querySelector(".l6-scroll")
  const bar = root.querySelector(".l6-bar")
  const orb = root.querySelector(".l6-orb")
  const card = root.querySelector(".l6-card")

  // 方式一：把 animate() 交给 scroll()，进度会被滚动“拉着走”
  const barAnimation = animate(bar, { scaleX: [0, 1] }, { ease: "linear" })
  const stopBar = scroll(barAnimation, { container: scroller })

  // 方式二：回调拿到 0 → 1 的滚动进度，自己映射成任意样式
  const stopMap = scroll(
    (progress) => {
      orb.style.transform = `translateX(${progress * 140}px) rotate(${progress * 180}deg)`
      card.style.transform = `translateY(${(0.5 - progress) * 70}px)`
    },
    { container: scroller }
  )

  // 两个 stop 都是清理函数
  return () => {
    stopBar()
    stopMap()
    barAnimation.stop()
  }
}
