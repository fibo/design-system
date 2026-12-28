import { execFileSync } from 'node:child_process'
import { chmod, copyFile } from 'node:fs/promises'
import { join } from 'node:path'

// Ask Git for the hooks folder.
const hooksDir = execFileSync(
  'git',
  ['rev-parse', '--git-path', 'hooks'],
  { encoding: 'utf-8' }
).trim()

// Install Git pre-commit hook.
const preCommitHook = join(hooksDir, 'pre-commit')
await copyFile('script/pre-commit.sh', preCommitHook)
await chmod(preCommitHook, 0o755)
