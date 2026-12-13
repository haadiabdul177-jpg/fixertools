(function(){
  var $ = function(i){return document.getElementById(i)};
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DAY = 86400000;
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  // Mobile menu
  var btn = $('menuBtn');
  var nav = $('navlinks');
  function side(on){document.body.classList.toggle('side-open',on);nav.setAttribute('aria-hidden',String(!on));mb.setAttribute('aria-expanded',String(on));if(!on)mb.focus();}
  var mb=$('menuBtn');
  var sb=$('sidebar');
  function side(on){document.body.classList.toggle('side-open',on);sb.setAttribute('aria-hidden',String(!on));mb.setAttribute('aria-expanded',String(on));if(!on)mb.focus();}
  mb.addEventListener('click',function(){side(true)});$('sideClose').addEventListener('click',function(){side(false)});$('overlay').addEventListener('click',function(){side(false)});
  sb.addEventListener('click',function(e){if(e.target.closest('a'))side(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('side-open'))side(false)});

  // Helpers
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function parse(s) { var p = s.split('-'); return { y: +p[0], m: +p[1], d: +p[2] }; }
  function utc(o) { return Date.UTC(o.y, o.m - 1, o.d); }
  function dim(y, m0) { return new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(); }
  function fmt(ms) {
    var d = new Date(ms);
    return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }
  function dayName(ms) { return WEEKDAYS[new Date(ms).getUTCDay()]; }
  function num(n) { return Number(n).toLocaleString('en-US'); }
  function bdayMs(y, dob) { return Date.UTC(y, dob.m - 1, Math.min(dob.d, dim(y, dob.m - 1))); }

  // Zodiac: [sign before the cut-off day, sign from the cut-off day, cut-off day]
  var ZODIAC = [
    ['Capricorn', 'Aquarius', 20], ['Aquarius', 'Pisces', 19], ['Pisces', 'Aries', 21],
    ['Aries', 'Taurus', 20], ['Taurus', 'Gemini', 21], ['Gemini', 'Cancer', 21],
    ['Cancer', 'Leo', 23], ['Leo', 'Virgo', 23], ['Virgo', 'Libra', 23],
    ['Libra', 'Scorpio', 23], ['Scorpio', 'Sagittarius', 22], ['Sagittarius', 'Capricorn', 22]
  ];
  var STONES = ['Garnet','Amethyst','Aquamarine','Diamond','Emerald','Pearl','Ruby','Peridot','Sapphire','Opal','Topaz','Turquoise'];
  function zodiac(m, d) {
    var z = ZODIAC[m - 1];
    return d < z[2] ? z[0] : z[1];
  }

  // Setup form
  var dob = $('dob');
  var toDate = $('toDate');
  var err = $('err');
  var results = $('results');
  var lastAgeSummary = '';
  dob.max = todayStr();
  toDate.value = todayStr();

  $('todayBtn').addEventListener('click', function () { toDate.value = todayStr(); });

  $('ageForm').addEventListener('reset', function () {
    setTimeout(function () {
      toDate.value = todayStr();
      err.textContent = '';
      results.hidden = true;
      lastAgeSummary = '';
    }, 0);
  });

  $('ageForm').addEventListener('submit', function (e) {
    e.preventDefault();
    err.textContent = '';

    if (!dob.value) { err.textContent = 'Please enter your date of birth.'; dob.focus(); return; }
    var toVal = toDate.value || todayStr();
    var a = parse(dob.value);
    var b = parse(toVal);
    var dobMs = utc(a);
    var toMs = utc(b);

    if (a.y < 1900 || a.y > 9999 || isNaN(dobMs) || isNaN(toMs)) {
      err.textContent = 'Please enter valid dates.';
      return;
    }
    if (dobMs > toMs) {
      err.textContent = 'Date of birth must be on or before the second date.';
      return;
    }

    // Years, months, days
    var m = (b.y - a.y) * 12 + (b.m - a.m);
    if (b.d < Math.min(a.d, dim(b.y, b.m - 1))) m--;
    var ay = a.y + Math.floor((a.m - 1 + m) / 12);
    var am = (a.m - 1 + m) % 12;
    var anchor = Date.UTC(ay, am, Math.min(a.d, dim(ay, am)));
    var days = Math.round((toMs - anchor) / DAY);
    var years = Math.floor(m / 12);
    var months = m % 12;

    // Totals
    var totalDays = Math.round((toMs - dobMs) / DAY);

    // Next birthday
    var nbY = b.y;
    var nbMs = bdayMs(nbY, a);
    var isBirthday = (nbMs === toMs && years > 0);
    if (nbMs < toMs || (nbMs === toMs && years === 0)) {
      nbY++;
      nbMs = bdayMs(nbY, a);
    }
    var untilDays = Math.round((nbMs - toMs) / DAY);
    var turning = nbY - a.y;
    var prevMs = Math.max(bdayMs(nbY - 1, a), dobMs);
    var pct = isBirthday ? 100 : Math.round(((toMs - prevMs) / (nbMs - prevMs)) * 100);
    pct = Math.max(0, Math.min(100, pct));
    var isToday = (toVal === todayStr());

    // Render: age
    $('ageTitle').textContent = isBirthday ? 'Happy Birthday!' : (isToday ? 'Your age today' : 'Age on ' + fmt(toMs));
    $('rYears').textContent = num(years);
    $('rMonths').textContent = num(months);
    $('rDays').textContent = num(days);
    $('ageSub').textContent = 'Born on ' + dayName(dobMs) + ', ' + fmt(dobMs);

    // Render: totals
    $('sMonths').textContent = num(m);
    $('sWeeks').textContent = num(Math.floor(totalDays / 7));
    $('sDays').textContent = num(totalDays);
    $('sHours').textContent = num(totalDays * 24);
    $('sMinutes').textContent = num(totalDays * 1440);
    $('sSeconds').textContent = num(totalDays * 86400);
    lastAgeSummary = 'My exact age: ' + years + ' years, ' + months + ' months and ' + days + ' days. Total: ' + num(totalDays) + ' days, ' + num(Math.floor(totalDays / 7)) + ' weeks, ' + num(totalDays * 24) + ' hours and ' + num(totalDays * 1440) + ' minutes and ' + num(totalDays * 86400) + ' seconds. Date of birth: ' + fmt(dobMs) + '. Age calculated on: ' + fmt(toMs) + '. FixerTools: https://fixertools.online/age-calculator';
    $('sWeekday').textContent = dayName(dobMs);

    // Render: next birthday
    if (isBirthday) {
      $('nbTitle').textContent = 'Today is the day';
      $('nbBig').textContent = 'You turn ' + num(years) + ' today';
      $('nbText').textContent = 'Enjoy your ' + dayName(toMs) + ', ' + fmt(toMs) + '.';
    } else {
      $('nbTitle').textContent = 'Next birthday';
      $('nbBig').textContent = num(untilDays) + ' ' + (untilDays === 1 ? 'day to go' : 'days to go');
      $('nbText').textContent = 'You turn ' + num(turning) + ' on ' + dayName(nbMs) + ', ' + fmt(nbMs) + '.';
    }
    $('nbBar').style.width = pct + '%';
    $('nbPct').textContent = pct + '%';

    // Render: zodiac + birthstone
    $('zSign').textContent = zodiac(a.m, a.d);
    $('zStone').textContent = STONES[a.m - 1];

    results.hidden = false;
    results.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });

  });

  function copyAgeText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function(resolve,reject){var field=document.createElement('textarea');field.value=text;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();try{var ok=document.execCommand('copy');document.body.removeChild(field);ok?resolve():reject(new Error('Copy unavailable'));}catch(e){document.body.removeChild(field);reject(e);}});
  }
  $('copyAgeResult').addEventListener('click',function(){if(!lastAgeSummary)return;copyAgeText(lastAgeSummary).then(function(){$('ageActionStatus').textContent='Result copied.';}).catch(function(){$('ageActionStatus').textContent='Copy is not available in this browser.';});});
  $('shareAgeResult').addEventListener('click',function(){if(!lastAgeSummary)return;if(navigator.share){navigator.share({title:'My exact age',text:lastAgeSummary}).then(function(){$('ageActionStatus').textContent='Share sheet opened.';}).catch(function(){});}else{copyAgeText(lastAgeSummary).then(function(){$('ageActionStatus').textContent='Sharing unavailable; result copied instead.';}).catch(function(){$('ageActionStatus').textContent='Sharing is not available in this browser.';});}});

  $('year').textContent = new Date().getFullYear();
})();
