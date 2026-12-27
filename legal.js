// Мова сторінки: ?lang=uz, інакше мова телефона. Без скрипту видно російський текст.
(() => {
  // GitHub Pages не має заголовка X-Frame-Options, тому в чужій рамці сторінку ховаємо.
  if (top !== self) { document.documentElement.hidden = true; return; }
  const want = new URLSearchParams(location.search).get('lang');
  let lang = want === 'uz' || want === 'ru' ? want : (navigator.languages || []).some((l) => /^uz/i.test(l)) ? 'uz' : 'ru';
  function show() {
    document.documentElement.lang = lang;
    document.querySelectorAll('section[data-lang]').forEach((s) => { s.hidden = s.dataset.lang !== lang; });
    document.getElementById('lang').textContent = lang === 'ru' ? 'Oʻzbekcha' : 'Русский';
    document.dispatchEvent(new Event('lang'));
  }
  document.getElementById('lang').onclick = () => { lang = lang === 'ru' ? 'uz' : 'ru'; show(); };
  show();
})();
