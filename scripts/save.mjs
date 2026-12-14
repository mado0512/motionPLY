#!/usr/bin/env node
/**
 * One-command study snapshot:
 *   npm run save -- "完成第 3 课"
 * stages everything, commits if there is anything new, then pushes to origin.
 * Never runs arbitrary shell strings: every git call is an argv array.
 */
import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"

function run(args, { capture = false } = {}) {
  return spawnSync("git", args, {
    cwd: process.cwd(),
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
    encoding: "utf8",
  })
}

function fail(message, status = 1, error) {
  if (error) console.error(error)
  console.error(`\n✗ ${message}`)
  process.exit(status || 1)
}

if (!existsSync(".git")) {
  fail("这里不是 git 仓库（找不到 .git）。请在 motionPLY 项目根目录运行 npm run save。")
}

const message = process.argv.slice(2).join(" ").trim() || "study: save progress"

let result = run(["add", "-A"])
if (result.error || result.status !== 0) {
  fail("git add 失败，请检查上面的输出。", result.status, result.error?.message)
}

const diff = run(["diff", "--cached", "--quiet"], { capture: true })
if (diff.status === 1) {
  result = run(["commit", "-m", message])
  if (result.error || result.status !== 0) {
    fail("git commit 失败，请检查上面的输出。", result.status, result.error?.message)
  }
  console.log(`✓ 已提交：${message}`)
} else if (diff.status === 0) {
  console.log("· 没有新的改动需要提交，检查是否有还没推送的本地提交…")
} else {
  fail("无法读取 git 暂存区状态。", diff.status, diff.stderr?.trim())
}

const upstream = run(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"], {
  capture: true,
})
if (upstream.status === 0) {
  result = run(["push"])
} else {
  const branchRun = run(["branch", "--show-current"], { capture: true })
  const branch = branchRun.stdout?.trim() || "main"
  result = run(["push", "-u", "origin", branch])
}

if (result.error || result.status !== 0) {
  fail(
    "推送失败：本地提交已经保留。确认网络正常、gh auth status 已登录，然后重试 git push。",
    result.status,
    result.error?.message
  )
}

console.log("✓ 已推送到 GitHub。")
