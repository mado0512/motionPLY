import "./styles.css"
import lessons from "./lessons/index.js"
import { initProgress } from "./store.js"
import { startApp } from "./app.js"

initProgress(lessons.map((lesson) => lesson.id))
  .catch((error) => console.error(error))
  .finally(() => {
    startApp({ lessons })
  })
