/* Bold Coast Property Management — site behavior (no libraries needed) */
(function () {
  'use strict';

  // ===== Edit business details here =====
  var EMAIL = 'damon.barker9@gmail.com';
  // Paste the Google Apps Script "Web app URL" here (ends in /exec).
  // While it's empty, the form falls back to opening the visitor's email app.
  var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzxGaOy_aT4Da3Dc_yzfJyWvU-Ac4zziVNcHhGB_c3vqkIUEmVRsRlkc1A1599KgoQH/exec';

  var SERVICES = [
    { slug: 'bush-hogging', name: 'Bush Hogging', check: 'Bush hogging', tag: 'fields & overgrowth', img: 'bushhog-ocean.jpg', pos: 'center 60%', blurb: 'Tall grass, saplings and thick brush knocked down fast with a tractor-mounted rotary cutter. Great for taking back fields, views and lots that got away from you.', points: ['Overgrown fields & pastures', 'Waterfront & view clearing', 'Seasonal or one-time mowing', 'Lot prep before a sale'] },
    { slug: 'land-clearing', name: 'Land Clearing', check: 'Land clearing', tag: 'lots & house sites', img: 'hitachi.jpg', pos: 'center', blurb: 'Trees, stumps, brush and rock out of the way so you can build, farm or just use your land. We size the machine to the job, from a compact Bobcat to a full-size Hitachi.', points: ['House & camp sites', 'Driveway & road cuts', 'Stump & rock removal', 'Brush piling & disposal'] },
    { slug: 'stump-grinding', name: 'Stump Grinding', check: 'Stump grinding', tag: 'bye bye stumps', img: 'hitachi.jpg', pos: 'right 70%', blurb: 'Stumps ground down below the surface so you can mow, plant or build right over the spot. Gets rid of trip hazards and eyesores without tearing up the whole yard.', points: ['Single stumps or whole lots', 'Ground down below grade', 'Chips cleaned up or left as mulch', 'Pairs with tree & land clearing'] },
    { slug: 'land-maintenance', name: 'Land Maintenance', check: 'Land maintenance', tag: 'keep it in shape', img: 'road-excavator.jpg', pos: 'center', blurb: 'Ongoing care so your place stays usable all year: roadside brush, ditches, culverts, edges and trails kept open and under control.', points: ['Roadside & edge trimming', 'Ditch & culvert cleanout', 'Trail upkeep', 'Seasonal property visits'] },
    { slug: 'forestry-mulching', name: 'Forestry Mulching', check: 'Forestry mulching', tag: 'clear w/o the mess', img: 'excavator-fall.jpg', pos: 'center', blurb: 'Brush and small trees ground up right where they stand into a mulch layer that protects the soil. No burn piles, no hauling, just open ground.', points: ['Understory & brush removal', 'Trail & path cutting', 'Erosion-friendly finish', 'Wooded lot thinning'] },
    { slug: 'road-grading', name: 'Road Grading', check: 'Road grading / rock raking', tag: 'camp roads & driveways', img: 'road-grading.jpg', pos: 'center 70%', blurb: 'Potholes, washboard and washouts smoothed out with a proper crown for drainage, then rock-raked clean so the road drives right and lasts longer.', points: ['Gravel driveways & camp roads', 'Crowning for drainage', 'Rock raking & cleanup', 'Mud-season washout repair'] },
    { slug: 'storm-cleanup', name: 'Storm Clean Up', check: 'Storm clean up', tag: 'after the nor’easter', img: 'brush-pile.jpg', pos: 'center 70%', blurb: 'Downed trees and limbs cut up, cleared and hauled off after Downeast storms so you can get in and out safely and get back to normal.', points: ['Downed tree removal', 'Blocked driveway clearing', 'Limb & debris pickup', 'Hauling & disposal'] },
    { slug: 'wood-chipping', name: 'Wood Chipping', check: 'Wood chipping', tag: 'brush → chips', img: 'clearing-house.jpg', pos: 'center 55%', blurb: 'Brush piles and limbs run through our PTO chipper and turned into wood chips: spread on site for paths and beds, or hauled away.', points: ['Brush pile reduction', 'Chips left for landscaping', 'Pairs with clearing jobs', 'Haul-away available'] },
    { slug: 'junk-removal', name: 'Junk Removal', check: 'Junk removal', tag: 'haul it outta here', img: 'tractor-excavator.jpg', pos: 'center', blurb: 'Old debris, scrap and junk loaded up with the tractor and grapple and hauled off in the dump trailer. No more staring at that pile.', points: ['Yard & lot cleanouts', 'Scrap & debris hauling', 'Old structures & piles', 'Estate & move-out cleanups'] }
  ];

  var GALLERY = [
    { src: 'excavator-fall.jpg', cap: 'Clearing a wooded lot w/ the E50', pos: 'center 45%' },
    { src: 'clearing-house.jpg', cap: 'Excavator, chipper & dump trailer', pos: 'center 55%' },
    { src: 'bushhog-ocean.jpg', cap: 'Bush hogging on the water', pos: 'center 60%' },
    { src: 'road-grading.jpg', cap: 'Grading a camp road', pos: 'center 65%' },
    { src: 'hitachi.jpg', cap: 'Site work w/ the Hitachi 210', pos: 'center' },
    { src: 'tractor-excavator.jpg', cap: 'Tractor + excavator team', pos: 'center 60%' },
    { src: 'brush-pile.jpg', cap: 'Winter brush pile', pos: 'center 70%' },
    { src: 'road-excavator.jpg', cap: 'Roadside ditch work', pos: 'center 60%' }
  ];

  var TICKER = ['Bush Hogging', 'Land Clearing', 'Stump Grinding', 'Land Maintenance', 'Forestry Mulching', 'Road Grading', 'Rock Raking', 'Storm Clean Up', 'Wood Chipping', 'Junk Removal'];

  // ===== Helpers =====
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var updateFineSoon = false;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var CHECK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E8A317" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  function pad(n) { return String(n).padStart(2, '0'); }
  function every(ms, fn) { return reduced ? null : setInterval(fn, ms); }

  // ===== Mobile menu =====
  var header = $('#header'), menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('#mobileNav a').forEach(function (a) { a.addEventListener('click', function () { header.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }); });

  // ===== Hero slideshow + flipping word =====
  var slides = $$('.hero-slide'), dots = $$('#heroDots button'), heroCap = $('#heroCap'), hero = 0;
  function showHero(i) {
    hero = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('on', k === hero); });
    dots.forEach(function (d, k) { d.classList.toggle('on', k === hero); });
    heroCap.textContent = slides[hero].getAttribute('data-cap');
  }
  dots.forEach(function (d, k) { d.addEventListener('click', function () { showHero(k); }); });
  every(6500, function () { showHero(hero + 1); });

  var words = $$('#flip span'), word = 0;
  every(2200, function () {
    var prev = word; word = (word + 1) % words.length;
    words.forEach(function (w, k) {
      w.classList.remove('out');
      w.classList.toggle('on', k === word);
      w.setAttribute('aria-hidden', k === word ? 'false' : 'true');
    });
    words[prev].classList.add('out');
  });

  // ===== Marquee =====
  var mq = $('#marquee');
  TICKER.concat(TICKER).forEach(function (t) { var s = el('span', null, t); s.appendChild(el('i', null, '///')); mq.appendChild(s); });

  // ===== Work order checkboxes (built first so services can tick them) =====
  var checks = $('#checks');
  SERVICES.forEach(function (s) {
    var lab = el('label');
    var inp = document.createElement('input'); inp.type = 'checkbox'; inp.name = 'work'; inp.value = s.check;
    var box = el('span', 'box'); box.innerHTML = CHECK_SVG.replace('#E8A317', 'currentColor').replace('width="14" height="14"', 'width="16" height="16"');
    lab.appendChild(inp); lab.appendChild(box); lab.appendChild(document.createTextNode(s.check));
    checks.appendChild(lab);
    inp.addEventListener('change', function () { updateFine(); renderSvc(); });
  });
  function checkboxFor(label) { return $$('#checks input').filter(function (i) { return i.value === label; })[0]; }
  function picked() { return $$('#checks input:checked').map(function (i) { return i.value; }); }

  // ===== Services tabs =====
  var tabs = $('#svcTabs'), svc = 0;
  SERVICES.forEach(function (s, i) {
    var b = el('button', 'svc-tab'); b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + i;
    b.setAttribute('aria-controls', 'svcPanel');
    b.innerHTML = '<span class="num">' + pad(i + 1) + '</span><span class="name"></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    b.querySelector('.name').textContent = s.name;
    b.addEventListener('click', function () { svc = i; renderSvc(true); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); svc = (svc + (e.key === 'ArrowDown' ? 1 : -1) + SERVICES.length) % SERVICES.length;
        renderSvc(true); $('#tab-' + svc).focus();
      }
    });
    tabs.appendChild(b);
  });
  var svcImg = $('#svcImg'), addBtn = $('#svcAdd');
  function renderSvc(swapImage) {
    var s = SERVICES[svc];
    $$('.svc-tab').forEach(function (t, k) { t.setAttribute('aria-selected', String(k === svc)); t.tabIndex = k === svc ? 0 : -1; });
    $('#svcPanel').setAttribute('aria-labelledby', 'tab-' + svc);
    $('#svcName').textContent = s.name;
    $('#svcBlurb').textContent = s.blurb;
    $('#svcTag').textContent = s.tag;
    var more = $('#svcMore'); more.href = '/services/' + s.slug; more.textContent = 'Full details on ' + s.name.toLowerCase() + ' \u2192';
    var ul = $('#svcPoints'); ul.innerHTML = '';
    s.points.forEach(function (p) { var li = el('li'); var c = el('span', 'check'); c.innerHTML = CHECK_SVG; li.appendChild(c); li.appendChild(el('span', null, p)); ul.appendChild(li); });
    if (swapImage && svcImg.getAttribute('src') !== 'images/' + s.img) {
      svcImg.style.opacity = '0';
      setTimeout(function () { svcImg.src = 'images/' + s.img; svcImg.style.objectPosition = s.pos; svcImg.alt = s.name; svcImg.style.opacity = '1'; }, 200);
    } else { svcImg.src = 'images/' + s.img; svcImg.style.objectPosition = s.pos; svcImg.alt = s.name; }
    var on = checkboxFor(s.check).checked;
    addBtn.classList.toggle('added', on);
    addBtn.textContent = on ? '✓ On your work order' : '+ Add to my work order';
  }
  addBtn.addEventListener('click', function () {
    var cb = checkboxFor(SERVICES[svc].check); cb.checked = !cb.checked; updateFine(); renderSvc();
  });
  // Preselect a service from links like /?service=stump-grinding#quote
  try {
    var want = new URLSearchParams(window.location.search).get('service');
    SERVICES.forEach(function (s, i) { if (s.slug === want) { svc = i; checkboxFor(s.check).checked = true; } });
  } catch (err) {}
  renderSvc();
  updateFineSoon = true;

  // ===== Process road =====
  var steps = $$('#steps .step'), road = $('#road'), digger = $('#digger'), step = 0, holdStep = false;
  steps.forEach(function (b, i) {
    var stake = el('button', 'stake'); stake.type = 'button';
    stake.setAttribute('aria-label', 'Stop ' + (i + 1) + ': ' + b.querySelector('.t').textContent);
    stake.style.left = (12.5 + i * 25) + '%';
    stake.innerHTML = '<span class="disc"></span><span class="post"></span>';
    road.insertBefore(stake, digger);
    var go = function () { holdStep = true; showStep(i); };
    stake.addEventListener('click', go); b.addEventListener('click', go);
  });
  var stakes = $$('.stake');
  function showStep(i) {
    step = i;
    steps.forEach(function (b, k) { b.classList.toggle('on', k === i); });
    stakes.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    digger.style.left = (12.5 + i * 25) + '%';
  }
  showStep(0);
  every(3500, function () { if (!holdStep) showStep((step + 1) % steps.length); });

  // ===== Gallery photo stack =====
  var pile = $('#pile'), gal = 0, holdGal = false;
  GALLERY.forEach(function (g) {
    var c = el('button', 'card print'); c.type = 'button'; c.setAttribute('aria-label', 'Next photo');
    var img = document.createElement('img'); img.src = 'images/' + g.src; img.alt = g.cap; img.loading = 'lazy'; img.style.objectPosition = g.pos;
    c.appendChild(img); c.appendChild(el('span', 'cap', g.cap));
    c.addEventListener('click', function () { goGal(gal + 1); });
    pile.appendChild(c);
  });
  var cards = $$('.card');
  function renderGal() {
    var n = cards.length;
    cards.forEach(function (c, i) {
      var rel = (i - gal + n) % n;
      c.className = 'card print' + (rel <= 2 ? ' s' + rel : rel === n - 1 ? ' gone' : '');
      c.tabIndex = rel === 0 ? 0 : -1;
      c.setAttribute('aria-hidden', rel === 0 ? 'false' : 'true');
    });
    $('#galCount').textContent = 'PHOTO ' + pad(gal + 1) + ' / ' + pad(n);
  }
  function goGal(i) { holdGal = true; gal = (i + cards.length) % cards.length; renderGal(); }
  $('#galPrev').addEventListener('click', function () { goGal(gal - 1); });
  $('#galNext').addEventListener('click', function () { goGal(gal + 1); });
  renderGal();
  every(4500, function () { if (!holdGal) { gal = (gal + 1) % cards.length; renderGal(); } });

  // ===== FAQ accordion =====
  var items = $$('.faq-item');
  items.forEach(function (it) {
    $('.faq-q', it).addEventListener('click', function () {
      var open = !it.classList.contains('open');
      items.forEach(function (o) { o.classList.remove('open'); $('.faq-q', o).setAttribute('aria-expanded', 'false'); });
      if (open) { it.classList.add('open'); $('.faq-q', it).setAttribute('aria-expanded', 'true'); }
    });
  });

  // ===== Work order form =====
  var form = $('#orderForm'), ticket = $('#ticket'), ticketNo;
  function newTicket() {
    ticketNo = String(1000 + Math.floor(Math.random() * 9000));
    $('#ticketNo').textContent = ticketNo;
    $('#ticketDate').textContent = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  }
  var fine = $('#fine'), sendBtn = $('.send', form);
  var FINE_DEFAULT = fine.textContent;
  function setFine(msg, isErr) { fine.textContent = msg; fine.classList.toggle('err', !!isErr); }
  function updateFine() {
    var n = picked().length;
    setFine(n ? n + ' item' + (n > 1 ? 's' : '') + ' checked \u00b7 ' + FINE_DEFAULT : FINE_DEFAULT);
  }
  function showSent() { ticket.classList.add('is-sent'); ticket.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim(), phone = f.phone.value.trim(), email = f.email.value.trim();
    if (!name || !phone) {
      (name ? f.phone : f.name).focus();
      setFine('Please add your name and phone so we can reach you.', true);
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      f.email.focus();
      setFine('That email doesn\u2019t look right. Fix it or leave it blank.', true);
      return;
    }
    var data = {
      ticket: ticketNo, work: picked(), name: name, phone: phone, email: email,
      town: f.town.value.trim(), size: f.size.value.trim(), notes: f.notes.value.trim(),
      company: f.company.value
    };

    // No script connected yet: fall back to the visitor's email app.
    if (!SCRIPT_URL) {
      var body = 'Work order No. ' + ticketNo + '\n\nWork needed: ' + (data.work.join(', ') || '(not specified)') +
        '\nName: ' + name + '\nPhone: ' + phone + '\nEmail: ' + email + '\nTown / road: ' + data.town +
        '\nRough size: ' + data.size + '\n\n' + data.notes;
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Work order request No. ' + ticketNo) + '&body=' + encodeURIComponent(body);
      $('#sentMsg').textContent = 'Your email app should have opened with ticket No. ' + ticketNo + ' filled in. Hit send there, or just give us a call.';
      setTimeout(showSent, 300);
      return;
    }

    sendBtn.disabled = true;
    var label = sendBtn.firstChild.nodeValue;
    sendBtn.firstChild.nodeValue = 'Sending\u2026 ';
    setFine('Sending your work order\u2026');
    // text/plain keeps this a "simple" request, which Google Apps Script accepts from any website.
    fetch(SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.error) || 'Send failed');
        $('#sentMsg').textContent = 'Thanks, ' + name.split(' ')[0] + '! Ticket No. ' + ticketNo + ' is in. We\u2019ll be in touch soon. Need us sooner? Call (207) 263-5668.';
        showSent();
      })
      .catch(function () {
        setFine('Couldn\u2019t send just now. Please call or text (207) 263-5668, or try again.', true);
      })
      .then(function () { sendBtn.disabled = false; sendBtn.firstChild.nodeValue = label; });
  });
  $('#newTicket').addEventListener('click', function () {
    form.reset(); updateFine(); renderSvc(); newTicket(); ticket.classList.remove('is-sent');
  });
  newTicket();
  if (updateFineSoon) updateFine();

  $('#year').textContent = new Date().getFullYear();
})();
