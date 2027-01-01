(() => {
 'use strict';
 const slides = Array.from(document.querySelectorAll('.slide'));
 const prev = document.getElementById('prev');
 const next = document.getElementById('next');
 const toc = document.getElementById('toc');
 const prototypeDialog = document.getElementById('prototypeDialog');
 let current = 0;
 const titles = {index:'首页',pickup:'取件码',map:'驿站地图',barcode:'身份码'};
 const tocLinks = document.getElementById('tocLinks');
 slides.forEach((slide, i) => {
  const a = document.createElement('a');
  a.href = '#slide-' + (i + 1);
  const number = document.createElement('span');
  number.textContent = String(i + 1).padStart(2, '0');
  a.append(number, document.createTextNode(slide.dataset.title));
  a.addEventListener('click', () => toc.close());
  tocLinks.append(a);
 });
 function render(index, updateHash = true) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, i) => {
   slide.classList.toggle('active', i === current);
   slide.setAttribute('aria-hidden', String(i !== current));
  });
  prev.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  document.getElementById('pageStatus').textContent = String(current + 1).padStart(2, '0') + ' / ' + slides.length;
  document.getElementById('progressFill').style.width = ((current + 1) / slides.length * 100) + '%';
  tocLinks.querySelectorAll('a').forEach((a, i) => {
   if (i === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  document.title = '快看 MAP · ' + slides[current].dataset.title;
  if (updateHash) {
   try { history.replaceState(null, '', '#slide-' + (current + 1)); }
   catch { location.hash = 'slide-' + (current + 1); }
  }
  window.scrollTo(0, 0);
 }
 function fromHash() {
  const match = location.hash.match(/^#slide-(\d+)$/);
  render(match ? Number(match[1]) - 1 : 0, false);
 }
 function notes() {
  const enabled = document.body.classList.toggle('notes-visible');
  document.getElementById('notesToggle').setAttribute('aria-pressed', String(enabled));
 }
 prev.addEventListener('click', () => render(current - 1));
 next.addEventListener('click', () => render(current + 1));
 document.getElementById('tocOpen').addEventListener('click', () => toc.showModal());
 document.getElementById('notesToggle').addEventListener('click', notes);
 document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
 document.querySelectorAll('[data-prototype]').forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.prototype;
  const path = 'prototype/' + name + '.html';
  document.getElementById('prototypeTitle').textContent = titles[name] + ' · 原型副本';
  document.getElementById('prototypeFrame').src = path;
  document.getElementById('prototypeLink').href = path;
  prototypeDialog.showModal();
 }));
 prototypeDialog.addEventListener('close', () => { document.getElementById('prototypeFrame').src = 'about:blank'; });
 document.addEventListener('keydown', event => {
  if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
  if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); render(current + 1); }
  else if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); render(current - 1); }
  else if (event.key === 'Home') { event.preventDefault(); render(0); }
  else if (event.key === 'End') { event.preventDefault(); render(slides.length - 1); }
  else if (event.key.toLowerCase() === 'n' && !event.repeat) notes();
 });
 const fullscreen = document.getElementById('fullscreen');
 if (!document.documentElement.requestFullscreen) fullscreen.hidden = true;
 fullscreen.addEventListener('click', async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { fullscreen.textContent = '可用 F11 全屏'; }
 });
 document.addEventListener('fullscreenchange', () => { fullscreen.textContent = document.fullscreenElement ? '退出全屏' : '全屏'; });
 window.addEventListener('hashchange', fromHash);
 fromHash();
})();
