(() => {
  "use strict";
  const DB = window.NAVON_CONTENT;
  const page = document.body.dataset.page || "home";
  const names = {
    en: {
      home: "Home",
      about: "About us",
      companies: "For companies",
      insights: "Blog & insights",
      holdings: "Navon Holdings",
      foundation: "Emilia Foundation",
      faq: "FAQ",
      contact: "Contact us",
      contactCta: "Contact our team",
      motto: "GLOBAL TALENT. STRONGER BUSINESSES.",
      language: "BOSANSKI",
    },
    bs: {
      home: "Početna",
      about: "O nama",
      companies: "Za poslodavce",
      insights: "Blog i savjeti",
      holdings: "Navon Holdings",
      foundation: "Fondacija Emilia",
      faq: "Česta pitanja",
      contact: "Kontakt",
      contactCta: "Kontaktirajte tim",
      motto: "GLOBALNI TALENTI. SNAŽNIJE FIRME.",
      language: "ENGLISH",
    },
  };
  const PHOTOS = {
    site: "https://images.unsplash.com/photo-1776827732814-5ee81b324615?auto=format&fit=crop&w=1800&q=86",
    scaffold:
      "https://images.unsplash.com/photo-1763281486056-9fd34c978a7d?auto=format&fit=crop&w=1500&q=84",
    crew: "https://images.unsplash.com/photo-1657728468483-f49bb49abd71?auto=format&fit=crop&w=1500&q=84",
    welder:
      "https://images.unsplash.com/photo-1745448797901-2a4c9d9af1c1?auto=format&fit=crop&w=1500&q=84",
  };
  const WORKER_MARKETS = [
  {
    en: "Romania",
    bs: "Rumunija",
    image: "https://images.unsplash.com/photo-1685631187864-4cd746147acc?auto=format&fit=crop&w=1100&q=84",
    alt: "Construction workers on site"
  },
  {
    en: "Bulgaria",
    bs: "Bugarska",
    image: "https://images.unsplash.com/photo-1770822662868-4a612845fcdd?auto=format&fit=crop&w=1100&q=84",
    alt: "Construction workers in safety vests"
  },
  {
    en: "Moldova",
    bs: "Moldavija",
    image: "https://images.unsplash.com/photo-1762073574572-31cf6d0ebba4?auto=format&fit=crop&w=1100&q=84",
    alt: "Construction worker at a building site"
  },
  {
    en: "Serbia",
    bs: "Srbija",
    image: "https://images.unsplash.com/photo-1760161306014-e2dcc13cbdf8?auto=format&fit=crop&w=1100&q=84",
    alt: "Construction workers wearing hard hats"
  },
  {
    en: "Turkey",
    bs: "Turska",
    image: "https://images.unsplash.com/photo-1763665814710-b0067b823603?auto=format&fit=crop&w=1100&q=84",
    alt: "Construction site with workers and crane"
  }
];
  const links = [
    ["home", "index.html"],
    ["about", "about.html"],
    ["companies", "for-companies.html"],
    ["insights", "blog-insights.html"],
    ["holdings", "navon-holdings.html"],
    ["foundation", "emilia-foundation.html"],
    ["faq", "faq.html"],
    ["contact", "contact.html"],
  ];
  let zoomFrames = [];
  let zoomTick = 0;
  let lang = localStorage.getItem("navon-language") || "bs";
  if (!DB[lang]) lang = "bs";
  const d = () => DB[lang][page];
  const $ = (s) => document.querySelector(s);
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  const arr = (xs, fn) => (xs || []).map(fn).join("");
  const button = (label, href, extra = "") =>
    `<a class="brand-btn ${extra}" href="${esc(href)}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
  const outline = (label, href) =>
    `<a class="outline-btn" href="${esc(href)}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
  const sectionHead = (kicker, title, desc = "") =>
    `<div class="max-w-3xl"><p class="eyebrow">${esc(kicker)}</p><h2 class="section-title mt-5">${esc(title)}</h2>${desc ? `<p class="lead mt-5">${esc(desc)}</p>` : ""}</div>`;
  const table = (head, rows) =>
    `<div class="table-wrap"><table class="content-table"><thead><tr>${arr(head, (x) => `<th>${esc(x)}</th>`)}</tr></thead><tbody>${arr(rows, (row) => `<tr>${arr(row, (cell) => `<td>${esc(cell)}</td>`)}</tr>`)}</tbody></table></div>`;
  const officeTable = (head, rows) =>
    `<div class="table-wrap"><table class="content-table"><thead><tr>${arr(head, (x) => `<th>${esc(x)}</th>`)}</tr></thead><tbody>${arr(rows, (row) => `<tr><td>${esc(row[0])}</td><td><a class="contact-link" href="tel:${esc(row[1].replace(/\s/g, ""))}">${esc(row[1])}</a></td><td><a class="contact-link" href="mailto:${esc(row[2])}">${esc(row[2])}</a></td></tr>`)}</tbody></table></div>`;
  const bullet = (items) =>
    `<ul class="bullet-list">${arr(items, (x) => `<li>${esc(x)}</li>`)}</ul>`;
  const header = () => {
    $("#site-header").innerHTML =
      `<div class="site-header fixed inset-x-0 top-0 z-50 text-white">
      <div class="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between gap-5 px-5 lg:px-10">
        <a href="index.html" class="flex shrink-0 items-center" aria-label="Navon Jobs home"><img src="assets/logo 2.png" alt="Navon Jobs Bosnia and Herzegovina" class="h-auto w-[140px] sm:w-[150px]"></a>
        <nav class="site-nav desktop-nav hidden items-center gap-5 xl:flex">${arr(links, ([key, url]) => `<a class="${page === key ? "active" : ""}" href="${url}">${esc(names[lang][key])}</a>`)}</nav>
        <div class="flex shrink-0 items-center gap-2">
          <button id="lang-switch" class="rounded-full border border-white/30 px-3 py-2 text-[9px] font-black tracking-widest hover:border-white hover:bg-white/10">${names[lang].language}</button>
          <a href="contact.html" class="brand-btn hidden sm:inline-flex">${esc(lang === "en" ? "Let’s talk" : "Razgovarajmo")} <span>↗</span></a>
          <button id="menu-toggle" class="grid h-10 w-10 place-items-center rounded-full border border-white/30 xl:hidden" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-menu"><span class="menu-glyph text-lg">☰</span></button>
        </div>
      </div>
      <div id="mobile-menu" class="mobile-menu border-t border-white/10 bg-[#0b1d33] px-5 pb-6 pt-4 xl:hidden" aria-hidden="true">
        <nav class="grid grid-cols-2 gap-x-5 gap-y-4">${arr(links, ([key, url]) => `<a class="text-xs font-extrabold uppercase tracking-wider ${page === key ? "text-white" : "text-white/60"}" href="${url}">${esc(names[lang][key])}</a>`)}</nav>
      </div>
    </div>`;
    $("#lang-switch").addEventListener("click", () => {
      lang = lang === "en" ? "bs" : "en";
      localStorage.setItem("navon-language", lang);
      renderAll();
    });
    const menu = $("#mobile-menu");
    const toggle = $("#menu-toggle");
    const setMenu = (open) => {
      menu.classList.toggle("open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation",
      );
      toggle.querySelector(".menu-glyph").textContent = open ? "×" : "☰";
    };
    toggle.addEventListener("click", () =>
      setMenu(!menu.classList.contains("open")),
    );
    menu
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (
        menu.classList.contains("open") &&
        !menu.contains(event.target) &&
        !toggle.contains(event.target)
      )
        setMenu(false);
    });
  };
  const footer = () => {
    $("#site-footer").innerHTML = `<footer class="bg-[#08182a] text-white">
      <div class="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:grid-cols-[1.1fr_1fr] lg:px-10">
        <div><a href="index.html"><img src="assets/logo.png" alt="Navon Jobs" class="w-[190px] brightness-0 invert"></a><p class="mt-5 text-[10px] font-black tracking-[.2em] text-white/45">${names[lang].motto}</p></div>
        <div class="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">${arr(links, ([key, url]) => `<a class="footer-link" href="${url}">${esc(names[lang][key])}</a>`)}</div>
      </div>
      <div class="border-t border-white/10"><div class="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-5 py-5 text-[10px] text-white/35 sm:flex-row lg:px-10"><span>© ${new Date().getFullYear()} NAVON JOBS BOSNIA AND HERZEGOVINA</span><span>${names[lang].motto}</span></div></div>
    </footer>`;
  };
  const hero = (obj, extra = "") => {
    const heroPhoto =
      {
        about: PHOTOS.crew,
        companies: PHOTOS.site,
        insights: PHOTOS.welder,
        holdings: PHOTOS.scaffold,
        foundation: PHOTOS.crew,
        faq: PHOTOS.site,
        contact: PHOTOS.scaffold,
      }[page] || PHOTOS.site;
    const imageAlt =
      lang === "en"
        ? "Construction professionals at work"
        : "Građevinski radnici na gradilištu";
    return `<section class="page-hero editorial-hero">
      <div class="hero-grid-overlay" aria-hidden="true"></div><div class="hero-orb hero-orb-one" aria-hidden="true"></div>
      <div class="hero-inner mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 pt-24 lg:grid-cols-[1.05fr_.75fr] lg:items-center lg:px-10 lg:pb-20">
        <div><div class="hero-kicker"><span class="hero-language">${lang === "en" ? "ENGLISH" : "BOSANSKI"}</span><span class="text-[10px] font-black uppercase tracking-[.22em] text-[#DB252B]">${esc(obj.eyebrow || "")}</span></div>
          <h1 class="display mt-6 max-w-4xl text-4xl font-extrabold leading-[1.07] tracking-[-.05em] text-white sm:text-6xl">${esc(obj.title)}</h1>
          ${obj.intro ? `<p class="mt-7 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">${esc(obj.intro)}</p>` : ""}${extra}
          <div class="hero-index-line"><span>0${links.findIndex(([key]) => key === page) + 1} / 08</span><span>${esc(lang === "en" ? "NAVON JOBS / BOSNIA & HERZEGOVINA" : "NAVON JOBS / BOSNA I HERCEGOVINA")}</span></div>
        </div>
        <figure class="hero-photo-frame zoom-frame" data-scroll-zoom><img src="${heroPhoto}" alt="${imageAlt}" loading="eager" fetchpriority="high"><figcaption><span>${esc(lang === "en" ? "PEOPLE MAKE PROGRESS" : "LJUDI POKREĆU NAPREDAK")}</span><b>↗</b></figcaption><span class="hero-photo-stamp">N / 19</span></figure>
      </div>
    </section>`;
  };
  const metricStrip = (metrics) =>
    `<section class="metric-strip border-b border-[var(--line)] bg-white"><div class="mx-auto grid max-w-[1440px] grid-cols-3 px-5 py-7 lg:px-10">${arr(metrics, (m, i) => `<div class="metric-cell ${i ? "border-l border-[var(--line)] pl-4 sm:pl-10" : ""}"><div class="metric-value display text-3xl font-extrabold text-[#1F73A4] sm:text-4xl" data-counter="${esc(m[0])}">${esc(m[0])}</div><p class="mt-2 max-w-[180px] text-[9px] font-extrabold uppercase leading-4 tracking-[.12em] text-[#607285] sm:text-[10px]">${esc(m[1])}</p></div>`)}</div></section>`;

  function renderHome(x) {
    const buttons =
      lang === "en"
        ? ["Send a request", "See our services", "Talk to our team"]
        : ["Pošaljite upit", "Pogledajte usluge", "Razgovarajte s timom"];
    const needPhotos = [PHOTOS.site, PHOTOS.welder, PHOTOS.crew];
    const needLabels =
      lang === "en"
        ? ["SPECIALISTS", "FULL TEAMS", "SEASONAL SUPPORT"]
        : ["STRUČNJACI", "CIJELI TIMOVI", "SEZONSKA PODRŠKA"];
    return `<section class="home-cinema">
      <video class="cinema-video" autoplay muted loop playsinline preload="metadata" poster="${PHOTOS.site}"><source src="video.mp4" type="video/mp4"></video>
      <div class="cinema-shade" aria-hidden="true"></div><div class="cinema-grid-lines" aria-hidden="true"></div><div class="cinema-glow" aria-hidden="true"></div>
      <div class="cinema-content mx-auto grid max-w-[1600px] items-center gap-12 px-5 pb-24 pt-32 lg:grid-cols-[1.05fr_.85fr] lg:px-10">
        <div class="home-copy"><div class="hero-kicker"><span class="hero-language">${lang === "en" ? "ENGLISH" : "BOSANSKI"}</span><span class="text-[10px] font-black uppercase tracking-[.23em] text-[#f07a51]">${esc(x.eyebrow)}</span></div>
          <p class="cinema-overline">${esc(lang === "en" ? "INTERNATIONAL WORKFORCE / LOCAL IMPACT" : "MEĐUNARODNA RADNA SNAGA / LOKALNI UTICAJ")}</p>
          <h1 class="cinema-title display mt-5 max-w-5xl text-5xl font-extrabold leading-[.97] tracking-[-.065em] text-white sm:text-7xl lg:text-[6.3rem]">${esc(x.title).replace(/(work stops\.|posao stane\.)/i, '<span class="title-accent">$1</span>')}</h1>
          <p class="mt-8 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">${esc(x.intro)}</p>
          <div class="mt-9 flex flex-wrap gap-3">${button(buttons[0], "contact.html", "magnetic")}${outline(buttons[1], "for-companies.html")}${outline(buttons[2], "contact.html")}</div>
          <div class="hero-social-proof"><span class="proof-dot"></span><span>${esc(lang === "en" ? "FROM FIRST BRIEF TO FIRST DAY ON SITE" : "OD PRVOG DOGOVORA DO PRVOG RADNOG DANA")}</span></div>
        </div>
        <div class="cinema-visual">
          <figure class="cinema-photo zoom-frame" data-scroll-zoom><img src="${PHOTOS.scaffold}" alt="Construction workers operating on scaffolding" loading="eager"><div class="cinema-photo-tag"><span>01 / FIELD WORK</span><b>↗</b></div></figure>
          <div class="floating-stat stat-primary"><span class="stat-kicker">${esc(lang === "en" ? "WORKERS INTEGRATED" : "INTEGRISANIH RADNIKA")}</span><strong>8,500<span>+</span></strong><i>↗</i></div>
          <div class="floating-stat stat-secondary"><span class="stat-kicker">${esc(lang === "en" ? "COUNTRIES OF OPERATION" : "ZEMALJA POSLOVANJA")}</span><strong>14</strong><small>EUROPE · ASIA · MIDDLE EAST</small></div>
          <div class="visual-crosshair" aria-hidden="true">+</div>
        </div>
      </div>
      <div class="cinema-bottom mx-auto flex max-w-[1600px] items-center justify-between px-5 pb-7 lg:px-10"><span>${esc(lang === "en" ? "SCROLL TO EXPLORE" : "POMJERITE ZA VIŠE")}</span><span class="scroll-line"></span><span>43°51′ N&nbsp; 18°25′ E</span></div>
    </section>
    ${metricStrip(x.metrics)}
    <section class="worker-markets-section">
  <div class="mx-auto max-w-[1600px] px-5 lg:px-10">

    <div class="worker-markets-heading" data-reveal>
      <div>
        <p class="eyebrow">
          ${lang==="en"?"OUR REGIONAL NETWORK":"NAŠA REGIONALNA MREŽA"}
        </p>

        <h2 class="display worker-markets-title">
          ${lang==="en"
            ?"Our workers in different countries"
            :"Naši radnici u različitim zemljama"}
        </h2>
      </div>

      <p>
        ${lang==="en"
          ?"A visual look at construction and industrial workers across our network."
          :"Fotografije građevinskih i industrijskih radnika iz naše mreže."}
      </p>
    </div>

    <div class="worker-markets-grid">
      ${arr(WORKER_MARKETS,(market,i)=>`
        <article class="worker-market-card zoom-frame"
                 data-scroll-zoom
                 data-reveal>

          <img src="${market.image}"
               alt="${esc(market.alt)}"
               loading="lazy">

          <div class="worker-market-shade"></div>

          <div class="worker-market-top">
            <span>FIELD NETWORK</span>
            <span>0${i+1} / 05</span>
          </div>

          <div class="worker-market-bottom">
            <h3>${esc(market[lang])}</h3>
            <span class="worker-market-arrow">↗</span>
          </div>

        </article>
      `)}
    </div>

    <p class="worker-markets-note">
      Representative stock photography.
    </p>

  </div>
</section>
    <section class="content-section home-needs mx-auto max-w-[1600px] px-5 lg:px-10">
      <div class="home-section-heading" data-reveal><div>${sectionHead(x.needsTitle, lang === "en" ? "The right people, for the work ahead." : "Pravi ljudi za posao koji slijedi.")}</div><p>${esc(lang === "en" ? "Built around the people, skills and timelines your operation needs." : "Prilagođeno ljudima, vještinama i rokovima koje vaše poslovanje traži.")}</p></div>
      <div class="need-gallery mt-12">${arr(x.needs, (v, i) => `<article class="need-card zoom-frame" data-scroll-zoom data-reveal><img src="${needPhotos[i]}" alt="${esc(needLabels[i])}" loading="lazy"><div class="need-card-shade"></div><div class="need-card-content"><span>${needLabels[i]} / 0${i + 1}</span><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p><i>↗</i></div></article>`)}</div>
    </section>
    <section class="network-editorial"><div class="mx-auto grid max-w-[1600px] items-center gap-14 px-5 py-24 lg:grid-cols-[.95fr_1.05fr] lg:px-10">
      <div class="network-photo-stack" data-reveal><figure class="network-photo-large zoom-frame" data-scroll-zoom><img src="${PHOTOS.site}" alt="Construction professional at a building site" loading="lazy"><span class="photo-vertical-label">${esc(lang === "en" ? "PEOPLE / PROJECTS / PROGRESS" : "LJUDI / PROJEKTI / NAPREDAK")}</span></figure><figure class="network-photo-small zoom-frame" data-scroll-zoom><img src="${PHOTOS.welder}" alt="Welder working in an industrial workshop" loading="lazy"></figure><span class="network-photo-index">NJ — 2019</span></div>
      <div class="network-copy">${sectionHead(lang === "en" ? "NETWORK / LOCAL NEEDS" : "MREŽA / LOKALNE POTREBE", x.networkTitle)}<p class="mt-7 max-w-2xl text-lg leading-9 text-[#536779]">${esc(x.network)}</p><div class="market-ribbon mt-9" aria-label="Recruitment markets"><div class="market-track">${arr(lang === "en" ? ["Nepal", "Bangladesh", "Sri Lanka", "India", "Pakistan", "Vietnam"] : ["Nepal", "Bangladeš", "Šri Lanka", "Indija", "Pakistan", "Vijetnam"], (country) => `<span class="market-chip"><i aria-hidden="true"></i>${esc(country)}</span>`)}</div></div></div>
    </div></section>
    <section class="content-section mx-auto max-w-[1600px] px-5 lg:px-10">
      <div class="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div>${sectionHead(x.whyTitle, lang === "en" ? "More than a shortlist." : "Više od liste kandidata.")}</div><div class="why-grid">${arr(x.why, (v, i) => `<div class="why-item" data-reveal><span class="number">0${i + 1}</span><p>${esc(v)}</p><b>↗</b></div>`)}</div></div>
    </section>
    <section class="sector-showcase"><div class="mx-auto max-w-[1600px] px-5 py-24 lg:px-10"><div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">${sectionHead(lang === "en" ? "SECTORS" : "SEKTORI", x.sectorsTitle)}<span class="sector-side-note">${esc(lang === "en" ? "THE WORK IS DIFFERENT. THE STANDARD IS NOT." : "POSLOVI SU RAZLIČITI. STANDARD NIJE.")}</span></div><div class="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">${arr(x.sectors, (s, i) => `<article class="sector-tile" data-reveal><span>0${i + 1} / 04</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><i>↗</i></article>`)}</div>
        <div class="partnership-panel mt-20"><div><p class="eyebrow">${esc(lang === "en" ? "THE PARTNERSHIP" : "SARADNJA")}</p><h3>${esc(x.cooperationTitle)}</h3><p>${esc(x.cooperation)}</p></div><div><p class="eyebrow">${esc(lang === "en" ? "WHO WE SERVE" : "KOME POMAŽEMO")}</p><h3>${esc(x.clientsTitle)}</h3><p>${esc(x.clients)}</p><div class="mt-7">${button(lang === "en" ? "Describe your needs" : "Opišite svoje potrebe", "contact.html", "magnetic")}</div></div></div>
      </div></section>`;
  }
  function renderAbout(x) {
    return `${hero(x)}
    <section class="border-b border-[var(--line)] bg-white"><div class="mx-auto max-w-[1440px] px-5 py-10 lg:px-10"><p class="max-w-5xl text-base leading-8 text-[#526577]">${esc(x.intro2)}</p></div></section>
    ${metricStrip(x.metrics)}
    <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10"><div class="grid gap-12 lg:grid-cols-2">
      <article class="card-dark"><p class="eyebrow">${esc(x.missionTitle)}</p><h2 class="display mt-6 text-3xl font-extrabold text-white">${esc(x.mission)}</h2></article>
      <article class="card"><p class="eyebrow">${esc(x.visionTitle)}</p><h2 class="display mt-6 text-3xl font-extrabold">${esc(x.vision)}</h2></article>
    </div>
    <div class="mt-16 grid gap-10 lg:grid-cols-[.65fr_1.35fr]"><div>${sectionHead(x.valuesTitle, lang === "en" ? "The principles behind every decision." : "Principi iza svake odluke.")}</div><div class="grid gap-3 sm:grid-cols-2">${arr(x.values, (v, i) => `<div class="flex items-center gap-4 rounded-xl bg-white p-5"><span class="number">0${i + 1}</span><p class="text-sm font-bold">${esc(v)}</p></div>`)}</div></div></section>
    <section class="bg-[#0b1d33] py-20 text-white"><div class="mx-auto max-w-[1440px] px-5 lg:px-10">${sectionHead(lang === "en" ? "OUR STORY" : "NAŠA PRIČA", lang === "en" ? "A structure built on both sides of the journey." : "Struktura izgrađena s obje strane puta.")}
      <div class="mt-12 grid gap-4 md:grid-cols-3">${[
        [x.pathTitle, x.path],
        [x.peopleTitle, x.people],
        [x.whyTitle, x.why],
      ]
        .map(
          (v, i) =>
            `<article class="rounded-2xl border border-white/10 bg-white/[.04] p-7"><span class="number">0${i + 1}</span><h3 class="mt-7 text-xl font-extrabold text-white">${esc(v[0])}</h3><p class="mt-4 text-sm leading-7 text-white/60">${esc(v[1])}</p></article>`,
        )
        .join("")}</div>
    </div></section>`;
  }
  function renderCompanies(x) {
    return `${hero(x, `<div class="mt-8 flex flex-wrap gap-3">${button(lang === "en" ? "Request a quote" : "Zatražite ponudu", "contact.html")}${outline(lang === "en" ? "Describe your needs" : "Opišite svoje potrebe", "contact.html")}</div>`)}
    <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10">${sectionHead(x.servicesTitle, lang === "en" ? "Recruitment support shaped around your workforce." : "Regrutacija prilagođena vašim potrebama.")}
      <div class="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">${arr(x.services, (s, i) => `<article class="card"><span class="number">SERVICE / 0${i + 1}</span><h3 class="mt-7 text-xl font-extrabold">${esc(s[0])}</h3><p class="mt-3 text-sm leading-7 text-[#586b7c]">${esc(s[1])}</p></article>`)}</div>
    </section>
    <section class="workforce-feature"><div class="workforce-feature-image zoom-frame" data-scroll-zoom><img src="${PHOTOS.crew}" alt="Construction workers coordinating work on a building site" loading="lazy"><div class="feature-image-shade"></div><span class="feature-image-caption">${esc(lang === "en" ? "THE PEOPLE BEHIND THE PROJECT" : "LJUDI IZA PROJEKTA")}</span></div><div class="workforce-feature-copy"><p class="eyebrow">${esc(lang === "en" ? "FROM SOURCING TO ARRIVAL" : "OD PRONALASKA DO DOLASKA")}</p><h2>${esc(lang === "en" ? "A stronger team changes the whole picture." : "Jači tim mijenja cijelu sliku.")}</h2><p>${esc(lang === "en" ? "We connect candidate search, selection and arrival coordination so your team can focus on the work ahead." : "Povezujemo pronalazak kandidata, selekciju i koordinaciju dolaska kako bi se vaš tim mogao usmjeriti na posao koji slijedi.")}</p><a href="#" class="feature-scroll-link" onclick="document.querySelector('.step-row')?.scrollIntoView({behavior:'smooth'});return false">${esc(lang === "en" ? "EXPLORE THE PROCESS" : "POGLEDAJTE POSTUPAK")} <span>↘</span></a></div></section>
    <section class="bg-[#0b1d33] py-20 text-white"><div class="mx-auto max-w-[1440px] px-5 lg:px-10"><p class="eyebrow">${esc(lang === "en" ? "BEYOND SOURCING" : "VIŠE OD PRONALASKA")}</p><h2 class="mt-5 text-3xl font-extrabold text-white">${esc(x.travelTitle)}</h2><p class="mt-4 max-w-3xl text-base leading-8 text-white/60">${esc(x.travel)}</p>
      <div class="mt-14 grid gap-10 lg:grid-cols-2"><div><h3 class="mb-5 text-xl font-extrabold text-white">${esc(x.countriesTitle)}</h3>${table(x.countriesHead, x.countries)}</div><div><h3 class="mb-5 text-xl font-extrabold text-white">${esc(x.sectorsTitle)}</h3>${table(x.sectorsHead, x.sectors)}</div></div>
    </div></section>
    <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10">${sectionHead(x.stepsTitle, lang === "en" ? "From first contact to the first day at work." : "Od prvog kontakta do prvog radnog dana.")}
      <div class="mt-10 grid gap-x-12 md:grid-cols-2">${arr(x.steps, (s, i) => `<div class="step-row"><span class="step-index">${i + 1}</span><div><h3 class="text-sm font-extrabold">${esc(s[0])}</h3><p class="mt-2 text-sm leading-6 text-[#596b7a]">${esc(s[1])}</p></div></div>`)}</div>
      <div class="mt-16 grid gap-12 lg:grid-cols-2"><div><h3 class="mb-6 text-2xl font-extrabold">${esc(x.prepareTitle)}</h3>${bullet(x.prepare)}</div><div><h3 class="mb-6 text-2xl font-extrabold">${esc(x.selectionTitle)}</h3><div class="space-y-5">${arr(x.selection, (s, i) => `<div class="flex gap-4"><span class="number">0${i + 1}</span><div><h4 class="text-sm font-extrabold">${esc(s[0])}</h4><p class="mt-2 text-sm leading-7 text-[#596b7a]">${esc(s[1])}</p></div></div>`)}</div></div></div>
      <div class="mt-16"><h3 class="mb-6 text-2xl font-extrabold">${esc(x.responsibilityTitle)}</h3>${table(x.responsibilityHead, x.responsibilities)}</div>
    </section>`;
  }
  function renderInsights(x) {
    return `${hero(x, `<p class="mt-6 max-w-3xl text-xs font-bold leading-6 text-white/50">${esc(x.categories)}</p>`)}
    <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10">
      <div class="mb-10 flex items-end justify-between gap-8"><div>${sectionHead(lang === "en" ? "THE JOURNAL" : "SAVJETI", lang === "en" ? "Five perspectives for better workforce planning." : "Pet tema za bolje planiranje radne snage.")}</div><span class="hidden text-5xl font-black text-[#DB252B]/20 sm:block">01—05</span></div>
      <div class="space-y-8">${arr(x.articles, (a, i) => `<article class="overflow-hidden rounded-[24px] border border-[var(--line)] bg-white"><div class="grid lg:grid-cols-[.34fr_.66fr]"><div class="insight-cover" style="--insight-image:url('${[PHOTOS.welder, PHOTOS.site, PHOTOS.crew, PHOTOS.scaffold, PHOTOS.welder][i]}')"><span class="number">INSIGHT / 0${i + 1}</span><h2>${esc(a.title)}</h2><div class="insight-cover-line"></div><span class="insight-cover-index">0${i + 1} — 05</span></div><div class="p-7 sm:p-9">${a.intro ? `<p class="mb-7 text-base leading-8 text-[#506477]">${esc(a.intro)}</p>` : ""}<div class="grid gap-x-10 gap-y-7 sm:grid-cols-2">${arr(a.sections, (s, j) => `<div><h3 class="text-base font-extrabold">${esc(s[0])}</h3><p class="mt-3 text-sm leading-7 text-[#586a7b]">${esc(s[1])}</p></div>`)}</div>${a.note ? `<p class="mt-8 rounded-xl border-l-4 border-[#DB252B] bg-[#f2f5f7] p-5 text-xs leading-6 text-[#526577]">${esc(a.note)}</p>` : ""}</div></div></article>`)}</div>
    </section>`;
  }
  function renderHoldings(x) {
    return `${hero(x)}
    <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10"><div class="grid gap-10 lg:grid-cols-2"><div><p class="eyebrow">${esc(lang === "en" ? "THE GROUP" : "GRUPA")}</p><h2 class="section-title mt-5">${esc(lang === "en" ? "Connected expertise." : "Povezano znanje.")}</h2></div><div class="space-y-5"><p class="text-base leading-8 text-[#536779]">${esc(x.body)}</p><div class="rounded-2xl bg-[#eaf0f4] p-7"><h3 class="text-lg font-extrabold">${esc(x.employerTitle)}</h3><p class="mt-3 text-sm leading-7 text-[#536779]">${esc(x.employer)}</p></div></div></div>
      <div class="mt-16 grid gap-4 md:grid-cols-2">${arr(x.companies, (c, i) => `<article class="card flex flex-col"><div class="flex items-center justify-between"><span class="number">GROUP COMPANY / 0${i + 1}</span><a class="text-xs font-extrabold text-[#DB252B] hover:text-[#1F73A4]" href="https://${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url)} ↗</a></div><h3 class="mt-7 text-2xl font-extrabold">${esc(c.name)}</h3><p class="mt-2 text-[10px] font-black uppercase tracking-[.13em] text-[#1F73A4]">${esc(c.category)}</p><p class="mt-5 text-sm leading-7 text-[#586b7c]">${esc(c.description)}</p><h4 class="mt-7 text-xs font-black uppercase tracking-widest">${esc(c.section)}</h4>${bullet(c.items)}</article>`)}</div>
      <div class="mt-20"><h2 class="mb-7 text-3xl font-extrabold">${esc(x.journeyTitle)}</h2>${table(x.journeyHead, x.journey)}</div>
      <div class="mt-12 flex flex-wrap gap-3">${button(lang === "en" ? "Discover the network" : "Upoznajte mrežu", "https://www.navonjobs.com")}${outline(lang === "en" ? "Contact our group" : "Kontaktirajte grupu", "contact.html")}</div>
    </section>`;
  }
  function renderFoundation(x) {
    return `${hero(x)}
      <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10"><div class="grid gap-4 md:grid-cols-2">
        ${arr(x.sections, (s, i) => `<article class="card ${i === 0 ? "md:col-span-2 bg-[#eaf0f4]" : ""}"><span class="number">EMILIA / 0${i + 1}</span><h2 class="mt-6 text-xl font-extrabold">${esc(s[0])}</h2>${Array.isArray(s[1]) ? bullet(s[1]) : `<p class="mt-4 text-sm leading-8 text-[#56697a]">${esc(s[1])}</p>`}</article>`)}
      </div>
      <div class="mt-12 rounded-[25px] bg-[#0b1d33] p-8 text-white sm:p-12"><div class="max-w-3xl"><p class="eyebrow">${esc(lang === "en" ? "TAKE PART" : "UKLJUČITE SE")}</p><h2 class="mt-5 text-3xl font-extrabold text-white">${esc(lang === "en" ? "Help can start with one practical thing." : "Pomoć može početi jednom konkretnom stvari.")}</h2><p class="mt-4 text-sm leading-7 text-white/60">${esc(lang === "en" ? "Partners, employers and individuals can contact the foundation to learn what help is useful now." : "Partneri, poslodavci i pojedinci mogu se javiti fondaciji kako bi saznali koja je pomoć trenutno korisna.")}</p><div class="mt-8 flex flex-wrap gap-3">${button(lang === "en" ? "Learn more about the foundation" : "Saznajte više o fondaciji", "https://www.fundatiaemilia.ro")}${outline(lang === "en" ? "Support humanitarian initiatives" : "Podržite humanitarne inicijative", "https://www.fundatiaemilia.ro")}</div></div></div>
    </section>`;
  }
  function renderFaq(x) {
    return `${hero(x, `<p class="mt-5 text-sm font-bold text-white/50">${esc(lang === "en" ? "Answers about recruitment, candidates and the process." : "Odgovori o regrutaciji, kandidatima i postupku.")}</p>`)}
    <section class="content-section mx-auto max-w-5xl px-5 lg:px-10"><div class="mb-10 flex items-center justify-between"><span class="eyebrow">${esc(lang === "en" ? "EMPLOYER QUESTIONS" : "PITANJA POSLODAVACA")}</span><span class="text-4xl font-black text-[#DB252B]/25">16</span></div>
      <div id="faq-items" class="divide-y divide-[var(--line)]">${arr(x.items, (item, i) => `<article class="faq-item ${i === 0 ? "open" : ""}"><button class="faq-toggle" id="faq-trigger-${i + 1}" aria-controls="faq-answer-${i + 1}" aria-expanded="${i === 0 ? "true" : "false"}"><span class="flex items-start gap-4"><span class="number mt-1">Q${String(i + 1).padStart(2, "0")}</span><span>${esc(item[0])}</span></span><span class="faq-symbol">${i === 0 ? "−" : "+"}</span></button><div class="faq-answer" id="faq-answer-${i + 1}" role="region" aria-labelledby="faq-trigger-${i + 1}" ${i === 0 ? "" : "hidden"}>${esc(item[1])}</div></article>`)}</div>
      <div class="mt-12 flex flex-wrap gap-3">${button(lang === "en" ? "Ask a question" : "Postavite pitanje", "contact.html")}${outline(lang === "en" ? "Request a quote" : "Zatražite ponudu", "contact.html")}</div>
    </section>`;
  }
  function renderContact(x) {
    const labels = x.formLabels,
      placeholders =
        lang === "en"
          ? [
              "Company name",
              "Full name",
              "name@company.com",
              "+387 ...",
              "e.g. Welders, machine operators",
              "e.g. 12",
              "",
              "Add details about experience, shifts, location, accommodation...",
            ]
          : [
              "Naziv firme",
              "Ime i prezime",
              "ime@firma.com",
              "+387 ...",
              "npr. zavarivači, operateri mašina",
              "npr. 12",
              "",
              "Dodajte detalje o iskustvu, smjenama, lokaciji, smještaju...",
            ];
    return `${hero(x, `<div class="mt-8 flex flex-wrap gap-3">${button(lang === "en" ? "Request a consultation" : "Zatražite konsultacije", "#contact-form")}${outline(lang === "en" ? "Send an email" : "Pošaljite e-mail", "#contact-form")}${outline(lang === "en" ? "Contact our team" : "Kontaktirajte tim", "#contact-form")}</div>`)}
    <section class="content-section mx-auto max-w-[1440px] px-5 lg:px-10"><div class="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
      <div><div class="rounded-[22px] bg-white p-7"><p class="eyebrow">NAVON JOBS BOSNIA AND HERZEGOVINA</p><div class="mt-7 space-y-5 text-sm"><p><strong>${esc(lang === "en" ? "Address:" : "Adresa:")}</strong> ${esc(x.address)}</p><p><strong>${esc(lang === "en" ? "Telephone:" : "Telefon:")}</strong> ${esc(x.telephone)}</p><p><strong>E-mail:</strong> ${esc(x.email)}</p><p><strong>${esc(lang === "en" ? "Website:" : "Web stranica:")}</strong> ${esc(x.website)}</p></div></div>
        <div class="mt-6 rounded-[22px] bg-[#eaf0f4] p-7"><h3 class="text-xl font-extrabold">${esc(x.candidatesTitle)}</h3><p class="mt-3 text-sm leading-7 text-[#536779]">${esc(x.candidates)}</p></div>
      </div>
      <form id="contact-form" class="rounded-[24px] border border-[var(--line)] bg-white p-7 sm:p-9"><p class="eyebrow">${esc(lang === "en" ? "GET IN TOUCH" : "JAVITE NAM SE")}</p><h2 class="mt-4 text-2xl font-extrabold">${esc(x.formTitle)}</h2>
        <div class="mt-8 grid gap-5 sm:grid-cols-2">
          ${arr(labels, (label, i) => `<div class="form-field ${i === 4 || i === 7 ? "sm:col-span-2" : ""}"><label for="f${i}">${esc(label)}</label>${i === 7 ? `<textarea id="f${i}" name="message" rows="4" placeholder="${esc(placeholders[i])}"></textarea>` : `<input id="f${i}" name="${["company", "person", "email", "telephone", "roles", "headcount", "start"][i]}" ${i === 2 ? 'type="email"' : i === 5 ? 'type="number" min="1"' : i === 6 ? 'type="date"' : 'type="text"'} ${[0, 1, 2, 4].includes(i) ? "required" : ""} placeholder="${esc(placeholders[i])}">`}</div>`)}
        </div>
        <p id="form-message" class="mt-4 hidden rounded-xl bg-[#eaf0f4] p-4 text-xs leading-6 text-[#1F73A4]"></p>
        <button class="brand-btn mt-7 w-full" type="submit">${esc(lang === "en" ? "Send your request" : "Pošaljite upit")} <span>↗</span></button>
      </form>
    </div>
    <div class="mt-20"><div class="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p class="eyebrow">${esc(lang === "en" ? "GLOBAL CONTACTS" : "KONTAKTI ŠIROM SVIJETA")}</p><h2 class="mt-4 text-3xl font-extrabold">${esc(x.officesTitle)}</h2></div><p class="text-xs text-[#68798a]">${esc(lang === "en" ? "Country · telephone · email" : "Zemlja · telefon · e-mail")}</p></div>
      ${officeTable(lang === "en" ? ["Country", "Telephone", "Email"] : ["Zemlja", "Telefon", "E-mail"], x.offices)}
    </div></section>`;
  }

  function renderContent() {
    const x = d();
    const renderers = {
      home: renderHome,
      about: renderAbout,
      companies: renderCompanies,
      insights: renderInsights,
      holdings: renderHoldings,
      foundation: renderFoundation,
      faq: renderFaq,
      contact: renderContact,
    };
    $("#page-content").innerHTML = renderers[page](x);
    document.documentElement.lang = lang === "bs" ? "bs" : "en";
    document.title = `${names[lang][page]} | Navon Jobs Bosnia and Herzegovina`;
    const descriptions = {
      en: {
        home: "International recruitment for employers in Bosnia and Herzegovina. Connect with carefully selected workers from Asia.",
        about:
          "Learn about Navon Jobs, our international network, mission and responsible recruitment approach.",
        companies:
          "Recruit skilled, semi-skilled and general workers for manufacturing, construction, hospitality and more.",
        insights:
          "Practical workforce planning and international recruitment insights for employers in Bosnia and Herzegovina.",
        holdings:
          "Explore the Navon Holdings network and connected services supporting international recruitment.",
        foundation:
          "Discover the Emilia Foundation and its humanitarian work supporting vulnerable families and children.",
        faq: "Answers to common questions about international recruitment, candidates, permits and employer coordination.",
        contact:
          "Contact Navon Jobs Bosnia and Herzegovina about your workforce requirements and recruitment project.",
      },
      bs: {
        home: "Međunarodna regrutacija za poslodavce u Bosni i Hercegovini. Povezujemo firme s pažljivo odabranim radnicima iz Azije.",
        about:
          "Upoznajte Navon Jobs, našu međunarodnu mrežu, misiju i odgovoran pristup regrutaciji.",
        companies:
          "Regrutacija kvalificiranih, polukvalificiranih i pomoćnih radnika za različite sektore.",
        insights:
          "Praktični savjeti o planiranju radne snage i međunarodnoj regrutaciji za poslodavce u BiH.",
        holdings:
          "Upoznajte mrežu Navon Holdings i povezane usluge koje podržavaju međunarodnu regrutaciju.",
        foundation:
          "Upoznajte Fondaciju Emilia i njen humanitarni rad s porodicama i djecom.",
        faq: "Odgovori na česta pitanja o međunarodnoj regrutaciji, kandidatima, dozvolama i saradnji.",
        contact:
          "Kontaktirajte Navon Jobs Bosnia and Herzegovina o potrebama vaše firme i projektu regrutacije.",
      },
    };
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = descriptions[lang][page];
    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    if (ogDescription) ogDescription.content = descriptions[lang][page];
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    if (page === "faq") {
      document.querySelectorAll(".faq-toggle").forEach((btn) =>
        btn.addEventListener("click", () => {
          const item = btn.closest(".faq-item"),
            isOpen = item.classList.contains("open");
          item.classList.toggle("open", !isOpen);
          btn.setAttribute("aria-expanded", String(!isOpen));
          btn.querySelector(".faq-symbol").textContent = isOpen ? "+" : "−";
          const answer = item.querySelector(".faq-answer");
          if (!isOpen) answer.removeAttribute("hidden");
          else answer.setAttribute("hidden", "");
        }),
      );
    }
    if (page === "contact") {
      const form = $("#contact-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form),
          v = Object.fromEntries(fd.entries());
        const subject = encodeURIComponent(
          `Navon Jobs BiH — ${v.company || "Employer enquiry"}`,
        );
        const body = encodeURIComponent(
          `${labelsForEmail()}\n\n${Object.entries(v)
            .map(([k, val]) => `${k}: ${val}`)
            .join("\n")}`,
        );
        const msg = $("#form-message");
        msg.textContent =
          lang === "en"
            ? "Your email application will open with the enquiry details. The PDF does not provide a final BiH recipient email, so add the verified company email before sending."
            : "Otvorit će se vaša e-mail aplikacija s detaljima upita. PDF ne navodi konačnu BiH adresu primaoca, zato prije slanja dodajte provjerenu e-mail adresu firme.";
        msg.classList.remove("hidden");
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
      });
    }
  }
  function labelsForEmail() {
    return lang === "en"
      ? "Employer request details"
      : "Detalji upita poslodavca";
  }
  function animateCounter(node) {
    if (node.dataset.counted === "true") return;
    const original = node.dataset.counter || node.textContent.trim();
    const match = original.match(/^(\D*)([\d,.]+)(.*)$/);
    if (!match) return;
    const prefix = match[1],
      raw = match[2],
      suffix = match[3];
    const target = Number(raw.replace(/[,.]/g, ""));
    if (!Number.isFinite(target)) return;
    node.dataset.counted = "true";
    const separator = lang === "bs" ? "." : ",";
    const start = performance.now(),
      duration = 1450;
    const format = (value) =>
      Math.round(value)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      node.textContent = prefix + format(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else node.textContent = original;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = original;
      return;
    }
    node.textContent = prefix + format(0) + suffix;
    requestAnimationFrame(tick);
  }
  function setupMotion() {
    const targets = [
      ...document.querySelectorAll(
        "#page-content > section, #page-content article, #page-content .card, #page-content .step-row, #page-content .table-wrap, #page-content .faq-item, #page-content #contact-form, #page-content .form-field, #page-content [data-reveal], #site-footer > footer",
      ),
    ];
    targets.forEach((el, index) => {
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", `${(index % 5) * 65}ms`);
    });
    document
      .querySelectorAll(
        "#page-content .card, #page-content .need-card, #page-content .sector-tile",
      )
      .forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
          if (
            event.pointerType === "mouse" &&
            card.classList.contains("need-card")
          ) {
            const px = (event.clientX - rect.left) / rect.width - 0.5,
              py = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.setProperty("--tilt-x", `${py * -3}deg`);
            card.style.setProperty("--tilt-y", `${px * 3}deg`);
          }
        });
        card.addEventListener("pointerleave", () => {
          card.style.setProperty("--spot-x", "50%");
          card.style.setProperty("--spot-y", "50%");
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        });
      });
    const counters = document.querySelectorAll("[data-counter]");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            entry.target
              .querySelectorAll?.("[data-counter]")
              .forEach(animateCounter);
            if (entry.target.matches("[data-counter]"))
              animateCounter(entry.target);
            revealObserver.unobserve(entry.target);
          }),
        { threshold: 0.08, rootMargin: "0px 0px -45px 0px" },
      );
      targets.forEach((el) => revealObserver.observe(el));
      const counterObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          }),
        { threshold: 0.5 },
      );
      counters.forEach((el) => counterObserver.observe(el));
    } else {
      targets.forEach((el) => el.classList.add("is-visible"));
      counters.forEach(animateCounter);
    }
    // Scroll-linked image zoom: images ease from a closer crop into a wider composition as they pass through view.
    zoomFrames = [...document.querySelectorAll("[data-scroll-zoom]")];
    requestScrollZoom();
    // A gentle magnetic pull on primary calls to action, only on fine-pointer devices.
    if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
      document.querySelectorAll(".magnetic").forEach((el) => {
        el.addEventListener("pointermove", (event) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty(
            "--mag-x",
            `${(event.clientX - r.left - r.width / 2) * 0.08}px`,
          );
          el.style.setProperty(
            "--mag-y",
            `${(event.clientY - r.top - r.height / 2) * 0.12}px`,
          );
        });
        el.addEventListener("pointerleave", () => {
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        });
      });
    }
    document.body.classList.add("motion-ready");
  }
  function updateScrollZoom() {
    zoomTick = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vh = window.innerHeight || 800;
    zoomFrames.forEach((frame) => {
      const rect = frame.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (vh + rect.height)),
      );
      const scale = 1.02 + progress * 0.17;
      const drift = (0.5 - progress) * 34;
      frame.style.setProperty("--scroll-scale", scale.toFixed(3));
      frame.style.setProperty("--scroll-drift", `${drift.toFixed(1)}px`);
    });
  }
  function requestScrollZoom() {
    if (!zoomTick) zoomTick = requestAnimationFrame(updateScrollZoom);
  }
  window.addEventListener("scroll", requestScrollZoom, { passive: true });
  window.addEventListener("resize", requestScrollZoom, { passive: true });

  function addScrollTop() {
    if (document.getElementById("scroll-top")) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      '<button id="scroll-top" class="scroll-top" type="button" aria-label="Back to top" title="Back to top"><span aria-hidden="true">↑</span></button>',
    );
    $("#scroll-top").addEventListener("click", () =>
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      }),
    );
  }
  function renderAll() {
    header();
    renderContent();
    footer();
    addScrollTop();
    setupMotion();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  renderAll();
  window.addEventListener(
    "scroll",
    () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      $("#scroll-progress").style.width =
        (max > 0 ? (root.scrollTop / max) * 100 : 0) + "%";
      $("#site-header .site-header")?.classList.toggle(
        "is-scrolled",
        root.scrollTop > 28,
      );
      $("#scroll-top")?.classList.toggle("visible", root.scrollTop > 620);
    },
    { passive: true },
  );
})();
