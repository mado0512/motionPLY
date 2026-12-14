import { animate } from "motion"

export default function mount({ root, params }) {
  const box = root.querySelector(".l1-box")

  // x、rotate、scale 是独立的 transform 属性
  const animation = animate(
    box,
    {
      x: [140, 0],
      rotate: [0, 90],
      scale: [1, 1.2, 1],
    },
    {
      duration: params.duration,
      rotate: {duration: 2},
      ease: params.ease,
    }
  )

  // 离开这一课时，宿主会调用这个清理函数
  return () => animation.stop()
}
