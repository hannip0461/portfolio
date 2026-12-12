(() => {
  const menu = document.querySelector('.menu')
  const summary = menu.querySelector('summary')
  function close() { menu.open = false }
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) close()
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      close()
      summary.focus()
    }
  })
  for (const type of ['pointerdown', 'focusin']) {
    document.addEventListener(type, event => {
      if (!menu.contains(event.target)) close()
    })
  }
  window.addEventListener('resize', () => {
    if (menu.open && !menu.offsetWidth) close()
  })

  // 읽는 동안에는 가리지 않고, 본문 중간에서 위로 되짚을 때만 표시한다.
  const shortcuts = document.querySelector('.shortcuts')
  const footer = document.querySelector('footer')
  let previous = scrollY, hideTimer
  window.addEventListener('scroll', () => {
    if (Math.abs(previous - scrollY) < 16) return
    shortcuts.hidden = scrollY > previous || scrollY < innerHeight * .8 ||
      footer.getBoundingClientRect().top < innerHeight
    previous = scrollY
    clearTimeout(hideTimer)
    if (!shortcuts.hidden) hideTimer = setTimeout(() => {
      if (!shortcuts.matches(':focus-within, :hover')) shortcuts.hidden = true
    }, 2400)
  })
  window.addEventListener('hashchange', () => { shortcuts.hidden = true })

  // 예전 프로젝트 주소로 들어온 경우에도 해당 상세 페이지를 연다.
  const id = new URLSearchParams(location.search).get('project')
  const title = id && document.getElementById('work-' + id)?.querySelector('h3 a')
  if (title) location.replace(title.href)
})()
