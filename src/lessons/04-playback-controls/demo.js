import { animate } from "motion"

export default function mount({ root }) {
  const card = root.querySelector(".l4-card")
  const toggle = root.querySelector("[data-toggle]")
  const reverse = root.querySelector("[data-reverse]")
  const restart = root.querySelector("[data-restart]")
  const scrub = root.querySelector("[data-scrub]")
  const readout = root.querySelector("[data-readout]")
  const state = root.querySelector("[data-state]")

  // animate() 返回的是一条时间线：可以暂停、变速、拖到任意时间点
  const timeline = animate(
    card,
    { x: [0, 130], rotate: [0, 90], scale: [0.85, 1] },
    { duration: 2.4, ease: "easeInOut" }
  )

  let paused = false
  let raf = 0

  const render = () => {
    const progress = timeline.progress
    const done = progress >= 0.999 && timeline.speed > 0
    scrub.value = String(Math.round(progress * 100))
    readout.textContent = `${timeline.time.toFixed(2)}s / ${timeline.duration.toFixed(2)}s`
    toggle.textContent = paused ? "▶ 播放" : "⏸ 暂停"
    reverse.textContent = timeline.speed < 0 ? "正放" : "倒放"
    state.textContent = paused
      ? "已暂停"
      : done
        ? "已播完 · 点播放重播"
        : timeline.speed < 0
          ? "倒放中"
          : "播放中"
    raf = requestAnimationFrame(render)
  }

  const onToggle = () => {
    if (paused) timeline.play()
    else timeline.pause()
    paused = !paused
  }

  const onReverse = () => {
    // 如果在起点，先跳到终点再倒放，才有得放
    if (timeline.speed >= 0 && timeline.progress <= 0.001) timeline.progress = 1
    timeline.reverse()
    paused = false
  }

  const onRestart = () => {
    timeline.time = 0
    timeline.speed = 1
    timeline.play()
    paused = false
  }

  const onScrub = () => {
    timeline.pause()
    paused = true
    timeline.progress = Number(scrub.value) / 100
  }

  // 用 AbortController 统一解绑这一课挂上的所有监听
  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  toggle.addEventListener("click", onToggle, options)
  reverse.addEventListener("click", onReverse, options)
  restart.addEventListener("click", onRestart, options)
  scrub.addEventListener("input", onScrub, options)

  render()

  return () => {
    cancelAnimationFrame(raf)
    listeners.abort()
    timeline.stop()
  }
}
