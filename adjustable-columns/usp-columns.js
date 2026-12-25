/* USPartner: adjustable columns, version 2.
   Like the File Explorer of Windows: every table with more than 1 column, put the mouse on a line between
   two columns (the pointer becomes <->), hold a mouse button, move it left or right, let go: the column stays
   that wide. Your widths are remembered in your own browser for that page. */
(function () {
  if (window.uspColumns) return; window.uspColumns = 2;
  var EDGE = 6;
  var st = document.createElement('style');
  st.textContent = 'table[data-uspcr] th,table[data-uspcr] td{overflow-wrap:break-word}' +
    'table.uspcr-drag,table.uspcr-drag *{cursor:col-resize !important;user-select:none !important}';
  (document.head || document.documentElement).appendChild(st);
  function head(t) { return (t.tHead && t.tHead.rows[0]) || t.rows[0]; }
  function key(t) { return 'uspcols:' + location.pathname + location.search.replace(/[?&](sectok|_|t)=[^&]*/g, '') + ':' + Array.prototype.indexOf.call(document.getElementsByTagName('table'), t); }
  function fix(t) {
    var r = head(t); if (!r) return;
    for (var k = 0; k < r.cells.length; k++) r.cells[k].style.width = r.cells[k].offsetWidth + 'px';
    t.style.width = t.offsetWidth + 'px'; t.style.maxWidth = 'none'; t.style.tableLayout = 'fixed';
    var p = t.parentNode; if (p && p.style && getComputedStyle(p).overflowX === 'visible') p.style.overflowX = 'auto';
  }
  function save(t) {
    try { var r = head(t), w = []; for (var k = 0; k < r.cells.length; k++) w.push(r.cells[k].offsetWidth);
      localStorage.setItem(key(t), JSON.stringify({ w: w, t: t.offsetWidth })); } catch (e) {}
  }
  function restore(t) {
    try { var s = JSON.parse(localStorage.getItem(key(t)) || 'null'), r = head(t);
      if (!s || !r || s.w.length !== r.cells.length) return;
      for (var k = 0; k < r.cells.length; k++) r.cells[k].style.width = s.w[k] + 'px';
      t.style.width = s.t + 'px'; t.style.maxWidth = 'none'; t.style.tableLayout = 'fixed';
      var p = t.parentNode; if (p && p.style && getComputedStyle(p).overflowX === 'visible') p.style.overflowX = 'auto';
    } catch (e) {}
  }
  /* the column whose RIGHT line is under the mouse (any row), or -1 */
  function edgeCol(t, e) {
    var c = e.target; while (c && c !== t && c.tagName !== 'TD' && c.tagName !== 'TH') c = c.parentNode;
    if (!c || c === t) return -1;
    var r = head(t), b = c.getBoundingClientRect(), x = e.clientX, i = -1, n;
    if (b.right - x <= EDGE) i = c.cellIndex; else if (x - b.left <= EDGE) i = c.cellIndex - 1;
    n = r ? r.cells.length : 0;
    return (i >= 0 && i < n - 1 && c.colSpan === 1) ? i : -1;
  }
  function prep(t) {
    if (t.getAttribute('data-uspcr')) return;
    var r = head(t); if (!r || r.cells.length < 2) return;
    t.setAttribute('data-uspcr', '2'); restore(t);
    var moved = false;
    t.addEventListener('mousemove', function (e) { if (!t.uspDrag) t.style.cursor = edgeCol(t, e) >= 0 ? 'col-resize' : ''; });
    t.addEventListener('mouseleave', function () { if (!t.uspDrag) t.style.cursor = ''; });
    t.addEventListener('mousedown', function (e) {
      var i = edgeCol(t, e); if (i < 0) return;
      e.preventDefault(); e.stopPropagation(); moved = false;
      fix(t);
      var c = head(t).cells[i], x = e.clientX, w = c.offsetWidth, tw = t.offsetWidth;
      t.uspDrag = 1; t.className += ' uspcr-drag';
      function mv(ev) { moved = true; var nw = Math.max(30, w + ev.clientX - x); c.style.width = nw + 'px'; t.style.width = (tw + nw - w) + 'px'; }
      function up() {
        document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up);
        t.uspDrag = 0; t.className = t.className.replace(/ ?uspcr-drag/g, ''); if (moved) save(t);
      }
      document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
    }, true);
    /* after a drag: no click on the title (no sorting), no right-click menu */
    t.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    t.addEventListener('contextmenu', function (e) { if (moved || edgeCol(t, e) >= 0) { e.preventDefault(); moved = false; } }, true);
    /* double-click on a line: back to the normal width */
    t.addEventListener('dblclick', function (e) {
      if (edgeCol(t, e) < 0) return; e.preventDefault();
      var r2 = head(t); for (var k = 0; k < r2.cells.length; k++) r2.cells[k].style.width = '';
      t.style.width = ''; t.style.tableLayout = ''; try { localStorage.removeItem(key(t)); } catch (x) {}
    }, true);
  }
  function all() { var ts = document.getElementsByTagName('table'); for (var n = 0; n < ts.length; n++) prep(ts[n]); }
  var tm = 0;
  function later() { clearTimeout(tm); tm = setTimeout(all, 250); }
  function start() {
    all();
    if (window.MutationObserver) new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
