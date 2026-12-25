/* ARMS – nicer dropdown for the admission-year (batch) lists
   Replaces the ugly native phone picker (radio list + Prev / Next / Done) with a clean in-page list.
   Add once, at the very END of the page (just before </body>):  <script src="arms-select.js"></script>
   The original <select> stays in the page (hidden), so all existing code keeps working. */
(function () {
  'use strict';
  var IDS = ['sheetSel', 'icSheet', 'lsSheet', 'edSheet', 'edStu', 'suScope'];   // selects that get the new look
  var openBox = null;

  function closeAll() { if (openBox) { openBox.classList.remove('open'); openBox = null; } }
  document.addEventListener('click', function (e) { if (!e.target.closest('.cs')) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  function enhance(sel) {
    if (sel._cs) return;
    var box = document.createElement('div'); box.className = 'cs';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cs-btn';
    var lab = document.createElement('span'); lab.className = 'cs-lab';
    var arrow = document.createElement('span'); arrow.className = 'cs-arrow'; arrow.textContent = '▾';
    btn.appendChild(lab); btn.appendChild(arrow);
    var list = document.createElement('ul'); list.className = 'cs-list'; list.setAttribute('role', 'listbox');
    box.appendChild(btn); box.appendChild(list);
    sel.parentNode.insertBefore(box, sel); sel.classList.add('cs-native'); sel._cs = box;

    function text(o) { return (o.textContent || o.text || '').trim(); }
    function sync() {
      var o = sel.options[sel.selectedIndex];
      var t = o ? text(o) : '—';
      if (lab.textContent !== t) lab.textContent = t;
      btn.disabled = sel.disabled; box.classList.toggle('dis', sel.disabled);
    }
    function build() {
      list.innerHTML = '';
      Array.prototype.forEach.call(sel.options, function (o, i) {
        if (o.hidden) return;
        var li = document.createElement('li'); li.setAttribute('role', 'option'); li.dataset.i = i;
        li.className = 'cs-item' + (i === sel.selectedIndex ? ' on' : '');
        li.innerHTML = '<span class="cs-chk">✓</span><span class="cs-txt"></span>';
        li.lastChild.textContent = text(o);
        list.appendChild(li);
      });
      sync();
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (sel.disabled) return;
      var was = box.classList.contains('open'); closeAll();
      if (!was) {
        build(); box.classList.add('open'); openBox = box;
        var on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
      }
    });
    list.addEventListener('click', function (e) {
      var li = e.target.closest('.cs-item'); if (!li) return;
      sel.selectedIndex = +li.dataset.i;
      sync(); closeAll();
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    new MutationObserver(function () { build(); }).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });
    setInterval(sync, 500);                         // the page sets .value from code: keep the label in step
    build();
  }

  function scan() { IDS.forEach(function (id) { var s = document.getElementById(id); if (s && s.tagName === 'SELECT') enhance(s); }); }
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });   // lists created later (Edit data, Setup …)
})();
