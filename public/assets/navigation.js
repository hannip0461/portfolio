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

  const shortcuts = document.querySelector('.shortcuts')
  function updateShortcuts() {
    shortcuts.hidden = scrollY < 96
  }
  window.addEventListener('pageshow', updateShortcuts)
  window.addEventListener('scroll', updateShortcuts)
  updateShortcuts()

  // 예전 프로젝트 주소로 들어온 경우에도 해당 상세 페이지를 연다.
  const id = new URLSearchParams(location.search).get('project')
  const title = id && document.getElementById('work-' + id)?.querySelector('h3 a')
  if (title) location.replace(title.href)
})()
