/* 사진을 닫으면 처음 열었던 링크와 본문 위치로 돌아간다. */
(() => {
  if (!window.HTMLDialogElement?.prototype.showModal) return
  const links = [...document.querySelectorAll('a.photo')]
  if (!links.length) return
  const view = document.createElement('dialog')
  view.className = 'mj-view'
  view.setAttribute('aria-label', '프로젝트 자료 크게 보기')
  view.innerHTML = `
    <div class="mj-view-bar">
      <b class="mj-view-label"></b>
      <button type="button" data-action="zoom" aria-pressed="false">확대</button>
      <button type="button" data-action="close" autofocus>닫기</button>
    </div>
    <div class="mj-view-stage" tabindex="0" aria-label="확대한 사진은 방향키로 이동할 수 있습니다.">
      <img alt="" draggable="false">
    </div>
    <p class="mj-view-hint">위 사진에서 짚은 부분을 아래에 확대합니다</p>
    <div class="mj-view-detail" aria-hidden="true"><img alt="" draggable="false"></div>
    <div class="mj-view-foot">
      <p class="mj-view-caption" aria-live="polite" aria-atomic="true"></p>
      <div class="mj-view-paging">
        <button type="button" data-action="prev" aria-label="이전 자료">이전</button>
        <span class="mj-view-number"></span>
        <button type="button" data-action="next" aria-label="다음 자료">다음</button>
      </div>
    </div>`
  document.body.append(view)
  const find = name => view.querySelector('.mj-view-' + name)
  const button = key => view.querySelector('[data-action="' + key + '"]')
  const stage = find('stage'), photo = stage.querySelector('img')
  const detail = find('detail'), closeup = detail.querySelector('img')
  const points = new Map()
  let source, items, index, originY, scale = 1

  function show(n) {
    if (!items[n]) return
    index = n
    const a = items[n]
    const alt = a.querySelector('img')?.alt || a.textContent
    const caption = a.closest('figure')?.querySelector('figcaption')?.textContent
    photo.alt = alt
    photo.src = a.href
    closeup.src = a.href
    find('caption').textContent = caption || alt
    find('number').textContent = (n + 1) + ' / ' + items.length
    find('paging').hidden = items.length < 2
    button('prev').disabled = n === 0
    button('next').disabled = n === items.length - 1
    if (document.activeElement === document.body || document.activeElement.matches(':disabled')) {
      stage.focus({preventScroll:true})
    }
    reset()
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
    items = [...group.querySelectorAll('a.photo, a[data-slide]')]
    find('label').textContent = group.dataset.gallery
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
      closeup.removeAttribute('src')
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
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      move(e.key === 'ArrowRight' ? 1 : -1)
    } else return
    e.preventDefault()
  }

  // 세로 화면에서는 전체 사진과 함께, 짚은 곳을 크게 보여 준다.
  function focusDetail(point) {
    if (!detail.clientWidth) return
    const [x, y] = point ?? (items[index].closest('#demo-network') ? [.32, .77] : [.5, .5])
    detail.scrollTo(x * closeup.clientWidth - detail.clientWidth / 2,
                    y * closeup.clientHeight - detail.clientHeight / 2)
  }
  function reset() {
    scale = 1
    tap = null
    view.classList.remove('mj-view-enlarged')
    photo.style.removeProperty('width')
    button('zoom').textContent = '확대'
    button('zoom').setAttribute('aria-pressed','false')
    focusDetail()
  }
  closeup.onload = () => focusDetail()
  window.addEventListener('resize', () => { if (view.open) reset() })
  function zoom(next, point) {
    if (next <= 1.02) return reset()
    const rect = photo.getBoundingClientRect()
    if (!rect.width) return
    const area = stage.getBoundingClientRect()
    const x = point?.clientX ?? area.left + area.width / 2
    const y = point?.clientY ?? area.top + area.height / 2
    const width = rect.width / scale
    scale = Math.min(6, next)
    view.classList.add('mj-view-enlarged')
    photo.style.width = width * scale + 'px'
    const enlarged = photo.getBoundingClientRect()
    stage.scrollBy(enlarged.left + (x - rect.left) * enlarged.width / rect.width - x,
                   enlarged.top + (y - rect.top) * enlarged.height / rect.height - y)
    button('zoom').textContent = '맞춤'
    button('zoom').setAttribute('aria-pressed','true')
  }
  button('zoom').onclick = () => zoom(scale > 1 ? 1 : 2.5)
  const distance = ([a,b]) => Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY)
  let start, pinch, dragged, tap
  stage.addEventListener('touchmove', e => e.preventDefault(), {passive:false})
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
    if (dragged && scale > 1) stage.scrollBy(prev.clientX - e.clientX, prev.clientY - e.clientY)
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
    if (start.target !== photo || e.target !== stage) return
    if (e.pointerType === 'mouse' || (tap && e.timeStamp - tap.timeStamp < 320 && distance([tap,e]) < 36)) {
      zoom(scale > 1 ? 1 : 2.5, e)
      tap = null
    } else {
      tap = e
      const rect = photo.getBoundingClientRect()
      focusDetail([(e.clientX - rect.left)/rect.width, (e.clientY - rect.top)/rect.height])
    }
  }
  restore()
})()
