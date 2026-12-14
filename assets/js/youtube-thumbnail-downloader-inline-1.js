const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

/* ---------- URL parsing ---------- */
var ID_RE = /^[A-Za-z0-9_-]{11}$/;
var HOSTS = { 'youtube.com': 1, 'www.youtube.com': 1, 'm.youtube.com': 1, 'youtu.be': 1 };

function parseYouTubeUrl(raw) {
  var s = String(raw == null ? '' : raw).trim();
  if (!s) { return { ok: false, msg: 'Please paste a YouTube video link first.' }; }
  if (s.length > 300) { return { ok: false, msg: 'That link is too long. Please paste a normal YouTube video link.' }; }
  if (s.indexOf('://') === -1) { s = 'https://' + s; }
  var u;
  try { u = new URL(s); } catch (e) { return { ok: false, msg: 'That does not look like a valid link. Please paste a full YouTube video URL.' }; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') { return { ok: false, msg: 'Only http and https YouTube links are supported.' }; }
  var host = u.hostname.toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(HOSTS, host)) { return { ok: false, msg: 'This tool only works with YouTube links (youtube.com or youtu.be).' }; }
  var segs = u.pathname.split('/').filter(Boolean);
  var id = null;
  if (host === 'youtu.be') {
    id = segs[0] || null;
  } else if (segs[0] === 'watch') {
    id = u.searchParams.get('v');
  } else if (segs[0] === 'shorts' || segs[0] === 'embed') {
    id = segs[1] || null;
  } else {
    return { ok: false, msg: 'Unsupported YouTube link. Use a watch, youtu.be, Shorts or embed link.' };
  }
  if (!id || !ID_RE.test(id)) { return { ok: false, msg: 'The video ID in this link is not valid. A YouTube video ID has 11 characters.' }; }
  return { ok: true, id: id };
}

/* ---------- Thumbnail qualities ---------- */
var QUALITIES = [
  { key: 'maxresdefault', label: 'Max resolution' },
  { key: 'sddefault', label: 'Standard definition' },
  { key: 'hqdefault', label: 'High quality' },
  { key: 'mqdefault', label: 'Medium quality' },
  { key: 'default', label: 'Default' }
];

function thumbUrl(id, key) { return 'https://i.ytimg.com/vi/' + id + '/' + key + '.jpg'; }

function probe(id, q) {
  return new Promise(function (resolve) {
    var url = thumbUrl(id, q.key);
    var img = new Image();
    var done = false;
    var timer = setTimeout(function () { finish(null); }, 12000);
    function finish(v) {
      if (done) { return; }
      done = true; clearTimeout(timer);
      img.onload = img.onerror = null;
      resolve(v);
    }
    img.referrerPolicy = 'no-referrer';
    img.onload = function () {
      var w = img.naturalWidth, h = img.naturalHeight;
      if (w < 2 || h < 2 || (q.key !== 'default' && w <= 120 && h <= 90)) { finish(null); return; }
      finish({ q: q, url: url, w: w, h: h });
    };
    img.onerror = function () { finish(null); };
    img.src = url;
  });
}

function sizeTag(w) {
  if (w >= 1920) { return 'Full HD'; }
  if (w >= 1280) { return 'HD'; }
  return '';
}

/* ---------- DOM helpers (no innerHTML with user data) ---------- */
function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) { n.className = cls; }
  if (text != null) { n.textContent = text; }
  return n;
}
function clear(n) { while (n.firstChild) { n.removeChild(n.firstChild); } }

var input = $('#ytUrl'), goBtn = $('#ytGo'), clearBtn = $('#ytClear'), msg = $('#ytMsg');
var result = $('#ytResult'), vidEl = $('#ytVid'), copyBtn = $('#ytCopy'), best = $('#ytBest');
var grid = $('#ytGrid'), note = $('#ytNote'), missing = $('#ytMissing');
var token = 0, currentId = '';

function showMsg(text, kind) {
  msg.className = 'msg show ' + (kind || '');
  msg.textContent = text;
}
function hideMsg() { msg.className = 'msg'; msg.textContent = ''; }

