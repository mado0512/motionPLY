import { animate } from "motion"

export default function mount({ root, params }) {
  const dot = root.querySelector(".l3-dot")

  // 物理弹簧：没有固定的结束时间，靠参数决定手感
  const flight = animate(
    dot,
    { x: [0, 140], rotate: [0, 180] },
    {
      type: "spring",
      stiffness: params.stiffness,
      damping: params.damping,
      mass: params.mass,
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 0.7,
    }
  )

  return () => flight.stop()
}
