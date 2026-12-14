import { animate, motionValue, transform } from "motion"

export default function mount({ root }) {
  const count = root.querySelector(".l5-count")
  const ring = root.querySelector(".l5-progress")
  const swatch = root.querySelector(".l5-swatch")
  const circumference = 2 * Math.PI * 48

  ring.style.strokeDasharray = String(circumference)
  ring.style.strokeDashoffset = String(circumference)

  // 一个 MotionValue 存住 0 → 1 的进度
  const progress = motionValue(0)
  const unsubscribe = progress.on("change", (value) => {
    // transform 把 [0, 1] 映射成圆环的 dashoffset
    ring.style.strokeDashoffset = String(transform(value, [0, 1], [circumference, 0]))
    count.textContent = String(Math.round(value * 100))
  })

  // animate 一个数字：每一帧都会调用 onUpdate
  const counter = animate(0, 1, {
    duration: 2,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "reverse",
    repeatDelay: 0.5,
    onUpdate: (latest) => progress.set(latest),
  })

  // 颜色、字符串、对象也能直接动画
  const color = animate(
    swatch,
    { backgroundColor: ["#c8f169", "#7a5cff", "#ff7a52", "#c8f169"] },
    { duration: 2, ease: "easeInOut", repeat: Infinity }
  )

  return () => {
    counter.stop()
    color.stop()
    unsubscribe()
  }
}