function setLoading(on) {
  goBtn.disabled = on;
  goBtn.setAttribute('aria-busy', on ? 'true' : 'false');
  clear(goBtn);
  if (on) {
    goBtn.appendChild(el('span', 'spin'));
    goBtn.appendChild(document.createTextNode(' Loading…'));
  } else {
    goBtn.textContent = 'Get Thumbnail';
  }
}

function resetResult() {
  result.hidden = true;
  clear(grid);
  best.removeAttribute('src');
  note.hidden = true; note.textContent = '';
  missing.hidden = true; missing.textContent = '';
}

/* ---------- Download ---------- */
function fileName(id, item) { return 'youtube-thumbnail-' + id + '-' + item.w + 'x' + item.h + '.jpg'; }

function setStatus(p, text, kind) {
  p.className = 'ytd-status' + (kind ? ' ' + kind : '');
  p.textContent = text;
}

function download(id, item, btn, status) {
  btn.disabled = true;
  setStatus(status, 'Preparing download…');
  fetch(item.url, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' })
    .then(function (r) {
      if (!r.ok) { throw new Error('http ' + r.status); }
      return r.blob();
    })
    .then(function (blob) {
      if (!blob || !blob.size || String(blob.type).indexOf('image/') !== 0) { throw new Error('not an image'); }
      var obj = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = obj; a.download = fileName(id, item); a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(obj); }, 5000);
      setStatus(status, 'Download started. Check your downloads folder.', 'ok');
    })
    .catch(function () {
      setStatus(status, 'Download failed. Try another size.', 'err');
      btn.disabled = false;
    });
}

/* ---------- Main flow ---------- */
function go() {
  var p = parseYouTubeUrl(input.value);
  if (!p.ok) { showMsg(p.msg, 'err'); return; }
  if (p.id === currentId && !result.hidden) { return; }
  currentId = p.id;
  token++;
  var myToken = token;
  hideMsg();
  resetResult();
  setLoading(true);
  var results = [];
  var pending = QUALITIES.length;
  QUALITIES.forEach(function (q) {
    probe(p.id, q).then(function (item) {
      if (item) { results.push(item); }
      pending--;
      if (pending === 0 && myToken === token) {
        setLoading(false);
        if (results.length === 0) {
          showMsg('No thumbnails found for this video.', 'err');
          return;
        }
        results.sort(function (a, b) { return (b.w * b.h) - (a.w * a.h); });
        vidEl.textContent = p.id;
        result.hidden = false;
        best.src = results[0].url;
        best.alt = 'Largest available thumbnail preview (' + results[0].w + ' × ' + results[0].h + ')';
        results.forEach(function (item) {
          var card = el('div', 'ytd-card');
          var img = el('img');
          img.src = item.url;
          img.alt = 'Thumbnail ' + item.w + ' × ' + item.h;
          img.width = 320; img.height = 180;
          var info = el('div', 'ytd-info');
          var size = el('div', 'ytd-size');
          size.textContent = item.w + ' × ' + item.h;
          var tag = sizeTag(item.w);
          if (tag) {
            var tg = el('span', 'ytd-tag', tag);
            size.appendChild(tg);
          }
          var btn = el('button', 'btn main', 'Download');
          var st = el('p', 'ytd-status');
          btn.addEventListener('click', function () { download(p.id, item, btn, st); });
          info.appendChild(size);
          info.appendChild(btn);
          info.appendChild(st);
          card.appendChild(img);
          card.appendChild(info);
          grid.appendChild(card);
        });
        if (results.length < QUALITIES.length) {
          note.hidden = false;
          note.textContent = 'Some sizes are not available for this video. Showing the largest sizes that exist.';
        }
      }
    });
  });
}

input.addEventListener('input', hideMsg);
goBtn.addEventListener('click', go);
clearBtn.addEventListener('click', function () {
  token++;
  setLoading(false);
  input.value = '';
  hideMsg();
  resetResult();
  currentId = '';
});
copyBtn.addEventListener('click', function () {
  var id = currentId;
  if (!id) return;
  navigator.clipboard.writeText(id).then(function () {
    copyBtn.textContent = 'Copied';
    setTimeout(function () { copyBtn.textContent = 'Copy video ID'; }, 1500);
  });
});
