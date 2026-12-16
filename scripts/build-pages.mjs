import { writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { home, projectPages } from '../src/home.mjs'
import { detail, url } from '../src/layout.mjs'

const pages = new Map([['index.html', home]])
for (const [project, content] of projectPages) {
  const name = url(project)
  if (pages.has(name)) throw Error(`프로젝트 주소 중복: ${project.id}`)
  pages.set(name, detail(project, content))
}

// src와 href에 없는 공유용 사진, 본문에 새 글자가 추가될 때 쓸 원본 글꼴, 라이선스도 복사한다.
const assets = new Set([
  'images/profile-kim-minjin.png', 'assets/PretendardVariable.woff2',
  'assets/Pretendard-LICENSE.txt', 'assets/NotoSerifKR-OFL.txt', 'assets/CC-BY-3.0.txt'
])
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
