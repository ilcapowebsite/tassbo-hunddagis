// Tassbo Hunddagis – all interaktivitet.
// Allt ligger inom { } så att variabelnamn inte krockar med andra skript.
{
  // ---------- Data (byt till kundens riktiga tjänster och priser) ----------
  const plans = [
    { id: 'provdag', name: 'Provdag', price: 0, unit: 'kr', per: '', tag: '',
      items: ['En kort dag för att lära känna oss', 'Vi bedömer om dagis passar hunden', 'Ingen bindning'] },
    { id: 'heltid', name: 'Heltid, 5 dagar', price: 4200, unit: 'kr', per: '/mån', tag: 'Populärast',
      items: ['Måndag–fredag', 'Två promenader per dag', 'Daglig bild i sms', 'Uppsägning en månad'] },
    { id: 'deltid', name: 'Deltid, 3 dagar', price: 3100, unit: 'kr', per: '/mån', tag: '',
      items: ['Tre fasta veckodagar', 'Två promenader per dag', 'Daglig bild i sms'] },
    { id: 'enstaka', name: 'Enstaka dag', price: 395, unit: 'kr', per: '/dag', tag: '',
      items: ['För hundar som gått inskolning', 'Boka när det passar dig', 'Avboka senast dagen innan'] }
  ];

  const treatments = [
    { id: 'bad', name: 'Bad och fön', what: 'Schamponering, balsam, fön och utborstning', min: 60, price: 450 },
    { id: 'klipp', name: 'Klippning och trimning', what: 'Bad, klippning eller trimning efter ras och önskemål', min: 120, price: 850 },
    { id: 'klo', name: 'Kloklipp', what: 'Klor klipps och filas, tassarna kollas', min: 15, price: 150 },
    { id: 'tass', name: 'Tassvård', what: 'Klipp av päls mellan trampdynorna och tassbalsam', min: 30, price: 250 },
    { id: 'tand', name: 'Tandborstning', what: 'Borstning med hundtandkräm och koll av tandköttet', min: 15, price: 120 },
    { id: 'massage', name: 'Hundmassage', what: 'Lugn massage av muskler, bra för aktiva och äldre hundar', min: 45, price: 495 }
  ];

  const pics = [
    { src: 'images/galleri-1.svg', cap: 'Lek i hagen' },
    { src: 'images/galleri-2.svg', cap: 'Morgonpromenad i skogen' },
    { src: 'images/galleri-3.svg', cap: 'Vilostund efter lunch' },
    { src: 'images/galleri-4.svg', cap: 'Bad och fön' },
    { src: 'images/galleri-5.svg', cap: 'Valpgruppen tränar' },
    { src: 'images/galleri-6.svg', cap: 'Promenad längs vattnet' }
  ];

  const $ = (s) => document.querySelector(s);
  const kr = (n) => n === 0 ? 'Gratis' : n.toLocaleString('sv-SE') + ' kr';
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
    status.textContent = 'Öppet nu, till 18.00';
    status.classList.add('is-open');
  } else {
    status.textContent = 'Stängt nu · öppet vardagar 06.30–18.00';
  }
  $('#year').textContent = now.getFullYear();

  // ---------- Priskort och behandlingar ----------
  $('#planCards').innerHTML = plans.map((p) => `
    <article class="card${p.tag ? ' pop' : ''}">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
      <h3>${p.name}</h3>
      <p class="price">${kr(p.price)}<small>${p.per}</small></p>
      <ul>${p.items.map((i) => `<li>${i}</li>`).join('')}</ul>
      <a class="btn ${p.tag ? 'btn-main' : 'btn-ghost'}" href="#boka" data-pick="${p.id}">Boka ${p.name.toLowerCase()}</a>
    </article>`).join('');

  $('#treatRows').innerHTML = treatments.map((t) => `
    <tr>
      <td data-l="Behandling"><strong>${t.name}</strong></td>
      <td data-l="Ingår">${t.what}</td>
      <td data-l="Tid">${t.min} min</td>
      <td data-l="Pris från">${kr(t.price)}</td>
      <td><a class="btn btn-ghost" href="#boka" data-pick="${t.id}">Boka</a></td>
    </tr>`).join('');

  // ---------- Galleri med lightbox ----------
  const gal = $('#gallery');
  gal.innerHTML = pics.map((p, i) => `
    <li><button type="button" data-i="${i}" aria-label="Visa större: ${p.cap}">
      <img src="${p.src}" alt="${p.cap}" width="640" height="480" loading="lazy">
    </button><p>${p.cap}</p></li>`).join('');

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
    $('#lbImg').src = pics[cur].src;
    $('#lbImg').alt = pics[cur].cap;
    $('#lbCap').textContent = `${pics[cur].cap} (${cur + 1} av ${pics.length})`;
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
    '<option value="">Välj…</option>' +
    '<optgroup label="Hunddagis">' + plans.map((p) => `<option value="${p.id}">${p.name} – ${kr(p.price)}${p.per}</option>`).join('') + '</optgroup>' +
    '<optgroup label="Behandlingar">' + treatments.map((t) => `<option value="${t.id}">${t.name} – från ${kr(t.price)}</option>`).join('') + '</optgroup>';

  const findItem = (id) => plans.find((p) => p.id === id) || treatments.find((t) => t.id === id);
  const isTreat = (id) => treatments.some((t) => t.id === id);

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
  const times = ['09.00', '10.00', '11.00', '13.00', '14.00', '15.00'];

  const renderSlots = () => {
    const id = service.value;
    if (!isTreat(id) || !dateIn.value) { slotsWrap.hidden = true; slotsBox.innerHTML = ''; return; }
    slotsWrap.hidden = false;
    slotsBox.innerHTML = times.map((t) => {
      const busy = taken(dateIn.value, t);
      return `<label><input type="radio" name="slot" value="${t}"${busy ? ' disabled' : ''}><span>${t}${busy ? '<span class="vh"> (upptagen)</span>' : ''}</span></label>`;
    }).join('');
  };

  const renderSum = () => {
    const it = findItem(service.value);
    $('#priceSum').textContent = it ? `Pris: ${isTreat(service.value) ? 'från ' : ''}${kr(it.price)}${it.per || ''}` : '';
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
    results.push(setErr(service, 'service-err', service.value ? '' : 'Välj vad du vill boka.'));
    let dMsg = '';
    if (!dateIn.value) dMsg = 'Välj ett datum.';
    else {
      const d = parseLocal(dateIn.value);
      if (d < tomorrow) dMsg = 'Välj ett datum från och med i morgon.';
      else if (d > maxD) dMsg = 'Vi tar bokningar upp till tre månader framåt.';
      else if (d.getDay() === 0 || d.getDay() === 6) dMsg = 'Vi har stängt på helger. Välj en vardag.';
    }
    results.push(setErr(dateIn, 'date-err', dMsg));
    if (isTreat(service.value) && !dMsg) {
      const picked = form.querySelector('input[name=slot]:checked');
      results.push(setErr(null, 'slot-err', picked ? '' : 'Välj en ledig tid.'));
    }
    const owner = $('#owner'), phone = $('#phone'), email = $('#email'), dog = $('#dog'), consent = $('#consent');
    results.push(setErr(owner, 'owner-err', owner.value.trim().length > 1 ? '' : 'Skriv ditt namn.'));
    results.push(setErr(phone, 'phone-err', /^[+\d][\d\s-]{6,}$/.test(phone.value.trim()) ? '' : 'Skriv ett telefonnummer, t.ex. 070-123 45 67.'));
    results.push(setErr(email, 'email-err', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Skriv en e-postadress, t.ex. namn@exempel.se.'));
    results.push(setErr(dog, 'dog-err', dog.value.trim() ? '' : 'Skriv hundens namn.'));
    results.push(setErr(consent, 'consent-err', consent.checked ? '' : 'Kryssa i rutan så att vi får spara uppgifterna.'));
    return results.every(Boolean);
  };

  // Sparade bokningar (bara i den här webbläsaren, för demo)
  const KEY = 'tassbo-bokningar';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* lagring kan vara avstängd */ } };
  let bookings = load();

  const fmtDate = (s) => parseLocal(s).toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });

  const renderMine = () => {
    $('#myBookings').hidden = bookings.length === 0;
    $('#myList').innerHTML = bookings.map((b, i) => `
      <li><span><strong>${esc(b.name)}</strong> för ${esc(b.dog)}<br>${esc(fmtDate(b.date))}${b.slot ? ' kl ' + esc(b.slot) : ''}</span>
      <button type="button" data-cancel="${i}">Avboka</button></li>`).join('');
  };
  $('#myList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cancel]');
    if (!b) return;
    bookings.splice(Number(b.dataset.cancel), 1);
    save(bookings); renderMine();
  });
  renderMine();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateBooking()) {
      const first = form.querySelector('[aria-invalid=true]') || form.querySelector('input[name=slot]:not(:disabled)');
      if (first) first.focus();
      return;
    }
    const it = findItem(service.value);
    const slot = form.querySelector('input[name=slot]:checked');
    const b = { name: it.name, date: dateIn.value, slot: slot ? slot.value : '', dog: $('#dog').value.trim() };
    bookings.push(b); save(bookings); renderMine();

    const done = $('#bookDone');
    done.hidden = false;
    done.innerHTML = `<strong>Tack! Vi har tagit emot din förfrågan.</strong><br>
      ${esc(b.name)} för ${esc(b.dog)}, ${esc(fmtDate(b.date))}${b.slot ? ' kl ' + esc(b.slot) : ''}.<br>
      Vi återkommer inom en arbetsdag för att bekräfta. <em>(Demo: inget skickades.)</em>`;
    done.focus();
    form.reset(); renderSlots(); renderSum();
  });

  // ---------- Kontaktformulär ----------
  const cForm = $('#contactForm');
  cForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('#website').value) return; // honeypot ifylld = troligen spam-robot
    const n = $('#cName'), m = $('#cMail'), t = $('#cMsg');
    const ok = [
      setErr(n, 'cName-err', n.value.trim() ? '' : 'Skriv ditt namn.'),
      setErr(m, 'cMail-err', m.value.trim().length > 5 ? '' : 'Skriv e-post eller telefon så att vi kan svara.'),
      setErr(t, 'cMsg-err', t.value.trim().length > 5 ? '' : 'Skriv ett kort meddelande.')
    ].every(Boolean);
    if (!ok) { cForm.querySelector('[aria-invalid=true]').focus(); return; }
    const done = $('#contactDone');
    done.hidden = false;
    done.textContent = `Tack ${n.value.trim()}! I den riktiga sajten går meddelandet till dagisets e-post och de svarar inom en arbetsdag. (Demo: inget skickades.)`;
    done.focus();
    cForm.reset();
  });
}
