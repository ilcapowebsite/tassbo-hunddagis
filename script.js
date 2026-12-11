// Tassbo Hunddagis – all interaktivitet, på engelska och svenska.
// Samma fil används av index.html (engelska) och sv/index.html (svenska).
// Allt ligger inom { } så att variabelnamn inte krockar med andra skript.
{
  // Språk: styrs av <html lang="sv"> eller "en"
  const SV = document.documentElement.lang === 'sv';
  const L = (sv, en) => (SV ? sv : en);
  const LOCALE = SV ? 'sv-SE' : 'en-GB';

  // Sökväg till sajtens rot ("" på engelska, "../" på svenska), så att bilder hittas från båda sidorna
  const ROOT = (document.querySelector('script[src$="script.js"]').getAttribute('src') || '').replace('script.js', '');

  // ---------- Data (byt till kundens riktiga tjänster och priser) ----------
  // Varje text finns på båda språken: [svenska, engelska]
  const plans = [
    { id: 'provdag', name: ['Provdag', 'Trial day'], price: 0, per: ['', ''], tag: ['', ''],
      items: [['En kort dag för att lära känna oss', 'Vi bedömer om dagis passar hunden', 'Ingen bindning'],
              ['A short day to get to know us', 'We see if daycare suits your dog', 'No commitment']] },
    { id: 'heltid', name: ['Heltid, 5 dagar', 'Full time, 5 days'], price: 4200, per: ['/mån', '/month'], tag: ['Populärast', 'Most popular'],
      items: [['Måndag–fredag', 'Två promenader per dag', 'Daglig bild i sms', 'Uppsägning en månad'],
              ['Monday to Friday', 'Two walks a day', 'Daily photo by text', 'One month notice']] },
    { id: 'deltid', name: ['Deltid, 3 dagar', 'Part time, 3 days'], price: 3100, per: ['/mån', '/month'], tag: ['', ''],
      items: [['Tre fasta veckodagar', 'Två promenader per dag', 'Daglig bild i sms'],
              ['Three fixed weekdays', 'Two walks a day', 'Daily photo by text']] },
    { id: 'enstaka', name: ['Enstaka dag', 'Single day'], price: 395, per: ['/dag', '/day'], tag: ['', ''],
      items: [['För hundar som gått inskolning', 'Boka när det passar dig', 'Avboka senast dagen innan'],
              ['For dogs who have settled in', 'Book when it suits you', 'Cancel up to the day before']] }
  ];

  const treatments = [
    { id: 'bad', name: ['Bad och fön', 'Bath and blow-dry'], what: ['Schamponering, balsam, fön och utborstning', 'Shampoo, conditioner, blow-dry and brush-out'], min: 60, price: 450 },
    { id: 'klipp', name: ['Klippning och trimning', 'Clip and trim'], what: ['Bad, klippning eller trimning efter ras och önskemål', 'Bath plus clip or hand-strip to suit breed and your wishes'], min: 120, price: 850 },
    { id: 'klo', name: ['Kloklipp', 'Nail trim'], what: ['Klor klipps och filas, tassarna kollas', 'Nails clipped and filed, paws checked'], min: 15, price: 150 },
    { id: 'tass', name: ['Tassvård', 'Paw care'], what: ['Klipp av päls mellan trampdynorna och tassbalsam', 'Fur trimmed between the pads, plus paw balm'], min: 30, price: 250 },
    { id: 'tand', name: ['Tandborstning', 'Teeth brushing'], what: ['Borstning med hundtandkräm och koll av tandköttet', 'Brushing with dog toothpaste and a gum check'], min: 15, price: 120 },
    { id: 'massage', name: ['Hundmassage', 'Dog massage'], what: ['Lugn massage av muskler, bra för aktiva och äldre hundar', 'Calm muscle massage, good for active and older dogs'], min: 45, price: 495 }
  ];

  const pics = [
    { src: 'images/galleri-1.svg', cap: ['Lek i hagen', 'Playtime in the paddock'] },
    { src: 'images/galleri-2.svg', cap: ['Morgonpromenad i skogen', 'Morning walk in the forest'] },
    { src: 'images/galleri-3.svg', cap: ['Vilostund efter lunch', 'Rest after lunch'] },
    { src: 'images/galleri-4.svg', cap: ['Bad och fön', 'Bath and blow-dry'] },
    { src: 'images/galleri-5.svg', cap: ['Valpgruppen tränar', 'The puppy group in training'] },
    { src: 'images/galleri-6.svg', cap: ['Promenad längs vattnet', 'Walk along the water'] }
  ];

  // Plocka rätt språk ur ett [sv, en]-par
  const t = (pair) => (SV ? pair[0] : pair[1]);

  const $ = (s) => document.querySelector(s);
  // Priser: "4 200 kr" på svenska, "4,200 SEK" på engelska
  const kr = (n) => n === 0 ? L('Gratis', 'Free') : n.toLocaleString(LOCALE) + L(' kr', ' SEK');
  // Klockslag lagras som "09:00"; svensk visning "09.00"
  const clock = (s) => (SV ? s.replace(':', '.') : s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Meny i mobil ----------
  const menuBtn = $('#menuBtn');
  const nav = $('#nav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  // ---------- Öppet just nu ----------
  const status = $('#openStatus');
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const weekday = now.getDay() >= 1 && now.getDay() <= 5;
  if (weekday && mins >= 390 && mins < 1080) {
    status.textContent = L('Öppet nu, till 18.00', 'Open now, until 18:00');
    status.classList.add('is-open');
  } else {
    status.textContent = L('Stängt nu · öppet vardagar 06.30–18.00', 'Closed now · open weekdays 06:30–18:00');
  }
  $('#year').textContent = now.getFullYear();

  // ---------- Priskort och behandlingar ----------
  $('#planCards').innerHTML = plans.map((p) => `
    <article class="card${t(p.tag) ? ' pop' : ''}">
      ${t(p.tag) ? `<span class="tag">${t(p.tag)}</span>` : ''}
      <h3>${t(p.name)}</h3>
      <p class="price">${kr(p.price)}<small>${t(p.per)}</small></p>
      <ul>${t(p.items).map((i) => `<li>${i}</li>`).join('')}</ul>
      <a class="btn ${t(p.tag) ? 'btn-main' : 'btn-ghost'}" href="#boka" data-pick="${p.id}">${L('Boka', 'Book')} ${t(p.name).toLowerCase()}</a>
    </article>`).join('');

  $('#treatRows').innerHTML = treatments.map((x) => `
    <tr>
      <td data-l="${L('Behandling', 'Treatment')}"><strong>${t(x.name)}</strong></td>
      <td data-l="${L('Ingår', 'Includes')}">${t(x.what)}</td>
      <td data-l="${L('Tid', 'Time')}">${x.min} min</td>
      <td data-l="${L('Pris från', 'From')}">${kr(x.price)}</td>
      <td><a class="btn btn-ghost" href="#boka" data-pick="${x.id}">${L('Boka', 'Book')}<span class="vh"> ${t(x.name).toLowerCase()}</span></a></td>
    </tr>`).join('');

  // ---------- Galleri med lightbox ----------
  const gal = $('#gallery');
  gal.innerHTML = pics.map((p, i) => `
    <li><button type="button" data-i="${i}" aria-label="${L('Visa större', 'View larger')}: ${t(p.cap)}">
      <img src="${ROOT + p.src}" alt="${t(p.cap)}" width="640" height="480" loading="lazy">
    </button><p>${t(p.cap)}</p></li>`).join('');

  const step = () => gal.querySelector('li').getBoundingClientRect().width + 18;
  $('#galPrev').addEventListener('click', () => gal.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#galNext').addEventListener('click', () => gal.scrollBy({ left: step(), behavior: 'smooth' }));
  gal.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); gal.scrollBy({ left: step(), behavior: 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); gal.scrollBy({ left: -step(), behavior: 'smooth' }); }
  });

  const lb = $('#lightbox');
  let cur = 0;
  const showPic = (i) => {
    cur = (i + pics.length) % pics.length;
    $('#lbImg').src = ROOT + pics[cur].src;
    $('#lbImg').alt = t(pics[cur].cap);
    $('#lbCap').textContent = `${t(pics[cur].cap)} (${cur + 1} ${L('av', 'of')} ${pics.length})`;
  };
  gal.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    showPic(Number(b.dataset.i));
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
  });
  $('#lbPrev').addEventListener('click', () => showPic(cur - 1));
  $('#lbNext').addEventListener('click', () => showPic(cur + 1));
  $('#lbClose').addEventListener('click', () => lb.close());
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') showPic(cur + 1);
    if (e.key === 'ArrowLeft') showPic(cur - 1);
  });
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });

  // ---------- Bokning ----------
  const form = $('#bookForm');
  const service = $('#service');
  const dateIn = $('#date');
  const slotsWrap = $('#slotsWrap');
  const slotsBox = $('#slots');

  service.innerHTML =
    `<option value="">${L('Välj…', 'Choose…')}</option>` +
    `<optgroup label="${L('Hunddagis', 'Daycare')}">` + plans.map((p) => `<option value="${p.id}">${t(p.name)} – ${kr(p.price)}${t(p.per)}</option>`).join('') + '</optgroup>' +
    `<optgroup label="${L('Hundvård', 'Grooming and care')}">` + treatments.map((x) => `<option value="${x.id}">${t(x.name)} – ${L('från', 'from')} ${kr(x.price)}</option>`).join('') + '</optgroup>';

  const findItem = (id) => plans.find((p) => p.id === id) || treatments.find((x) => x.id === id);
  const isTreat = (id) => treatments.some((x) => x.id === id);

  // Datum i lokal tid (inte toISOString, som räknar i UTC)
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  dateIn.min = ymd(tomorrow);
  const maxD = new Date(now.getFullYear(), now.getMonth() + 3, now.getDate());
  dateIn.max = ymd(maxD);
  const parseLocal = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

  // Demo: låtsas att vissa tider redan är bokade (samma resultat för samma datum)
  const taken = (dateStr, time) => {
    let h = 0;
    for (const c of dateStr + time) h = (h * 31 + c.charCodeAt(0)) % 97;
    return h % 4 === 0;
  };
  const times = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];

  const renderSlots = () => {
    const id = service.value;
    if (!isTreat(id) || !dateIn.value) { slotsWrap.hidden = true; slotsBox.innerHTML = ''; return; }
    slotsWrap.hidden = false;
    slotsBox.innerHTML = times.map((x) => {
      const busy = taken(dateIn.value, x);
      return `<label><input type="radio" name="slot" value="${x}"${busy ? ' disabled' : ''}><span>${clock(x)}${busy ? `<span class="vh"> (${L('upptagen', 'taken')})</span>` : ''}</span></label>`;
    }).join('');
  };

  const renderSum = () => {
    const it = findItem(service.value);
    $('#priceSum').textContent = it
      ? `${L('Pris', 'Price')}: ${isTreat(service.value) ? L('från ', 'from ') : ''}${kr(it.price)}${it.per ? t(it.per) : ''}`
      : '';
  };

  service.addEventListener('change', () => { renderSlots(); renderSum(); });
  dateIn.addEventListener('change', renderSlots);

  // Knappar som förväljer tjänst
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-pick]');
    if (!a) return;
    service.value = a.dataset.pick;
    renderSlots(); renderSum();
    setTimeout(() => service.focus({ preventScroll: true }), 400);
  });

  const setErr = (input, errId, msg) => {
    $('#' + errId).textContent = msg;
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  const validateBooking = () => {
    const results = [];
    results.push(setErr(service, 'service-err', service.value ? '' : L('Välj vad du vill boka.', 'Choose what you want to book.')));
    let dMsg = '';
    if (!dateIn.value) dMsg = L('Välj ett datum.', 'Choose a date.');
    else {
      const d = parseLocal(dateIn.value);
      if (d < tomorrow) dMsg = L('Välj ett datum från och med i morgon.', 'Choose a date from tomorrow onwards.');
      else if (d > maxD) dMsg = L('Vi tar bokningar upp till tre månader framåt.', 'We take bookings up to three months ahead.');
      else if (d.getDay() === 0 || d.getDay() === 6) dMsg = L('Vi har stängt på helger. Välj en vardag.', 'We are closed at weekends. Choose a weekday.');
    }
    results.push(setErr(dateIn, 'date-err', dMsg));
    if (isTreat(service.value) && !dMsg) {
      const picked = form.querySelector('input[name=slot]:checked');
      results.push(setErr(null, 'slot-err', picked ? '' : L('Välj en ledig tid.', 'Choose a free time.')));
    }
    const owner = $('#owner'), phone = $('#phone'), email = $('#email'), dog = $('#dog'), consent = $('#consent');
    results.push(setErr(owner, 'owner-err', owner.value.trim().length > 1 ? '' : L('Skriv ditt namn.', 'Enter your name.')));
    results.push(setErr(phone, 'phone-err', /^[+\d][\d\s-]{6,}$/.test(phone.value.trim()) ? '' : L('Skriv ett telefonnummer, t.ex. 070-123 45 67.', 'Enter a phone number, e.g. +46 70 123 45 67.')));
    results.push(setErr(email, 'email-err', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : L('Skriv en e-postadress, t.ex. namn@exempel.se.', 'Enter an email address, e.g. name@example.com.')));
    results.push(setErr(dog, 'dog-err', dog.value.trim() ? '' : L('Skriv hundens namn.', "Enter your dog's name.")));
    results.push(setErr(consent, 'consent-err', consent.checked ? '' : L('Kryssa i rutan så att vi får spara uppgifterna.', 'Tick the box so we may store your details.')));
    return results.every(Boolean);
  };

  // Sparade bokningar (bara i den här webbläsaren, för demo). Samma nyckel på båda språken.
  const KEY = 'tassbo-bokningar';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* lagring kan vara avstängd */ } };
  let bookings = load();

  const fmtDate = (s) => parseLocal(s).toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' });
  // Namnet visas på aktuellt språk via tjänstens id (äldre bokningar har bara ett sparat namn)
  const itemName = (b) => { const it = b.id && findItem(b.id); return it ? t(it.name) : b.name; };
  const when = (b) => fmtDate(b.date) + (b.slot ? L(' kl ', ' at ') + clock(b.slot.replace('.', ':')) : '');

  const renderMine = () => {
    $('#myBookings').hidden = bookings.length === 0;
    $('#myList').innerHTML = bookings.map((b, i) => `
      <li><span><strong>${esc(itemName(b))}</strong> ${L('för', 'for')} ${esc(b.dog)}<br>${esc(when(b))}</span>
      <button type="button" data-cancel="${i}">${L('Avboka', 'Cancel')}<span class="vh"> ${esc(itemName(b))}, ${esc(b.dog)}</span></button></li>`).join('');
  };
  $('#myList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cancel]');
    if (!b) return;
    bookings.splice(Number(b.dataset.cancel), 1);
    save(bookings); renderMine();
  });
  renderMine();

  const showDone = (box, html) => {
    box.hidden = false;
    box.innerHTML = html;
    box.focus();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const owner = $('#owner').value.trim();
    // Honeypot ifylld = troligen spam-robot: låtsas att allt gick bra, spara inget
    if ($('#bWebsite').value) {
      showDone($('#bookDone'), `<strong>${L('Tack!', 'Thanks!')}</strong>`);
      form.reset();
      return;
    }
    if (!validateBooking()) {
      const first = form.querySelector('[aria-invalid=true]') || form.querySelector('input[name=slot]:not(:disabled)');
      if (first) first.focus();
      return;
    }
    const slot = form.querySelector('input[name=slot]:checked');
    const b = { id: service.value, name: t(findItem(service.value).name), date: dateIn.value, slot: slot ? slot.value : '', dog: $('#dog').value.trim() };
    bookings.push(b); save(bookings); renderMine();

    showDone($('#bookDone'), L(
      `<strong>Tack, ${esc(owner)}!</strong><br>${esc(itemName(b))} för ${esc(b.dog)}, ${esc(when(b))}.<br>
       <em>(Demo: på den riktiga sajten skickas bokningen till dagiset och du får en bekräftelse via e-post. Här sparas den bara i din webbläsare.)</em>`,
      `<strong>Thanks, ${esc(owner)}!</strong><br>${esc(itemName(b))} for ${esc(b.dog)}, ${esc(when(b))}.<br>
       <em>(Demo: on the real site your booking is sent to the daycare and you get a confirmation email. Here it is only saved in your browser.)</em>`));
    form.reset(); renderSlots(); renderSum();
  });

  // ---------- Kontaktformulär ----------
  const cForm = $('#contactForm');
  cForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $('#cName'), m = $('#cMail'), x = $('#cMsg');
    if ($('#website').value) { // honeypot: låtsas lyckas, gör inget
      showDone($('#contactDone'), `<strong>${L('Tack!', 'Thanks!')}</strong>`);
      cForm.reset();
      return;
    }
    const ok = [
      setErr(n, 'cName-err', n.value.trim() ? '' : L('Skriv ditt namn.', 'Enter your name.')),
      setErr(m, 'cMail-err', m.value.trim().length > 5 ? '' : L('Skriv e-post eller telefon så att vi kan svara.', 'Enter an email or phone number so we can reply.')),
      setErr(x, 'cMsg-err', x.value.trim().length > 5 ? '' : L('Skriv ett kort meddelande.', 'Write a short message.'))
    ].every(Boolean);
    if (!ok) { cForm.querySelector('[aria-invalid=true]').focus(); return; }
    showDone($('#contactDone'), esc(L(
      `Tack, ${n.value.trim()}! (Demo: på den riktiga sajten går meddelandet till dagisets e-post och de svarar inom en arbetsdag.)`,
      `Thanks, ${n.value.trim()}! (Demo: on the real site your message goes to the daycare's inbox and they reply within one working day.)`)));
    cForm.reset();
  });
}
