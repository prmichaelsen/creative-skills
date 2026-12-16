// The reading-list screen from ../input/reading-list.html, as a function of
// a model: { status, items, draft, width }. Markup and classes match the
// input mock; only the data and the three missing states are added.
var COLORS = ['#2f5d50', '#8a4b2d', '#3b4a7a', '#6b3f68', '#7a6a2a', '#2d6a7a'];
var BROKEN = 'data:image/png;base64,AAAA';
var ICON_PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
var ICON_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M9 8h7"/></svg>';
var ICON_WARN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/></svg>';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}
function coverSrc(i) {
  var c = COLORS[i % COLORS.length];
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 52 74'><rect width='52' height='74' fill='" + c +
    "'/><rect x='8' y='12' width='36' height='4' rx='2' fill='white' opacity='.85'/><rect x='8' y='20' width='24' height='4' rx='2' fill='white' opacity='.55'/></svg>";
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
function num(n) { return Number(n).toLocaleString('en-US'); }

function bookHtml(b, i) {
  var src = b.missingCover ? BROKEN : coverSrc(i);
  return '<li class="book"><img class="cover" alt="Cover of ' + esc(b.title) + '" width="52" height="74" src="' + src + '">' +
    '<div class="info"><h2 class="title">' + esc(b.title) + '</h2><p class="author">' + esc(b.author) + '</p>' +
    '<p class="desc">' + esc(b.desc) + '</p></div>' +
    '<div class="meta"><span>' + num(b.pages) + ' pages</span><span>' + num(b.readers) + ' readers</span></div></li>';
}
function skeletonHtml() {
  var row = '<li class="book"><div class="skel cover"></div><div class="info"><div class="skel line t"></div>' +
    '<div class="skel line a"></div><div class="skel line d"></div></div><div></div></li>';
  return row + row + row + row + row;
}
function panelHtml(status) {
  if (status === 'empty') {
    return '<li class="panel">' + ICON_BOOK + '<h2>No books yet</h2><p>Add the first book you want to read.</p></li>';
  }
  return '<li class="panel error">' + ICON_WARN + '<h2>Could not load your list</h2><p>Check your connection and try again.</p>' +
    '<button type="button">Try again</button></li>';
}

function mount(root, m) {
  var items = (m.items || []).slice();
  var draft = m.draft || { title: '', author: '' };
  if (m.width) {
    document.body.classList.add('narrow');
    root.style.width = m.width + 'px';
    root.style.margin = '0 auto';
  }
  root.innerHTML =
    '<main class="screen"><header class="top"><h1>Reading list</h1><span class="count"></span></header>' +
    '<form class="add" onsubmit="return false"><input type="text" placeholder="Book title" aria-label="Book title">' +
    '<input type="text" placeholder="Author" aria-label="Author">' +
    '<button type="submit">' + ICON_PLUS + 'Add</button></form><ul class="list"></ul></main>';
  var inputs = root.querySelectorAll('.add input');
  inputs[0].value = draft.title;
  inputs[1].value = draft.author;
  var list = root.querySelector('.list');
  var count = root.querySelector('.count');

  function paint() {
    if (m.status === 'loading') {
      count.textContent = '';
      list.innerHTML = skeletonHtml();
    } else if (m.status === 'error') {
      count.textContent = '';
      list.innerHTML = panelHtml('error');
    } else if (items.length === 0) {
      count.textContent = '0 books';
      list.innerHTML = panelHtml('empty');
    } else {
      count.textContent = num(items.length) + (items.length === 1 ? ' book' : ' books');
      list.innerHTML = items.map(bookHtml).join('');
    }
  }
  paint();

  root.querySelector('.add').addEventListener('submit', function () {
    var title = inputs[0].value.trim();
    if (!title) return;
    items.unshift({ title: title, author: inputs[1].value.trim() || 'Unknown author',
      desc: 'Added just now.', pages: 0, readers: 1 });
    m = Object.assign({}, m, { status: 'full' });
    inputs[0].value = '';
    inputs[1].value = '';
    paint();
  });
  var retry = root.querySelector('.panel button');
  if (retry) retry.addEventListener('click', function () { m = Object.assign({}, m, { status: 'full' }); paint(); });
}
