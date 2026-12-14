import { animate, stagger } from "motion"

export default function mount({ root, params }) {
  const shapes = root.querySelectorAll(".l9-shape")

  const draw = animate(
    shapes,
    { pathLength: [0, 1] },
    {
      duration: params.duration,
      ease: "easeInOut",
      delay: stagger(0.25),
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 0.9,
    }
  )

  return () => draw.stop()
}
