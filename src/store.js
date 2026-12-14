/**
 * Progress store with three levels of persistence:
 *   1. "file"   — the dev-only /api/progress endpoint writes progress.json
 *   2. "local"  — localStorage (preview / static builds)
 *   3. "memory" — only for the current page when storage is unavailable
 */

const STORAGE_KEY = "motionply:progress:v1"
const API_URL = "/api/progress"

let validIds = new Set()
let completed = new Set()
let mode = "memory"
const listeners = new Set()
let persistChain = Promise.resolve()

function emit() {
  for (const listener of listeners) {
    try {
      listener()
    } catch (error) {
      console.error(error)
    }
  }
}

function sanitize(ids) {
  if (!Array.isArray(ids)) return []
  const result = []
  for (const id of ids) {
    if (typeof id === "string" && validIds.has(id) && !result.includes(id)) {
      result.push(id)
    }
  }
  return result
}

function localAvailable() {
  try {
    localStorage.setItem("motionply:probe", "1")
    localStorage.removeItem("motionply:probe")
    return true
  } catch {
    return false
  }
}

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return sanitize(parsed?.completed)
  } catch {
    return null
  }
}

function writeLocal() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, completed: [...completed] })
    )
    return true
  } catch {
    return false
  }
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getProgress() {
  return {
    completed: [...completed],
    count: completed.size,
    total: validIds.size,
    mode,
  }
}

export function isCompleted(id) {
  return completed.has(id)
}

export function modeLabel(currentMode = mode) {
  if (currentMode === "file") return "已写入 progress.json"
  if (currentMode === "local") return "仅保存在此浏览器"
  return "仅保存在当前页面"
}

export async function initProgress(ids) {
  validIds = new Set(ids)
  completed = new Set()
  mode = "memory"

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    })
    const contentType = response.headers.get("content-type") ?? ""
    if (!response.ok || !contentType.includes("application/json")) {
      throw new Error("progress api unavailable")
    }
    const data = await response.json()
    completed = new Set(sanitize(data?.completed))
    mode = "file"
  } catch {
    const local = readLocal()
    if (local) completed = new Set(local)
    mode = localAvailable() ? "local" : "memory"
  }

  emit()
}

function queuePersist() {
  persistChain = persistChain
    .catch(() => {})
    .then(async () => {
      const snapshot = [...completed]

      if (mode === "file") {
        try {
          const response = await fetch(API_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ completed: snapshot }),
          })
          const contentType = response.headers.get("content-type") ?? ""
          if (!response.ok || !contentType.includes("application/json")) {
            throw new Error("progress api write failed")
          }
          const data = await response.json()

          // Keep optimistic state if another toggle happened while this request was in flight.
          const unchanged =
            snapshot.length === completed.size &&
            snapshot.every((id) => completed.has(id))
          if (unchanged) {
            const serverIds = sanitize(data?.completed)
            const sameAsServer =
              serverIds.length === completed.size &&
              serverIds.every((id) => completed.has(id))
            if (!sameAsServer) {
              completed = new Set(serverIds)
              emit()
            }
          }
          return
        } catch {
          mode = "local"
        }
      }

      if (localAvailable() && writeLocal()) {
        if (mode !== "local") mode = "local"
      } else {
        if (mode !== "memory") mode = "memory"
      }
      emit()
    })

  return persistChain
}

export function setCompleted(id, nextValue) {
  if (!validIds.has(id)) return Promise.resolve(getProgress())
  const next = Boolean(nextValue)
  if (completed.has(id) === next) return persistChain.then(getProgress)

  const updated = new Set(completed)
  if (next) updated.add(id)
  else updated.delete(id)
  completed = updated
  emit()

  return queuePersist().then(getProgress)
}

export function toggleCompleted(id) {
  return setCompleted(id, !completed.has(id))
}
