import { defineConfig } from "vite"
import { readFile, rename, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { lessonIds } from "./src/lesson-ids.js"

const PROGRESS_FILE = "progress.json"
const MAX_BODY_LENGTH = 4000

/**
 * A tiny dev-only API that lets the browser persist lesson progress into
 * progress.json, so the progress can be committed and pushed with git.
 * Preview / production builds fall back to localStorage in the client.
 */
function progressApi() {
  return {
    name: "motionply-progress-api",
    apply: "serve",
    configureServer(server) {
      const file = join(server.config.root, PROGRESS_FILE)
      const allowedIds = new Set(lessonIds)

      const sanitize = (value) => {
        if (!Array.isArray(value)) return []
        const result = []
        for (const id of value) {
          if (typeof id === "string" && allowedIds.has(id) && !result.includes(id)) {
            result.push(id)
          }
        }
        return result
      }

      const readProgress = async () => {
        try {
          const parsed = JSON.parse(await readFile(file, "utf8"))
          return { version: 1, completed: sanitize(parsed.completed) }
        } catch {
          return { version: 1, completed: [] }
        }
      }

      const writeProgress = async (completed) => {
        const payload = { version: 1, completed: sanitize(completed) }
        const tmp = `${file}.${process.pid}.tmp`
        await writeFile(tmp, `${JSON.stringify(payload, null, 2)}\n`, "utf8")
        await rename(tmp, file)
      }

      const sendJson = (res, status, data) => {
        res.statusCode = status
        res.setHeader("Content-Type", "application/json; charset=utf-8")
        res.setHeader("Cache-Control", "no-store")
        res.end(JSON.stringify(data))
      }

      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url ?? "").split("?")[0]
        if (pathname !== "/api/progress") return next()

        try {
          if (req.method === "GET") {
            sendJson(res, 200, await readProgress())
            return
          }

          if (req.method === "POST") {
            let body = ""
            for await (const chunk of req) {
              body += chunk
              if (body.length > MAX_BODY_LENGTH) {
                sendJson(res, 413, { error: "payload too large" })
                return
              }
            }

            let parsed
            try {
              parsed = JSON.parse(body || "{}")
            } catch {
              sendJson(res, 400, { error: "invalid JSON" })
              return
            }

            if (!Array.isArray(parsed.completed)) {
              sendJson(res, 400, { error: "completed must be an array" })
              return
            }

            await writeProgress(parsed.completed)
            sendJson(res, 200, await readProgress())
            return
          }

          res.statusCode = 405
          res.setHeader("Allow", "GET, POST")
          res.end()
        } catch (error) {
          sendJson(res, 500, { error: error instanceof Error ? error.message : "server error" })
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [progressApi()],
})
