/*
 * Pantalla de entrada: pantalla completa con un fluido de luz que reacciona al cursor (js/intro-fluido.js).
 * Se muestra una sola vez por visita (sessionStorage) y se cierra con el botón, la rueda del mouse o Escape.
 * En celular SOLO se entra con el botón «Conoce Moravi Studio»: el dedo únicamente juega con la tinta de luz. Los textos y el selector ES/EN los maneja js/i18n.js.
 * Solo anima mientras se ve y se pausa con la pestaña oculta; con «reducir movimiento» queda una imagen quieta.
 * Al cerrarse, el elemento se elimina del documento y la animación se detiene por completo.
 */
(function () {
  'use strict';
  var box = document.getElementById('intro');
  if (!box) return;
  var root = document.documentElement;
  if (!root.classList.contains('intro-on')) { box.parentNode.removeChild(box); return; }

  var canvas = document.getElementById('intro-net');
  var btn = document.getElementById('intro-enter');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fl = window.IntroFluido ? window.IntroFluido.create(canvas, box, reduce) : null;   // tinta de luz: el mismo efecto en todos los equipos
  var closed = false;

  function sync() { if (fl) fl.run(!closed && !document.hidden && !reduce); }

  function onVisibility() { sync(); }

  function enter() {
    if (closed) return;
    closed = true;
    try { sessionStorage.setItem('moravi-intro-visto', '1'); } catch (e) { /* sin almacenamiento: se mostrará de nuevo */ }
    sync();
    box.classList.add('is-leaving');
    root.classList.remove('intro-on', 'scene-wait');
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('keydown', onKey);
    setTimeout(function () { if (fl) fl.destroy(); if (box.parentNode) box.parentNode.removeChild(box); }, 800);
  }
  function onKey(e) { if (e.key === 'Escape') enter(); }

  btn.addEventListener('click', enter);
  box.addEventListener('wheel', function (e) { if (e.deltaY > 25) enter(); }, { passive: true });
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVisibility);
  sync();
})();
