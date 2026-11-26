(function () {
  var root = document.documentElement;

  // Theme toggle
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var current = root.dataset.theme ||
      (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    var next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Post filters
  var chips = document.querySelectorAll('.chip');
  var items = document.querySelectorAll('.post-list li');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      var f = chip.dataset.filter;
      items.forEach(function (li) { li.hidden = f !== 'all' && li.dataset.cat !== f; });
    });
  });

  // Copy buttons on code blocks
  document.querySelectorAll('.prose div.highlighter-rouge').forEach(function (block) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'copy-btn'; btn.textContent = 'copy';
    btn.addEventListener('click', function () {
      var code = block.querySelector('pre');
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.innerText).then(function () {
        btn.textContent = 'copied'; btn.classList.add('ok');
        setTimeout(function () { btn.textContent = 'copy'; btn.classList.remove('ok'); }, 1400);
      });
    });
    block.appendChild(btn);
  });

  // Reading progress
  var bar = document.querySelector('.progress span');
  if (bar) {
    var update = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%';
    };
    addEventListener('scroll', update, { passive: true }); update();
  }

  // Image lightbox
  document.querySelectorAll('.prose img').forEach(function (img) {
    img.addEventListener('click', function () {
      var box = document.createElement('div');
      box.className = 'lightbox';
      var big = document.createElement('img');
      big.src = img.src; big.alt = img.alt;
      box.appendChild(big);
      var close = function () { box.remove(); removeEventListener('keydown', esc); };
      var esc = function (e) { if (e.key === 'Escape') close(); };
      box.addEventListener('click', close);
      addEventListener('keydown', esc);
      document.body.appendChild(box);
    });
  });
})();
