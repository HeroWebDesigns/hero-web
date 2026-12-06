/* Hero Web – navigering, rörelse, casekarusell och kontaktformulär. Inga beroenden. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reduceMotion ? 0 : ms));
  const pad = (n) => String(n).padStart(2, "0");
  const IMG = "/assets/img/showcase/";

  // Rena adresser: /index.html blir /, /kontakt.html blir /kontakt. GitHub Pages serverar båda, men adressfältet ska visa den rena.
  const clean = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  if (clean !== location.pathname) history.replaceState(null, "", clean + location.search + location.hash);

  /* ------------------------------------------------------------------
     Casen i karusellen. Lägg till eller byt case här.
     ------------------------------------------------------------------ */
  const CASES = [
    {
      title: "Gedigen",
      industry: "Hantverkare",
      path: "hantverkare",
      option: "Gedigen",
      phone: "hantverk-mobil.jpg",
      slides: [
        { img: "hantverk-start.jpg", page: "startsida", kicker: "Startsida", heading: "Hantverk som håller. Priser som håller.", text: "Heron säger direkt vad kunden får: fast pris, ROT-avdrag och en knapp för att begära offert." },
        { img: "hantverk-start-tjanster.jpg", page: "startsida", kicker: "Startsida · tjänster", heading: "Fyra yrken. Ett nummer att ringa.", text: "Tjänsterna visas som kort med bild, så att besökaren hittar rätt på några sekunder." },
        { img: "hantverk-tjanster.jpg", page: "tjänster", kicker: "Tjänster", heading: "Tjänster för bilen, huset och hemmet.", text: "Varje tjänsteområde får egen plats, med ROT-exempel och svar på vanliga frågor." },
        { img: "hantverk-kontakt.jpg", page: "kontakt", kicker: "Kontakt", heading: "Hör av dig. Vi svarar med ett fast pris.", text: "Offertformulär, öppettider och kontaktvägar samlade på en och samma sida." },
      ],
    },
    {
      title: "Verkstaden",
      industry: "Bilverkstad och däckfirma",
      path: "bilverkstad",
      option: "Verkstaden",
      phone: "verkstaden-mobil.jpg",
      slides: [
        { img: "verkstaden-start.jpg", page: "startsida", kicker: "Startsida", heading: "Verkstad och däck under samma tak.", text: "Ljus och luftig startsida med tydlig bokningsknapp, telefonnummer och öppettider direkt i heron." },
        { img: "verkstaden-tjanster.jpg", page: "tjänster", kicker: "Tjänster", heading: "Allt bilen behöver. På ett ställe.", text: "Åtta tjänster med filter. Varje tjänst visar vad som ingår, pris och en egen bokningsknapp." },
        { img: "verkstaden-dackhotell.jpg", page: "tjänster", kicker: "Däckhotell", heading: "Välj det paket som passar dig.", text: "Däckhotellet i tre paket som är lätta att jämföra, följt av prislista och vanliga frågor." },
        { img: "verkstaden-om.jpg", page: "om oss", kicker: "Om oss", heading: "En verkstad där du får raka besked.", text: "Historia, nyckeltal, arbetssätt och laget, så att kunden vet vem som tar hand om bilen." },
        { img: "verkstaden-kontakt.jpg", page: "kontakt", kicker: "Kontakt", heading: "Boka tid eller ställ en fråga.", text: "Bokningsformulär med registreringsnummer och önskad dag, bredvid telefon, adress och öppettider." },
      ],
    },
    {
      title: "Bistro",
      industry: "Restaurang och café",
      path: "bistro",
      option: "Bistro",
      phone: "bistro-mobil.jpg",
      slides: [
        { img: "bistro-start.jpg", page: "startsida", kicker: "Startsida", heading: "God mat, levande ljus och gott om tid.", text: "Stämningsfull startsida med stora bilder, öppettider direkt i heron och en tydlig knapp för att boka bord." },
        { img: "bistro-start-meny.jpg", page: "startsida", kicker: "Startsida · ur menyn", heading: "Det vi lagar just nu.", text: "Ett urval rätter med bild och pris lockar besökaren vidare till hela menyn." },
        { img: "bistro-meny.jpg", page: "meny", kicker: "Meny", heading: "Mat efter säsong, lagad från grunden.", text: "Lunch, förrätter, varmrätter, dessert och dryck, med snabbval överst och märkning för vegetariskt och glutenfritt." },
        { img: "bistro-boka.jpg", page: "boka bord", kicker: "Boka bord", heading: "Välj dag och tid, så dukar vi upp.", text: "Gästen ser lediga tider direkt, bokar på några klick och får en bekräftelse. Personalen ser dagens bokningar i en egen vy." },
        { img: "bistro-om.jpg", page: "om oss", kicker: "Om oss", heading: "En krog som känns som hemma.", text: "Köket, lokalen och vägen hit, med karta och öppettider." },
      ],
    },
  ];

  /* ------------------------------------------------------------------
     Navigering
     ------------------------------------------------------------------ */
  const nav = $("[data-nav]");
  if (nav) {
    const alwaysSolid = nav.classList.contains("nav--solid");
    const HIDE_AFTER = 120;  // px från toppen innan menyraden får åka upp
    const DOWN = 36;         // px nedåt i sträck innan den åker upp
    const UP = 10;           // px uppåt i sträck innan den kommer tillbaka
    let lastY = window.scrollY;
    let turnY = lastY;       // där scrollen senast bytte riktning
    let direction = 0;

    const onScroll = () => {
      // Klampa värdet så att gummibandseffekten i mobilen inte räknas som scroll.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
      if (!alwaysSolid) nav.classList.toggle("is-solid", y > 24);
      if (y === lastY) return;

      const d = y > lastY ? 1 : -1;
      if (d !== direction) { direction = d; turnY = lastY; }
      lastY = y;

      if (nav.classList.contains("is-open") || nav.contains(document.activeElement)) { nav.classList.remove("is-hidden"); return; }
      if (y < HIDE_AFTER || (d < 0 && turnY - y > UP)) nav.classList.remove("is-hidden");
      else if (d > 0 && y - turnY > DOWN) nav.classList.add("is-hidden");
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    // Den som tabbar in i menyraden ska alltid se den.
    nav.addEventListener("focusin", () => nav.classList.remove("is-hidden"));

    const toggle = $("[data-nav-toggle]", nav);
    if (toggle) {
      const label = $(".sr-only", toggle);
      const behind = $$("main, footer");
      const mobile = matchMedia("(max-width: 68rem)");
      const setOpen = (open) => {
        nav.classList.toggle("is-open", open);
        if (open) nav.classList.remove("is-hidden");
        toggle.setAttribute("aria-expanded", String(open));
        if (label) label.textContent = open ? "Stäng menyn" : "Meny";
        // Helskärmsmenyn: lås sidan bakom och håll fokus i menyn.
        document.documentElement.classList.toggle("menu-open", open);
        behind.forEach((el) => { el.inert = open; });
      };
      toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
      nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
      addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); } });
      mobile.addEventListener("change", (e) => { if (!e.matches && nav.classList.contains("is-open")) setOpen(false); });
    }
  }

  /* ------------------------------------------------------------------
     Infasning vid scroll
     ------------------------------------------------------------------ */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ------------------------------------------------------------------
     Parallax: lagren flyttar sig olika mycket när man scrollar
     ------------------------------------------------------------------ */
  const scene = $("[data-scene]");
  const heroGrid = $(".hero__grid");
  const parallaxEls = $$("[data-parallax]").map((el) => ({ el, factor: parseFloat(el.dataset.parallax) || 0 }));
  let scrollDirty = true;

  addEventListener("scroll", () => { scrollDirty = true; }, { passive: true });
  addEventListener("resize", () => { scrollDirty = true; });

  function updateParallax() {
    if (reduceMotion || !scrollDirty) return;
    scrollDirty = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (scene && y < vh * 1.5) {
      scene.style.setProperty("--sy", `${(y * 0.3).toFixed(1)}px`);
      if (heroGrid) heroGrid.style.setProperty("--sy", `${(y * 0.2).toFixed(1)}px`);
    }
    for (const { el, factor } of parallaxEls) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const offset = (r.top + r.height / 2 - vh / 2) * factor;
      el.style.setProperty("--sy", `${offset.toFixed(1)}px`);
      el.style.setProperty("--py", `${offset.toFixed(1)}px`);
    }
  }

  /* ------------------------------------------------------------------
     Heron följer muspekaren, som karusellen: webbläsaren lutar sig mot pekaren,
     och mobilen och brickorna glider åt andra hållet, olika mycket (--md i CSS).
     ------------------------------------------------------------------ */
  const heroSection = $("[data-hero]");
  const heroMouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let tickHero = () => {};
  if (scene && heroSection && !reduceMotion && matchMedia("(pointer: fine)").matches) {
    heroSection.addEventListener("pointermove", (e) => {
      const r = heroSection.getBoundingClientRect();
      heroMouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      heroMouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    heroSection.addEventListener("pointerleave", () => { heroMouse.tx = 0; heroMouse.ty = 0; });
    tickHero = () => {
      if (Math.abs(heroMouse.tx - heroMouse.x) < 0.001 && Math.abs(heroMouse.ty - heroMouse.y) < 0.001) return;
      heroMouse.x += (heroMouse.tx - heroMouse.x) * 0.08;
      heroMouse.y += (heroMouse.ty - heroMouse.y) * 0.08;
      scene.style.setProperty("--mx", heroMouse.x.toFixed(3));
      scene.style.setProperty("--my", heroMouse.y.toFixed(3));
    };
  }

  /* ------------------------------------------------------------------
     Casekarusell
     Förloppslinjen är en vanlig webbanimation. När den är klar byts bilden,
     så linjen och bildbytet kan aldrig komma i otakt.
     ------------------------------------------------------------------ */
  const stage = $("[data-showcase]");
  let tickShowcase = () => {};

  if (stage) {
    const SLIDE_MS = 5600;
    const COLS = 15, ROWS = 9, STEP = 12, CELL_MS = 520, OUT_MS = 360; // bikakan: 15 kolumner och 9 rader täcker en skärm i 16:10
    const el = {
      img: $("[data-sc-img]", stage), pixels: $("[data-sc-pixels]", stage), url: $("[data-sc-url]", stage),
      media: $(".stage__media", stage), phone: $("[data-sc-phone]", stage), phoneImg: $("[data-sc-phone-img]", stage), tilt: $("[data-sc-tilt]", stage),
      panel: $("[data-sc-panel]", stage), caseNo: $("[data-sc-case-no]", stage), industry: $("[data-sc-industry]", stage),
      title: $("[data-sc-title]", stage), kicker: $("[data-sc-kicker]", stage), heading: $("[data-sc-heading]", stage),
      text: $("[data-sc-text]", stage), count: $("[data-sc-count]", stage), bars: $("[data-sc-bars]", stage),
      cta: $("[data-sc-cta]", stage), ghost: $("[data-sc-ghost]", stage),
      tabs: $$("[data-sc-cases] .case-tab"), prev: $("[data-sc-prev]"), next: $("[data-sc-next]"), toggle: $("[data-sc-toggle]"),
    };
    // c, s = det som visas. target = dit vi är på väg (så att flera snabba klick räknas rätt).
    const state = { c: 0, s: 0, target: { c: 0, s: 0 }, busy: false, covering: false, queued: null, userPaused: reduceMotion, inView: false, coverMs: 0, pattern: 0 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let timers = [];

    // Hexagonridån: varannan kolumn ligger en halv hexagon längre ned, som i en bikaka
    el.pixels.style.setProperty("--cols", COLS);
    const cells = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement("i");
        cell.style.setProperty("--c", c);
        cell.style.setProperty("--r", r);
        cell.style.setProperty("--o", c % 2);
        el.pixels.appendChild(cell);
        cells.push({ cell, r, c });
      }
    }
    const PATTERNS = [
      (r, c) => r + c,                                                     // diagonal våg
      (r, c) => Math.hypot(r - (ROWS - 1) / 2, c - (COLS - 1) / 2) * 1.6,  // från mitten
      (r, c) => c + (r % 2) * 2,                                           // kolumner från vänster
      (r, c) => (ROWS - 1 - r) + (COLS - 1 - c),                           // diagonal från andra hållet
    ];
    function setPattern() {
      const fn = PATTERNS[state.pattern++ % PATTERNS.length];
      let max = 0;
      for (const { cell, r, c } of cells) {
        const d = Math.round(fn(r, c) * STEP + Math.random() * 40);
        max = Math.max(max, d);
        cell.style.setProperty("--d", `${d}ms`);
      }
      state.coverMs = max + CELL_MS;
    }
    const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    // Laddar och packar upp bilden i förväg, så att den inte fryser animationen när den visas
    function preload(src) {
      return new Promise((resolve) => {
        const image = new Image();
        image.decoding = "async";
        image.src = src;
        image.decode().then(resolve, resolve);
        setTimeout(resolve, 1500);
      });
    }

    // Väntar tills en bild i sidan är laddad och uppackad, högst 3 sekunder
    const decoded = (image) => Promise.race([image.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 3000))]);

    // Ger texten under skärmdumpen plats för den längsta bilden, så att mallknapparna under karusellen inte flyttar sig
    function reserveSlideHeight() {
      el.panel.style.removeProperty("--panel-min");
      if (!matchMedia("(max-width: 68rem)").matches) return;
      const probe = el.panel.cloneNode(true);
      probe.removeAttribute("data-sc-panel");
      probe.setAttribute("aria-hidden", "true");
      probe.classList.remove("is-out", "is-pre");
      Object.assign(probe.style, { position: "absolute", visibility: "hidden", pointerEvents: "none", left: "0", top: "0", width: `${el.panel.getBoundingClientRect().width}px` });
      stage.appendChild(probe);
      const set = (sel, text) => { const node = $(sel, probe); if (node) node.textContent = text; };
      let max = 0;
      for (const item of CASES) {
        set("[data-sc-industry]", item.industry);
        set("[data-sc-title]", item.title);
        for (const slide of item.slides) {
          set("[data-sc-kicker]", slide.kicker);
          set("[data-sc-heading]", slide.heading);
          set("[data-sc-text]", slide.text);
          max = Math.max(max, probe.getBoundingClientRect().height);
        }
      }
      probe.remove();
      el.panel.style.setProperty("--panel-min", `${Math.ceil(max)}px`);
    }

    const barEls = () => $$(".bar", el.bars);

    function buildBars() {
      const slides = CASES[state.c].slides;
      el.bars.innerHTML = "";
      slides.forEach((slide, i) => {
        const bar = document.createElement("button");
        bar.type = "button";
        bar.className = "bar";
        bar.setAttribute("aria-label", `Bild ${i + 1} av ${slides.length}: ${slide.kicker}`);
        bar.appendChild(document.createElement("i"));
        bar.addEventListener("click", () => go(state.c, i, true));
        el.bars.appendChild(bar);
      });
    }

    /* ---- Tidtagning och förloppslinjer ---- */
    const shouldPlay = () => !state.userPaused && state.inView && !state.covering && !document.hidden;

    function syncPlay() {
      for (const anim of timers) {
        if (anim.playState === "finished") continue;
        if (shouldPlay()) { anim.play(); continue; }
        anim.pause();
        anim.currentTime = anim.currentTime; // gör pausen omedelbar, annars väntar den på nästa bildruta
      }
    }

    function stopTimer() {
      timers.forEach((anim) => anim.cancel());
      timers = [];
    }

    // Linjerna i vila: klara bilder är fyllda, kommande är tomma.
    function paintStatic() {
      const n = CASES[state.c].slides.length;
      barEls().forEach((bar, i) => {
        bar.style.setProperty("--p", i < state.s ? 1 : 0);
        if (i === state.s) bar.setAttribute("aria-current", "true"); else bar.removeAttribute("aria-current");
      });
      el.tabs.forEach((tab, i) => $(".case-tab__progress", tab).style.setProperty("--p", i === state.c ? (state.s / n).toFixed(4) : 0));
    }

    function startTimer() {
      stopTimer();
      paintStatic();
      const n = CASES[state.c].slides.length;
      const options = { duration: SLIDE_MS, easing: "linear", fill: "forwards" };
      const line = $("i", barEls()[state.s]).animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], options);
      const tab = $(".case-tab__progress", el.tabs[state.c]).animate(
        [{ transform: `scaleX(${state.s / n})` }, { transform: `scaleX(${(state.s + 1) / n})` }], options);
      line.onfinish = () => step(1, false);
      timers = [line, tab];
      syncPlay();
    }

    function render(withImage = true) {
      const item = CASES[state.c];
      const slide = item.slides[state.s];
      if (withImage) el.img.src = IMG + slide.img;
      el.img.alt = `${item.title}: ${slide.kicker.toLowerCase()}`;
      el.url.textContent = `${item.path} / ${slide.page}`;
      el.phoneImg.src = IMG + item.phone;
      el.caseNo.textContent = pad(state.c + 1);
      el.ghost.textContent = pad(state.c + 1);
      el.industry.textContent = item.industry;
      el.title.textContent = item.title;
      el.kicker.textContent = slide.kicker;
      el.heading.textContent = slide.heading;
      el.text.textContent = slide.text;
      el.count.textContent = `${pad(state.s + 1)} / ${pad(item.slides.length)}`;
      el.cta.href = `/kontakt?hemsida=${encodeURIComponent(item.option)}`;
      el.tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === state.c)));
    }

    async function go(c, s, manual = false) {
      state.target = { c, s };
      if (state.busy) { state.queued = [c, s, manual]; return; }
      if (c === state.c && s === state.s) { startTimer(); return; }
      state.busy = true;
      state.covering = true;
      syncPlay(); // linjen står still under bytet
      const caseChanged = c !== state.c;
      const next = IMG + CASES[c].slides[s].img;
      const ready = Promise.all([preload(next), caseChanged ? preload(IMG + CASES[c].phone) : null]);

      // 1. Texten glider ut (och mobilen, när hemsidan byts) medan nästa bild laddas
      el.panel.classList.add("is-out");
      stage.classList.toggle("is-switching", caseChanged);
      if (caseChanged) el.phone.classList.add("is-out");
      // Hexagonerna får nästa bild redan nu, medan de fortfarande är osynliga, så att svepet inte hackar när det startar
      setPattern();
      await ready;
      el.pixels.style.setProperty("--next", `url("${next}")`);
      await Promise.all([wait(OUT_MS), nextFrame()]);

      // 2. Hexagonerna växer fram med den nya skärmdumpen i sig, ovanpå den gamla.
      //    Det blir aldrig ett mörkt mellanläge, så det blinkar inte. Texten glider upp samtidigt.
      stopTimer();
      state.c = c; state.s = s;
      if (caseChanged) buildBars();
      render(false);
      el.panel.setAttribute("aria-live", manual ? "polite" : "off");
      el.panel.classList.remove("is-out");
      el.panel.classList.add("is-pre");
      void el.panel.offsetHeight;
      el.panel.classList.remove("is-pre");
      el.pixels.classList.add("is-wipe");
      await wait(state.coverMs);

      // 3. Den riktiga bilden tar över. Hexagonerna visar exakt samma sak, så de kan försvinna direkt utan att det syns.
      el.img.src = next;
      await decoded(el.img);
      await nextFrame();
      el.pixels.classList.add("is-instant");
      el.pixels.classList.remove("is-wipe");
      void el.pixels.offsetHeight;
      el.pixels.classList.remove("is-instant");
      if (caseChanged) {
        // Mobilen kommer tillbaka först när dess bild är laddad, annars syns en tom ram
        const shownCase = c;
        el.phoneImg.decode().catch(() => {}).then(() => { if (state.c === shownCase) el.phone.classList.remove("is-out"); });
      }
      stage.classList.remove("is-switching");
      state.covering = false;
      startTimer();

      state.busy = false;
      const queued = state.queued;
      state.queued = null;
      if (queued && (queued[0] !== state.c || queued[1] !== state.s)) go(...queued);
    }

    // Ett steg framåt eller bakåt, räknat från dit vi är på väg.
    function step(direction, manual) {
      let { c, s } = state.target;
      s += direction;
      if (s >= CASES[c].slides.length) { c = (c + 1) % CASES.length; s = 0; }
      else if (s < 0) { c = (c + CASES.length - 1) % CASES.length; s = CASES[c].slides.length - 1; }
      go(c, s, manual);
    }

    function setPaused(paused) {
      state.userPaused = paused;
      el.toggle.setAttribute("aria-label", paused ? "Starta bildspelet" : "Pausa bildspelet");
      $("use", el.toggle).setAttribute("href", paused ? "#play" : "#pause");
      syncPlay();
    }

    el.next.addEventListener("click", () => step(1, true));
    el.prev.addEventListener("click", () => step(-1, true));
    el.toggle.addEventListener("click", () => setPaused(!state.userPaused));
    el.tabs.forEach((tab, i) => tab.addEventListener("click", () => go(i, 0, true)));
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") step(1, true);
      if (e.key === "ArrowLeft") step(-1, true);
    });
    document.addEventListener("visibilitychange", syncPlay);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => { state.inView = entry.isIntersecting; syncPlay(); }, { threshold: 0.2 }).observe(el.media);
    } else {
      state.inView = true;
    }

    // Skärmdumpen lutar sig lite mot muspekaren
    if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
      stage.addEventListener("pointermove", (e) => {
        const r = stage.getBoundingClientRect();
        tilt.tx = ((e.clientX - r.left) / r.width - 0.5) * 5;
        tilt.ty = ((e.clientY - r.top) / r.height - 0.5) * -4;
      });
      stage.addEventListener("pointerleave", () => { tilt.tx = 0; tilt.ty = 0; });
      tickShowcase = () => {
        tilt.x += (tilt.tx - tilt.x) * 0.08;
        tilt.y += (tilt.ty - tilt.y) * 0.08;
        el.tilt.style.setProperty("--tx", tilt.x.toFixed(3));
        el.tilt.style.setProperty("--ty", tilt.y.toFixed(3));
      };
    }

    buildBars();
    render();
    reserveSlideHeight();
    document.fonts?.ready.then(reserveSlideHeight);
    let resizeTimer = 0;
    addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(reserveSlideHeight, 150); });
    setPaused(state.userPaused);
    startTimer();
    // Ladda resten av bilderna i lugn och ro
    addEventListener("load", () => setTimeout(() => CASES.forEach((item) => { preload(IMG + item.phone); item.slides.forEach((slide) => preload(IMG + slide.img)); }), 800));
  }

  /* ------------------------------------------------------------------
     En gemensam animationsloop för parallax och lutning
     ------------------------------------------------------------------ */
  function frame() {
    updateParallax();
    tickHero();
    tickShowcase();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ------------------------------------------------------------------
     Kontaktformulär
     Mottagare ställs in på <form> i kontakt.html:
       data-endpoint    Web3Forms (https://api.web3forms.com/submit), som mejlar förfrågan vidare
       data-access-key  Web3Forms-nyckeln. Den är gjord för att ligga öppet i sidan.
       data-email       adress som används när ingen endpoint är satt: besökarens mejlprogram öppnas med allt ifyllt
     Web3Forms kräver hCaptcha (inställt i deras panel). Rutan ritas av web3forms.com/client/script.js
     och lägger svaret i fältet h-captcha-response.
     ------------------------------------------------------------------ */
  const form = $("[data-contact-form]");
  if (form) {
    const done = $("[data-form-done]");
    const doneText = $("[data-form-done-text]");
    const status = $("[data-form-status]");
    const submit = $('button[type="submit"]', form);
    const select = form.elements.hemsida;

    // Förvald hemsida från karusellens knapp: /kontakt?hemsida=...
    const wanted = new URLSearchParams(location.search).get("hemsida");
    if (wanted && select) {
      const match = [...select.options].find((option) => option.value === wanted);
      if (match) select.value = wanted;
    }

    const RULES = [
      { name: "namn", test: (v) => v.trim().length > 1, message: "Skriv ditt namn." },
      { name: "epost", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), message: "Skriv en giltig e-postadress, till exempel namn@foretag.se." },
      { name: "meddelande", test: (v) => v.trim().length > 4, message: "Berätta kort vad ni behöver hjälp med." },
    ];

    function setError(input, message) {
      const field = input.closest(".field");
      let error = $(".field__error", field);
      field.classList.toggle("has-error", Boolean(message));
      if (!message) { if (error) error.remove(); input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); return; }
      if (!error) {
        error = document.createElement("span");
        error.className = "field__error";
        error.id = `${input.id}-fel`;
        field.appendChild(error);
      }
      error.textContent = message;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", error.id);
    }

    function validate() {
      let firstInvalid = null;
      for (const rule of RULES) {
        const input = form.elements[rule.name];
        const ok = rule.test(input.value);
        setError(input, ok ? "" : rule.message);
        if (!ok && !firstInvalid) firstInvalid = input;
      }
      const consent = form.elements.samtycke;
      consent.closest(".check").classList.toggle("has-error", !consent.checked);
      if (!consent.checked && !firstInvalid) firstInvalid = consent;
      return firstInvalid;
    }

    RULES.forEach((rule) => form.elements[rule.name].addEventListener("input", (e) => {
      if (e.target.closest(".field").classList.contains("has-error") && rule.test(e.target.value)) setError(e.target, "");
    }));

    function collect() {
      const data = new FormData(form);
      return {
        namn: data.get("namn").trim(),
        foretag: data.get("foretag").trim(),
        epost: data.get("epost").trim(),
        telefon: data.get("telefon").trim(),
        tjanster: data.getAll("tjanst"),
        hemsida: data.get("hemsida"),
        meddelande: data.get("meddelande").trim(),
      };
    }

    function asText(d) {
      return [
        `Namn: ${d.namn}`,
        `Företag: ${d.foretag || "-"}`,
        `E-post: ${d.epost}`,
        `Telefon: ${d.telefon || "-"}`,
        `Vill ha hjälp med: ${d.tjanster.join(", ") || "-"}`,
        `Hemsida: ${d.hemsida}`,
        "",
        d.meddelande,
      ].join("\n");
    }

    function showDone(message) {
      form.hidden = true;
      doneText.textContent = message;
      done.hidden = false;
      done.focus();
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.hidden = true;
      const invalid = validate();
      if (invalid) { invalid.focus(); return; }
      if (form.elements.webbplats.value) { showDone("Vi hör av oss så snart vi kan."); return; } // spamfälla

      const data = collect();
      const subject = `Förfrågan från ${data.namn}${data.foretag ? `, ${data.foretag}` : ""}`;
      const endpoint = form.dataset.endpoint;
      const email = form.dataset.email;

      if (!endpoint) {
        location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(asText(data))}`;
        showDone("Ditt mejlprogram öppnas med förfrågan ifylld. Skicka mejlet, så hör vi av oss så snart vi kan.");
        return;
      }

      const captcha = form.elements["h-captcha-response"];
      if (!captcha || !captcha.value) {
        status.hidden = false;
        status.textContent = "Bekräfta att du inte är en robot genom att klicka i rutan ovanför.";
        return;
      }

      // Skickas som JSON: då läser Web3Forms å, ä och ö som UTF-8, både i fältnamn och i ämnesraden.
      const payload = {
        access_key: form.dataset.accessKey,
        subject,
        from_name: "Hero Web, kontaktformuläret",
        replyto: data.epost,
        "Namn": data.namn,
        "Företag": data.foretag || "-",
        "E-post": data.epost,
        "Telefon": data.telefon || "-",
        "Vill ha hjälp med": data.tjanster.join(", ") || "-",
        "Hemsida": data.hemsida,
        "Meddelande": data.meddelande,
        "h-captcha-response": captcha.value,
      };

      submit.disabled = true;
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success !== true) throw new Error(result.message || result.body?.message || String(response.status));
        showDone("Vi har fått din förfrågan och hör av oss så snart vi kan.");
      } catch (error) {
        console.error("Kontaktformuläret kunde inte skickas:", error.message);
        status.hidden = false;
        status.textContent = "Det gick inte att skicka just nu. Försök igen om en stund, eller mejla oss direkt.";
        if (window.hcaptcha) window.hcaptcha.reset(); // svaret från hCaptcha går bara att använda en gång
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
