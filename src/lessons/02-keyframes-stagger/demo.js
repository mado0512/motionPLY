import { animate, stagger } from "motion"

export default function mount({ root, params }) {
  const dots = root.querySelectorAll(".l2-dot")
  const bar = root.querySelector(".l2-bar")
  const label = root.querySelector(".l2-label")

  // 1) stagger：每个元素的 delay 依次增加
  const wave = animate(
    dots,
    { y: [0, -24, 0], opacity: [0.35, 1, 0.35] },
    {
      duration: params.duration,
      delay: stagger(params.gap),
      repeat: Infinity,
      ease: "easeInOut",
    }
  )

  // 2) 数组形式的 animate() 是一条时间线
  const sequence = animate(
    [
      // within the list is multiple sequence of animation
      [bar, { scaleX: [0, 1] }, { duration: 3, ease: "easeInOut" }],
      [
        label,
        { opacity: [0, 1], y: [10, 0] },
        { at: "-0.5", duration: 0.5, ease: "easeInOut" },
      ],
    ],
    { repeat: Infinity, repeatDelay: 0.6 }, // we can give specification to individual animation, but also do a sequence of animation
  )
  return () => {
    wave.stop()
    sequence.stop()
  }
}
