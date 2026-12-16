/* 사진을 닫으면 처음 열었던 링크와 본문 위치로 돌아간다. */
(() => {
  if (!window.HTMLDialogElement?.prototype.showModal) return
  const links = [...document.querySelectorAll('a.photo')]
  if (!links.length) return
  const view = document.createElement('dialog')
  view.className = 'mj-view'
  view.setAttribute('aria-label', '프로젝트 자료 크게 보기')
  const icon = path => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`
  const arrow = icon('M4 12h16m-7-7 7 7-7 7')
  view.innerHTML = `
    <div class="mj-view-bar">
      <b class="mj-view-label"></b>
      <a class="mj-view-detail" hidden>상세 보기</a>
      <button type="button" data-action="zoom" aria-pressed="false">확대</button>
      <button type="button" data-action="close" aria-label="닫기" autofocus>${icon('M5 5l14 14M5 19 19 5')}</button>
    </div>
    <div class="mj-view-stage" tabindex="0" aria-label="프로젝트 자료">
      <img alt="" draggable="false">
    </div>
    <div class="mj-view-foot">
      <p class="mj-view-caption" aria-live="polite" aria-atomic="true"></p>
      <div class="mj-view-paging">
        <button type="button" data-action="prev" aria-label="이전 자료">${arrow}</button>
        <span class="mj-view-number"><b></b> / <span></span></span>
        <button type="button" data-action="next" aria-label="다음 자료">${arrow}</button>
      </div>
    </div>`
  document.body.append(view)
  const find = name => view.querySelector('.mj-view-' + name)
  const button = key => view.querySelector('[data-action="' + key + '"]')
  const stage = find('stage'), photo = stage.querySelector('img')
  const points = new Map()
  let source, items, index, originY, scale = 1

  function show(n) {
    if (!items[n]) return
    index = n
    const a = items[n]
    const table = a.matches('table')
    reset()
    stage.replaceChildren(table ? a.cloneNode(true) : photo)
    button('zoom').hidden = table
    if (!table) {
      photo.alt = a.querySelector('img')?.alt || a.textContent
      photo.src = a.href
    }
    const caption = table ? a.dataset.slide : a.closest('figure')?.querySelector('figcaption')?.textContent || photo.alt
    find('caption').textContent = caption
    find('caption').scrollTop = 0
    find('number').firstElementChild.textContent = n + 1
    find('number').lastElementChild.textContent = items.length
    find('paging').hidden = items.length < 2
    button('prev').disabled = n === 0
    button('next').disabled = n === items.length - 1
    if (document.activeElement === document.body || document.activeElement.matches(':disabled')) {
      stage.focus({preventScroll:true})
    }
  }
  function move(delta) {
    if (!items[index + delta]) return
    show(index + delta)
    history.replaceState({...history.state, slide:index}, '')
  }
  function open(a, slide) {
    source = a
    originY = scrollY
    const group = a.closest('[data-gallery]')
    items = [...group.querySelectorAll('a.photo, [data-slide]')]
    find('label').textContent = group.dataset.gallery
    const project = group.querySelector(':scope > h3 a')
    const detail = find('detail')
    detail.hidden = !project
    if (project) detail.href = project.href
    else detail.removeAttribute('href')
    view.showModal()
    document.documentElement.classList.add('mj-view-lock')
    show(items[slide] ? slide : items.indexOf(a))
    button('close').focus({preventScroll:true})
  }
  links.forEach((a, i) => {
    a.setAttribute('aria-haspopup', 'dialog')
    a.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
      e.preventDefault()
      open(a)
      history.pushState({photo:i, slide:index}, '')
    })
  })
  function restore() {
    const a = links[history.state?.photo]
    if (a && !view.open) open(a, history.state.slide)
    else if (!a && view.open) {
      view.close()
      points.clear()
      document.documentElement.classList.remove('mj-view-lock')
      photo.removeAttribute('src')
      // 브라우저가 이전 앵커를 복원한 뒤에 사진을 열었던 위치와 초점을 되돌린다.
      requestAnimationFrame(() => {
        if (view.open) return
        scrollTo(0, originY)
        source.focus({preventScroll:true})
      })
    }
  }
  window.addEventListener('popstate', restore)
  button('close').onclick = () => history.back()
  view.oncancel = e => { e.preventDefault(); history.back() }
  view.onclick = e => { if (e.target === view) history.back() }
  button('prev').onclick = () => move(-1)
  button('next').onclick = () => move(1)
  view.onkeydown = e => {
    if (e.altKey || e.metaKey || e.ctrlKey || !e.key.startsWith('Arrow')) return
    if (scale > 1) {
      const step = {Left:[-70,0], Right:[70,0], Up:[0,-70], Down:[0,70]}
      stage.scrollBy(...step[e.key.slice(5)])
      focus = position()
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      move(e.key === 'ArrowRight' ? 1 : -1)
    } else return
    e.preventDefault()
  }

  // 좌표를 사진에 대한 비율로 보관해 확대와 화면 회전 뒤에도 같은 곳을 보여 준다.
  let focus, tap, start, pinch, dragged
  function reset() {
    scale = 1
    focus = tap = null
    view.classList.remove('mj-view-enlarged')
    photo.style.removeProperty('width')
    button('zoom').textContent = '확대'
    button('zoom').setAttribute('aria-pressed','false')
    stage.scrollTo(0, 0)
  }
  function position(point) {
    const rect = photo.getBoundingClientRect()
    const area = stage.getBoundingClientRect()
    const x = point?.clientX ?? area.left + stage.clientWidth / 2
    const y = point?.clientY ?? area.top + stage.clientHeight / 2
    return [(x - rect.left) / rect.width, (y - rect.top) / rect.height]
  }
  function zoom(next, point) {
    if (next <= 1.02) return reset()
    if (!photo.isConnected || !photo.naturalWidth) return
    focus = point ? position(point) : focus || [.5, .5]
    view.classList.add('mj-view-enlarged')
    button('zoom').textContent = '맞춤'
    button('zoom').setAttribute('aria-pressed','true')
    const ratio = photo.naturalWidth / photo.naturalHeight
    const fitted = Math.min(stage.clientWidth, stage.clientHeight * ratio)
    // 중심 좌표 뒤에 너비와 높이 비율도 지정한 사진은 첫 확대 때 해당 영역을 한눈에 보여 준다.
    if (focus.length === 4) {
      const [x, y, width, height] = focus
      focus = [x, y]
      next = Math.min(stage.clientWidth / width, stage.clientHeight * ratio / height) / fitted
    }
    scale = Math.min(6, next)
    photo.style.width = fitted * scale + 'px'
    const area = stage.getBoundingClientRect()
    const x = point ? point.clientX - area.left : stage.clientWidth / 2
    const y = point ? point.clientY - area.top : stage.clientHeight / 2
    stage.scrollTo(focus[0] * photo.offsetWidth - x, focus[1] * photo.offsetHeight - y)
  }
  window.addEventListener('resize', () => {
    if (view.open && scale > 1) zoom(scale)
  })
  button('zoom').onclick = () => {
    if (scale > 1) return reset()
    // 사용자가 직접 짚은 위치가 없으면 자료에 지정한 부분부터 보여 준다.
    const point = items[index].dataset.focus
    if (point && !focus) focus = point.split(' ').map(Number)
    zoom(point ? Math.max(2.5, photo.naturalWidth / stage.clientWidth) : 2.5)
  }
  const distance = ([a,b]) => Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY)
  stage.onpointerdown = e => {
    if (e.button !== 0 || points.size >= 2) return
    stage.setPointerCapture(e.pointerId)
    points.set(e.pointerId, e)
    if (points.size === 1) {
      start = e
      dragged = false
      pinch = null
    } else {
      dragged = true
      pinch = distance(points.values()) / scale
    }
  }
  stage.onpointermove = e => {
    const prev = points.get(e.pointerId)
    if (!prev) return
    points.set(e.pointerId, e)
    if (points.size === 2) {
      const [a,b] = points.values()
      zoom(distance([a,b]) / Math.max(1,pinch), {
        clientX:(a.clientX+b.clientX)/2, clientY:(a.clientY+b.clientY)/2
      })
      return
    }
    if (distance([start,e]) > 7) dragged = true
    if (dragged && scale > 1) {
      stage.scrollBy(prev.clientX - e.clientX, prev.clientY - e.clientY)
      focus = position()
    }
  }
  stage.onlostpointercapture = e => points.delete(e.pointerId)
  stage.onpointerup = e => {
    if (!points.delete(e.pointerId) || points.size) return
    if (dragged) {
      tap = null
      const dx = e.clientX - start.clientX, dy = e.clientY - start.clientY
      if (!pinch && scale === 1 && Math.abs(dx) > Math.max(42, Math.abs(dy)*1.4)) move(dx < 0 ? 1 : -1)
      pinch = null
      return
    }
    if (start.target !== photo) return
    if (e.pointerType === 'mouse' || (tap && e.timeStamp - tap.timeStamp < 320 && distance([tap,e]) < 36)) {
      zoom(scale > 1 ? 1 : 2.5, e)
      tap = null
    } else {
      tap = e
      focus = position(e)
    }
  }
  restore()
})()
