(() => {
  'use strict';
  const slides = [...document.querySelectorAll('.slide')];
  const $ = (id) => document.getElementById(id);
  const video = $('demoVideo');
  const notes = $('presenterNotes');
  const total = slides.length;
  let current = 0;
  let focusMode = false;
  let toastTimeout;
  let elapsedBeforeStart = 0;
  let runningSince = null;
  let lastPhase = '';

  function fitStage() {
    const host = $('stageHost');
    const style = getComputedStyle(host);
    const width = host.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const height = host.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const scale = Math.max(0.01, Math.min(width / 1600, height / 900));
    $('stageFrame').style.width = `${1600 * scale}px`;
    $('stageFrame').style.height = `${900 * scale}px`;
    $('deck').style.setProperty('--scale', String(scale));
  }

  function toast(message) {
    clearTimeout(toastTimeout);
    $('toast').textContent = message;
    $('toast').hidden = false;
    toastTimeout = setTimeout(() => { $('toast').hidden = true; }, 3500);
  }

  function updateNotes() {
    $('notesContent').replaceChildren(slides[current].querySelector('.slide-notes').content.cloneNode(true));
    const start = slides.slice(0, current).reduce((sum, slide) => sum + Number(slide.dataset.seconds), 0);
    const duration = Number(slides[current].dataset.seconds);
    $('notesTiming').textContent = slides[current].dataset.phase === 'closing'
      ? '마무리 10초 · 현장 시연 2분에 포함 · 전체 6:50~7:00'
      : current === 9 ? '영상 59초 + 전환 1초 · 전체 4:00~5:00' : `${duration}초 · PPT 누적 ${formatTime(start)}~${formatTime(start + duration)}`;
  }

  function showSlide(index, updateHash = true) {
    index = Math.max(0, Math.min(total - 1, index));
    if (index !== 9) video.pause();
    current = index;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.hidden = !active;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-label', `${i + 1} / ${total}`);
    });
    $('previousButton').disabled = current === 0;
    $('nextButton').disabled = current === total - 1;
    $('slideStatus').replaceChildren();
    const number = document.createElement('strong');
    number.textContent = String(current + 1).padStart(2, '0');
    $('slideStatus').append(number, ` / ${total}`);
    $('currentTitle').textContent = slides[current].dataset.title;
    document.title = `길눈 — ${current + 1}. ${slides[current].dataset.title}`;
    document.querySelectorAll('[data-slide-index]').forEach((button) => {
      if (Number(button.dataset.slideIndex) === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    updateNotes();
    if (updateHash) {
      try { history.replaceState(null, '', `#${current + 1}`); }
      catch { location.hash = String(current + 1); }
    }
  }

  function slideFromHash() {
    const match = location.hash.match(/^#(\d+)$/);
    return match ? Math.max(0, Math.min(total - 1, Number(match[1]) - 1)) : 0;
  }

  function toggleNotes(force) {
    const open = typeof force === 'boolean' ? force : notes.hidden;
    notes.hidden = !open;
    $('notesButton').setAttribute('aria-expanded', String(open));
    requestAnimationFrame(fitStage);
  }

  function applyFocusMode(on) {
    focusMode = on;
    document.body.classList.toggle('presentation-mode', on);
    $('exitFocus').hidden = !on;
    requestAnimationFrame(fitStage);
  }

  async function toggleFullscreen() {
    if (focusMode) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      applyFocusMode(false);
      return;
    }
    try {
      if (!document.documentElement.requestFullscreen) throw new Error('unsupported');
      await document.documentElement.requestFullscreen();
      applyFocusMode(true);
    } catch {
      applyFocusMode(true);
      toast('화면 집중 모드입니다. Esc 또는 오른쪽 위 버튼으로 돌아올 수 있습니다.');
    }
  }

  function formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function elapsed() {
    return elapsedBeforeStart + (runningSince === null ? 0 : (performance.now() - runningSince) / 1000);
  }

  function renderTimer() {
    const seconds = elapsed();
    $('elapsedTime').textContent = formatTime(seconds);
    let phase = 'PPT 4분 · 영상 1분 · 현장 2분';
    if (seconds > 0 || runningSince !== null) {
      phase = seconds < 240 ? 'PPT 설명 · 4:00까지' : seconds < 300 ? '영상 · 5:00까지' : seconds < 420 ? '현장 시연 · 7:00까지' : '7분 경과 · 마무리';
    }
    if (phase !== lastPhase) { $('phaseLabel').textContent = phase; lastPhase = phase; }
    document.querySelector('.rehearsal').classList.toggle('over-time', seconds >= 420);
  }

  function toggleTimer() {
    if (runningSince === null) {
      runningSince = performance.now();
      $('timerButton').textContent = '일시정지';
    } else {
      elapsedBeforeStart = elapsed();
      runningSince = null;
      $('timerButton').textContent = '계속';
    }
    renderTimer();
  }

  function resetTimer() {
    runningSince = null;
    elapsedBeforeStart = 0;
    $('timerButton').textContent = '리허설 시작';
    renderTimer();
  }

  function openDialog(id) {
    const dialog = $(id);
    if (!dialog.open) dialog.showModal();
  }

  slides.forEach((slide, index) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.slideIndex = String(index);
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('b');
    title.textContent = slide.dataset.title;
    const time = document.createElement('small');
    time.textContent = slide.dataset.phase === 'closing' ? '시연 내' : `${slide.dataset.seconds}초`;
    button.append(number, title, time);
    button.addEventListener('click', () => { $('overviewDialog').close(); showSlide(index); });
    li.append(button);
    $('overviewList').append(li);
  });

  $('previousButton').addEventListener('click', () => showSlide(current - 1));
  $('nextButton').addEventListener('click', () => showSlide(current + 1));
  $('notesButton').addEventListener('click', () => toggleNotes());
  $('closeNotes').addEventListener('click', () => { toggleNotes(false); $('notesButton').focus(); });
  $('fullscreenButton').addEventListener('click', toggleFullscreen);
  $('exitFocus').addEventListener('click', toggleFullscreen);
  $('overviewButton').addEventListener('click', () => openDialog('overviewDialog'));
  $('liveGuideButton').addEventListener('click', () => openDialog('liveDialog'));
  $('timerButton').addEventListener('click', toggleTimer);
  $('resetTimer').addEventListener('click', resetTimer);
  document.querySelector('.wordmark').addEventListener('click', (event) => { event.preventDefault(); showSlide(0); });
  document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key === 'Escape' && focusMode && !document.querySelector('dialog[open]')) {
      event.preventDefault();
      toggleFullscreen();
      return;
    }
    if (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(target.tagName)) return;
    if (document.querySelector('dialog[open]')) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (['arrowright', 'pagedown'].includes(key)) { event.preventDefault(); showSlide(current + 1); }
    else if (['arrowleft', 'pageup'].includes(key)) { event.preventDefault(); showSlide(current - 1); }
    else if (key === 'home') { event.preventDefault(); showSlide(0); }
    else if (key === 'end') { event.preventDefault(); showSlide(total - 1); }
    else if (key === 'f') { event.preventDefault(); toggleFullscreen(); }
    else if (key === 'n') { event.preventDefault(); toggleNotes(); }
    else if (key === 'o') { event.preventDefault(); openDialog('overviewDialog'); }
  });

  document.addEventListener('fullscreenchange', () => {
    applyFocusMode(Boolean(document.fullscreenElement));
  });
  window.addEventListener('hashchange', () => showSlide(slideFromHash(), false));
  window.addEventListener('resize', fitStage);
  new ResizeObserver(fitStage).observe($('stageHost'));

  video.addEventListener('error', () => { $('mediaError').hidden = false; });
  video.querySelector('source').addEventListener('error', () => { $('mediaError').hidden = false; });

  document.querySelectorAll('[data-edit-field]').forEach((field) => {
    const defaultValue = field.textContent.trim();
    const key = `gilnun-presentation-${field.dataset.editField}:${defaultValue}`;
    try {
      const saved = localStorage.getItem(key);
      if (saved) field.textContent = saved;
    } catch { /* Local file storage may be disabled; inline editing still works. */ }
    const syncCopies = () => {
      document.querySelectorAll(`[data-presenter-copy="${field.dataset.editField}"]`).forEach((copy) => { copy.textContent = field.textContent; });
    };
    syncCopies();
    field.addEventListener('input', syncCopies);
    field.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') { event.preventDefault(); field.blur(); }
    });
    field.addEventListener('paste', (event) => {
      event.preventDefault();
      const text = event.clipboardData.getData('text/plain').replace(/[\r\n]+/g, ' ').slice(0, 60);
      field.textContent = text;
    });
    field.addEventListener('blur', () => {
      const text = field.textContent.trim().replace(/\s+/g, ' ').slice(0, 60);
      field.textContent = text || field.getAttribute('aria-label');
      syncCopies();
      try { localStorage.setItem(key, field.textContent); } catch { /* Storage is optional. */ }
    });
  });

  showSlide(slideFromHash(), false);
  fitStage();
  renderTimer();
  setInterval(renderTimer, 250);
})();
