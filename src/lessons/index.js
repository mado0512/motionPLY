import { lessonIds } from "../lesson-ids.js"
import animateBasics from "./01-animate-basics/meta.js"
import keyframesStagger from "./02-keyframes-stagger/meta.js"
import springPhysics from "./03-spring-physics/meta.js"
import playbackControls from "./04-playback-controls/meta.js"
import valuesAndMotionValues from "./05-values-and-motion-values/meta.js"
import scrollLinked from "./06-scroll-linked/meta.js"
import inViewLesson from "./07-in-view/meta.js"
import gestures from "./08-gestures/meta.js"
import svgPath from "./09-svg-path/meta.js"
import capstone from "./10-capstone/meta.js"

const modules = [
  animateBasics,
  keyframesStagger,
  springPhysics,
  playbackControls,
  valuesAndMotionValues,
  scrollLinked,
  inViewLesson,
  gestures,
  svgPath,
  capstone,
]

const lessons = [...modules].sort((a, b) => a.order - b.order)

if (
  lessons.length !== lessonIds.length ||
  lessons.some((lesson, index) => lesson.id !== lessonIds[index])
) {
  throw new Error(
    "Lesson registry out of sync: check src/lesson-ids.js and src/lessons/index.js"
  )
}

export default lessons
