// One self-contained page for one IB:  npm run build:ib -- <slug>
// Reads ibs/<slug>/ (ib.json + the IB's photo/logo) and writes builds/<slug>/:
//   index.html, assets/ (one JS + one CSS), fonts/, brand/, favicon.ico, plus the IB's files.
// All URLs are relative and there are no extra routes, so the folder can be served from a
// subdomain root or any subdirectory as is.
import { execSync } from 'node:child_process'
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'

const slug = process.argv[2]
const src = `ibs/${slug}`
if (!slug || !existsSync(`${src}/ib.json`)) {
  console.error(`usage: npm run build:ib -- <slug>   (needs ${src || 'ibs/<slug>'}/ib.json)`)
  process.exit(1)
}
JSON.parse(readFileSync(`${src}/ib.json`, 'utf8')) // fail early on broken JSON

const out = `builds/${slug}`
const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } })
run('npx tsc -b')
run(`npx vite build --base ./ --outDir ${out} --emptyOutDir`, { VITE_SINGLE: '1' })

// Drop the sample IB's root files that came from public/ (ib.json, its photo), keep shared ones.
for (const f of readdirSync(out)) {
  const p = join(out, f)
  if (statSync(p).isFile() && !['index.html', 'favicon.ico'].includes(f)) rmSync(p)
}
cpSync(src, out, { recursive: true, filter: (p) => !p.endsWith('.md') })

console.log(`\n${out}/ ready: ${readdirSync(out).join(', ')}`)
