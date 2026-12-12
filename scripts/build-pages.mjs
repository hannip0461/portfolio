import { writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { home } from '../src/home.mjs'
import { projects } from '../src/projects.mjs'
import { detail, url } from '../src/layout.mjs'

const pages = new Map([['index.html', home]])
for (const p of projects) {
  if (pages.has(url(p))) throw Error(`프로젝트 주소 중복: ${p.id}`)
  pages.set(url(p), detail(p, await import(`../src/projects/${p.id}.mjs`)))
}

// HTML에서 직접 참조하지 않는 글꼴과 라이선스만 따로 지정한다.
const assets = new Set(['assets/PretendardVariable.woff2', 'assets/Pretendard-LICENSE.txt', 'assets/CC-BY-3.0.txt'])
for (const [name, html] of pages) {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1])
  if (ids.length !== new Set(ids).size) throw Error(`${name}: 중복된 id`)
  for (const [, link] of html.matchAll(/ (?:src|href)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(link)) continue
    if (/^(images|assets)\/[\w.-]+$/.test(link)) {
      assets.add(link)
      continue
    }
    const [file, anchor] = link.split('#')
    const target = pages.get(file || name)
    if (!target || (anchor && !target.includes(` id="${anchor}"`))) {
      throw Error(`${name}: 연결할 수 없는 주소 ${link}`)
    }
  }
}

for (const path of assets) {
  const dest = join('dist', path)
  mkdirSync(dirname(dest), { recursive: true })
  copyFileSync(join('public', path), dest)
}
for (const [name, html] of pages) writeFileSync(join('dist', name), html)
writeFileSync('dist/.nojekyll', '')
console.log(`페이지 ${pages.size}개, 자료 ${assets.size}개 생성 완료`)
