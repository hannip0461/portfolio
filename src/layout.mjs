import { readFileSync } from 'node:fs'
import { imageSize } from 'image-size'
import { projects } from './projects.mjs'

export const github = 'https://github.com/hannip0461'
const mail = 'kimmj646676@gmail.com'
const base = 'https://hannip0461.github.io/portfolio/'
export const arrow = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>'
const outside = arrow.replace('<svg ', '<svg class="outside" ')
const enlarge = '<svg class="enlarge" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>'

export const url = p => `project-${p.id}.html`
export const external = (href, label) => `<a href="${href}" rel="noreferrer">${label}${outside}</a>`

function focusAttr(point) {
  return point ? ` data-focus="${point.join(' ')}"` : ''
}

export function photo(file, alt, caption = '', { eager = false, count = 1, preview = file, focus } = {}) {
  const { width, height } = imageSize(readFileSync('public/images/' + preview))
  const total = count > 1 ? '자료 ' + count + '개' : ''
  return `<figure>
    <a class="photo" aria-label="${alt} 크게 보기${total ? ', ' + total : ''}" href="images/${file}"${focusAttr(focus)}><img src="images/${preview}" width="${width}" height="${height}" alt="${alt}"${eager ? '' : ' loading="lazy"'}><span class="expand" aria-hidden="true">${total}${enlarge}</span></a>
    ${caption ? `<figcaption>${caption}</figcaption>` : ''}
  </figure>`
}

// 상세 본문에 넣은 순서대로 홈에서도 같은 사진과 설명을 쓴다.
export function gallery() {
  const slides = []
  return {
    slides,
    photo(file, alt, caption, options) {
      slides.push(`<a data-slide href="images/${file}"${focusAttr(options?.focus)}>${caption || alt}</a>`)
      return photo(file, alt, caption, options)
    }
  }
}

export function cover(p, { slides, result = '', caption }, home = false) {
  const count = 1 + slides.length + Number(Boolean(result))
  const image = photo(p.cover, p.alt, caption, { eager: !home || !!p.result, count, preview: p.preview })
  return home ? image + `<div hidden>${result}${slides.join('')}</div>` : image
}

export function page(body, project) {
  const title = project ? project.name + ' | 김민진 포트폴리오' : '김민진 포트폴리오'
  const description = project ? [project.summary, project.result].filter(Boolean).join(' ')
    .replace(/<[^>]+>/g, '').replaceAll('&', '&amp;').replaceAll('"', '&quot;') :
    '김민진의 C/C++ 규칙 추론 엔진 개발 경험과 교통관제, 스마트 톨링, 게임 운영 서버 등 직접 만든 프로젝트를 소개합니다.'
  const canonical = base + (project ? url(project) : '')
  const nav = `<a href="index.html#projects">대표 프로젝트</a>
    <a href="index.html#experience">경력과 교육</a>
    <a href="index.html#presentations">발표</a>
    <a href="index.html#more">다른 프로젝트</a>
    <a href="index.html#skills">기술</a>
    ${external(github, 'GitHub')}
    <a href="mailto:${mail}">이메일${outside}</a>`
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' file:; script-src 'self' file:; img-src 'self' file:; font-src 'self' file:; base-uri 'none'; form-action 'none'">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${base}images/${project?.cover || 'profile-kim-minjin.png'}">
  <meta property="og:url" content="${canonical}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="images/brand-mj-mark.png">
  <link rel="preload" href="assets/PortfolioSans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/NotoSerifKR-Bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/portfolio.css">
  <link rel="stylesheet" href="assets/figure-view.css">
  <script defer src="assets/navigation.js"></script>
  <script defer src="assets/figure-view.js"></script>
</head>
<body>
<a class="skip" href="#main">본문으로 건너뛰기</a>
<header class="mast" id="header">
  <a class="signature" href="index.html" aria-label="김민진 포트폴리오 홈"><img src="images/brand-mj-mark.png" width="44" height="44" alt="">${project ? '김민진' : ''}</a>
  <nav class="wide-nav" aria-label="전체 메뉴">${nav}</nav>
  <details class="menu"><summary><span>메뉴</span><span>닫기</span></summary><nav aria-label="전체 메뉴">${nav}</nav></details>
</header>
<main id="main" tabindex="-1"><div id="body-start">${body}</div></main>
<footer id="contact">
  <a href="mailto:${mail}">${mail}</a>
  ${external(github, 'GitHub')}
</footer>
<nav class="shortcuts" aria-label="빠른 이동" hidden>
  ${project ? `<a class="current" href="#facts">${project.name}</a><a href="index.html#work-${project.id}">홈으로</a><a href="#contents">목차</a>` : '<a href="#projects">대표 프로젝트</a><a href="#more">다른 프로젝트</a>'}
  <a class="top" href="#header" aria-label="맨 위로 (TOP)">${arrow}<span lang="en">TOP</span></a>
</nav>
</body>
</html>
`
}

export function workLink(p, suffix = '') {
  return `<a href="${url(p)}">${p.name}${suffix}</a>`
}

export function detail(p, content) {
  const { intro, body, more = '' } = content
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return page(`
  <div class="back"><a href="index.html#work-${p.id}">${arrow} 프로젝트 목록</a></div>
  <article class="case ${p.id}" data-gallery="${p.name}">
    <div class="case-heading" id="facts">
      <div>
        <h1>${p.name}</h1>
        <p class="date">${p.role} <span class="period">${p.period}</span></p>
        ${intro}
      </div>
      ${cover(p, content)}
    </div>
    <nav class="contents" id="contents" aria-label="이 페이지에서">
      ${p.links.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
      <a href="#resources">기술과 자료</a>
    </nav>
    ${body}
    <section class="split" id="resources">
      <h2>기술과 자료</h2>
      <div>
        <p>${p.tech}</p>
        ${content.resourceNote ? `<p>${content.resourceNote}</p>` : ''}
        <div class="links">${external(github + '/' + p.repo, p.id === 'neo' ? '프로젝트 문서' : 'GitHub 저장소')}${more}</div>
      </div>
    </section>
  </article>
  <nav class="next" aria-label="프로젝트 이동">
    <a href="index.html#work-${p.id}">${arrow} 프로젝트 목록</a>
    ${workLink(next, arrow)}
  </nav>`, p)
}
