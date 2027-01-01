document.addEventListener("DOMContentLoaded", function () {
  crxInitRequestModal();
  crxInitHomeBikes();
  crxInitLastRideFirstSki();
  // crxInitHomeBikeAltA(); /* Option A disabled — code kept below for reference */
  crxInitHomeBikeAltB();
  crxInitContactBikeRequest();
  crxInitDonateA();
  crxInitDonateB();
  crxInitDonateC();
  crxInitWinterStorage();
  crxInitHeroLink();
  crxInitSaleBadges();
  crxInitProductRows();
  crxInitBlackFriday();
  crxInitGiftGuide();
  crxInitHolidayHours();
  crxInitBoxingDay();
  crxInitQuoteForm();
});

/* ───────────────────────────────────────────────────
   1. REQUEST-A-BIKE MODAL  (unchanged)
   Mount: <div class="crx-rqnl-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitRequestModal() {
  const mount = document.querySelector(".crx-rqnl-mount");
  if (!mount) return;

  const NETLIFY_SITE_URL = "https://cyclery-request-form.netlify.app";

  const productTitle = (document.querySelector("h1")?.textContent || "").trim();
  const pageUrl = window.location.href;

  mount.innerHTML = `
    <section class="crx-rqnl">
      <button type="button" class="crx-rqnl__open">Request this bike</button>

      <div class="crx-rqnl__modal" aria-hidden="true">
        <div class="crx-rqnl__backdrop" data-crx-close></div>
        <div class="crx-rqnl__panel" role="dialog" aria-modal="true" aria-label="Request a bike">
          <div class="crx-rqnl__head">
            <div>
              <div class="crx-rqnl__kicker">Custom build request</div>
              <h2 class="crx-rqnl__title">Request a bike</h2>
            </div>
            <button type="button" class="crx-rqnl__x" data-crx-close aria-label="Close">×</button>
          </div>

          <iframe class="crx-rqnl__frame" name="crx-rqnl-target" title="hidden submit" aria-hidden="true"></iframe>

          <form class="crx-rqnl__form"
                method="POST"
                action="${NETLIFY_SITE_URL}/"
                target="crx-rqnl-target">
            <input type="hidden" name="form-name" value="crx-bike-request">
            <input type="hidden" name="page_url" value="${escapeHtml(pageUrl)}">
            <input type="hidden" name="product" value="${escapeHtml(productTitle)}">

            <p class="crx-rqnl__hp">
              <label>Don't fill this out: <input name="bot-field"></label>
            </p>

            <label class="crx-rqnl__field">
              <span>Name</span>
              <input name="name" type="text" required>
            </label>

            <label class="crx-rqnl__field">
              <span>Email</span>
              <input name="email" type="email" required>
            </label>

            <label class="crx-rqnl__field">
              <span>Phone (optional)</span>
              <input name="phone" type="tel">
            </label>

            <label class="crx-rqnl__field">
              <span>Brand</span>
              <select name="brand" required>
                <option value="">Select…</option>
                <option>Factor</option>
                <option>ENVE</option>
                <option>TIME</option>
                <option>Look</option>
                <option>Bianchi</option>
                <option>Specialized</option>
                <option>Colnago</option>
                <option>De Rosa</option>
                <option>Scott</option>
                <option>Merckx</option>
                <option>Ridley</option>
              </select>
            </label>

            <label class="crx-rqnl__field">
              <span>Interested in</span>
              <select name="interest" required>
                <option value="">Select…</option>
                <option>Frameset</option>
                <option>Full custom build</option>
                <option>Not sure yet</option>
              </select>
            </label>

            <label class="crx-rqnl__field">
              <span>Notes</span>
              <textarea name="notes" rows="4" placeholder="Size, groupset preference, budget range, timeline…"></textarea>
            </label>

            <button class="crx-rqnl__submit" type="submit">Send request</button>
            <p class="crx-rqnl__status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>
  `;

  const style = document.createElement("style");
  style.textContent = `
    .crx-rqnl{margin:18px 0}
    .crx-rqnl__open{border:1px solid rgba(0,0,0,.18);border-radius:999px;padding:10px 14px;font-weight:800;background:transparent;cursor:pointer}
    .crx-rqnl__modal{position:fixed;inset:0;display:none;z-index:9999}
    .crx-rqnl__modal.crx-rqnl__modal--open{display:block}
    .crx-rqnl__backdrop{position:absolute;inset:0;background:rgba(0,0,0,.45)}
    .crx-rqnl__panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,92vw);
      background:#fff;border-radius:16px;border:1px solid rgba(0,0,0,.12);padding:16px}
    .crx-rqnl__head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:10px}
    .crx-rqnl__kicker{font-size:12px;opacity:.7;font-weight:800;text-transform:uppercase;letter-spacing:.06em}
    .crx-rqnl__title{margin:4px 0 0;font-size:18px;line-height:1.2}
    .crx-rqnl__x{border:0;background:transparent;font-size:22px;cursor:pointer;line-height:1}
    .crx-rqnl__form{display:grid;gap:10px}
    .crx-rqnl__field span{display:block;font-weight:800;margin-bottom:6px}
    .crx-rqnl__field input,.crx-rqnl__field textarea,.crx-rqnl__field select{
      width:100%;border:1px solid rgba(0,0,0,.18);border-radius:12px;padding:10px 12px
    }
    .crx-rqnl__submit{border-radius:999px;padding:10px 14px;font-weight:900;cursor:pointer;border:1px solid rgba(0,0,0,.18);background:#111;color:#fff}
    .crx-rqnl__status{margin:0;font-weight:800;min-height:1.2em}
    .crx-rqnl__frame{width:0;height:0;border:0;position:absolute;opacity:0}
    .crx-rqnl__hp{display:none}
  `;
  document.head.appendChild(style);

  const openBtn = mount.querySelector(".crx-rqnl__open");
  const modal = mount.querySelector(".crx-rqnl__modal");
  const form = mount.querySelector(".crx-rqnl__form");
  const status = mount.querySelector(".crx-rqnl__status");
  const iframe = mount.querySelector(".crx-rqnl__frame");

  let hasSubmitted = false;
  let ignoreNextIframeLoad = true;

  function open() {
    status.textContent = "";
    ignoreNextIframeLoad = true;
    modal.classList.add("crx-rqnl__modal--open");
    modal.setAttribute("aria-hidden", "false");
  }

  function close() {
    modal.classList.remove("crx-rqnl__modal--open");
    modal.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", open);
  mount.addEventListener("click", (e) => { if (e.target.closest("[data-crx-close]")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  form.addEventListener("submit", () => {
    hasSubmitted = true;
    status.textContent = "Sending…";
    ignoreNextIframeLoad = false;
  });

  iframe.addEventListener("load", () => {
    if (ignoreNextIframeLoad) return;
    if (!hasSubmitted) return;

    status.textContent = "Sent ✔";
    form.reset();

    // Auto-close after a short delay, so they can read "Sent"
    setTimeout(() => {
      close();
      status.textContent = "";
    }, 1200);

    hasSubmitted = false;
    ignoreNextIframeLoad = true;
  });

  function escapeHtml(str) {
    return String(str || "")
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }
}

/* ───────────────────────────────────────────────────
   2. HOMEPAGE BRANDS MARQUEE
   Mount: <div class="crx-homebike-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitHomeBikes() {
  const mount = document.querySelector(".crx-homebike-mount");
  if (!mount) return;

  const brands = [
    { name: "Factor",      url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547498&min=0&max=20000" },
    { name: "ENVE",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=2818995&min=0&max=20000" },
    { name: "TIME",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547339&min=0&max=20000" },
    { name: "Look",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547338&min=0&max=20000" },
    { name: "Bianchi",     url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547502&min=0&max=20000" },
    { name: "Specialized", url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547244&min=0&max=20000" },
    { name: "Colnago",     url: "https://www.thecyclery.ca/service/store-hours/" },
    { name: "De Rosa",     url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547503&min=0&max=20000" },
    { name: "Scott",       url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1611752&min=0&max=20000" },
    { name: "Merckx",      url: "https://www.thecyclery.ca/service/store-hours/" },
    { name: "Ridley",      url: "https://www.thecyclery.ca/service/store-hours/" },
  ];

  // Build chip HTML — duplicate the list so the strip is 2x wide for seamless loop
  function chipHTML(brand) {
    return `<a href="${brand.url}" class="crx-hb__chip">${brand.name}</a>`;
  }

  const row1Brands = brands;
  const row2Brands = [...brands].reverse();

  const chipsRow1 = row1Brands.map(chipHTML).join("") + row1Brands.map(chipHTML).join("");
  const chipsRow2 = row2Brands.map(chipHTML).join("") + row2Brands.map(chipHTML).join("");

  mount.innerHTML = `
    <section class="crx-hb">
      <div class="crx-hb__header">
        <p class="crx-hb__kicker">Premium brands</p>
        <h2 class="crx-hb__title">High-end bike builds</h2>
        <p class="crx-hb__sub">Hand-built frames from the world's finest manufacturers, fitted and assembled to your exact specification.</p>
      </div>
      <div class="crx-hb__marquee">
        <div class="crx-hb__track crx-hb__track--left">${chipsRow1}</div>
        <div class="crx-hb__track crx-hb__track--right">${chipsRow2}</div>
      </div>
      <div class="crx-hb__cta-wrap">
        <a href="/bike-builds" class="crx-hb__cta">View bike builds &rarr;</a>
      </div>
    </section>
  `;

  // Inject scoped styles
  const style = document.createElement("style");
  style.textContent = `
    /* ── container ── */
    .crx-hb{
      padding:48px 0;
      text-align:center;
      overflow:hidden;
      font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    }

    /* ── header ── */
    .crx-hb__header{max-width:560px;margin:0 auto 32px;padding:0 20px}
    .crx-hb__kicker{
      font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;
      opacity:.55;margin:0 0 6px;
    }
    .crx-hb__title{
      font-size:clamp(22px,4vw,32px);font-weight:900;margin:0 0 10px;line-height:1.15;
    }
    .crx-hb__sub{
      font-size:15px;line-height:1.5;opacity:.7;margin:0;
    }

    /* ── marquee tracks ── */
    .crx-hb__marquee{
      display:flex;flex-direction:column;gap:12px;
      padding:0;
    }
    .crx-hb__track{
      display:flex;gap:10px;width:max-content;
      will-change:transform;
    }
    .crx-hb__track--left{
      animation:crx-hb-scroll-left 40s linear infinite;
    }
    .crx-hb__track--right{
      animation:crx-hb-scroll-right 40s linear infinite;
    }

    @keyframes crx-hb-scroll-left{
      0%{transform:translateX(0)}
      100%{transform:translateX(-50%)}
    }
    @keyframes crx-hb-scroll-right{
      0%{transform:translateX(-50%)}
      100%{transform:translateX(0)}
    }

    /* ── chips ── */
    .crx-hb__chip{
      display:inline-flex;align-items:center;justify-content:center;
      white-space:nowrap;
      padding:10px 22px;
      border:1px solid rgba(0,0,0,.12);
      border-radius:999px;
      font-size:14px;font-weight:700;letter-spacing:.02em;
      color:#111;background:#fff;
      text-decoration:none;
      transition:background .2s,color .2s,border-color .2s;
      cursor:pointer;
      flex-shrink:0;
    }
    .crx-hb__chip:hover{
      background:#111;color:#fff;border-color:#111;
    }

    /* ── CTA ── */
    .crx-hb__cta-wrap{margin-top:32px}
    .crx-hb__cta{
      display:inline-block;
      padding:12px 28px;
      border-radius:999px;
      font-size:14px;font-weight:800;letter-spacing:.02em;
      background:#111;color:#fff;
      text-decoration:none;
      transition:opacity .2s;
    }
    .crx-hb__cta:hover{opacity:.8}

    /* ── pause on hover ── */
    .crx-hb__marquee:hover .crx-hb__track{
      animation-play-state:paused;
    }

    /* ── reduced motion ── */
    @media(prefers-reduced-motion:reduce){
      .crx-hb__track--left,
      .crx-hb__track--right{
        animation:none;
      }
      .crx-hb__marquee{
        overflow-x:auto;
        -webkit-overflow-scrolling:touch;
      }
    }
  `;
  document.head.appendChild(style);
}

/* ───────────────────────────────────────────────────
   3-A. HOMEPAGE BRANDS – ALT OPTION A
   Truly endless rAF-driven carousel. Center card
   scales up fluidly. Click any card to scroll it to
   center. Arrows step one card. Silky smooth motion.
   Mount: <div class="crx-homebike-alt-a-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitHomeBikeAltA() {
  var mount = document.querySelector(".crx-homebike-alt-a-mount");
  if (!mount) return;

  var CDN = "https://cdn.shoplightspeed.com/shops/635245/files/";
  var brands = [
    { name: "Factor",      url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547498&min=0&max=20000", img: CDN + "75058063/factor.png" },
    { name: "ENVE",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=2818995&min=0&max=20000", img: CDN + "75058062/enve.png" },
    { name: "TIME",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547339&min=0&max=20000", img: CDN + "75058071/time.png" },
    { name: "Look",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547338&min=0&max=20000", img: CDN + "75058064/look.png" },
    { name: "Bianchi",     url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547502&min=0&max=20000", img: CDN + "75058058/bianchi.png" },
    { name: "Specialized", url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547244&min=0&max=20000", img: CDN + "75058070/specialized.png" },
    { name: "Colnago",     url: "https://www.thecyclery.ca/service/store-hours/",                              img: CDN + "75058059/colnago.png" },
    { name: "De Rosa",     url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547503&min=0&max=20000", img: CDN + "75058060/derosa.png" },
    { name: "Scott",       url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1611752&min=0&max=20000", img: CDN + "75058069/scott.png" },
    { name: "Merckx",      url: "https://www.thecyclery.ca/service/store-hours/",                                                        img: CDN + "75058065/merckx.png" },
    { name: "Ridley",      url: "https://www.thecyclery.ca/service/store-hours/",                                                        img: CDN + "75058067/ridley.png" },
  ];

  function cardHTML(brand) {
    return '<button class="crx-hba__card" data-crx-hba-url="' + brand.url + '" type="button" aria-label="' + brand.name + '">' +
      '<img class="crx-hba__card-logo" src="' + brand.img + '" alt="' + brand.name + '" loading="lazy">' +
      '<span class="crx-hba__card-name">' + brand.name + '</span>' +
    '</button>';
  }

  /* Triple the set for seamless infinite wrapping */
  var tripled = brands.concat(brands).concat(brands);
  var cardsHTML = tripled.map(function(b) { return cardHTML(b); }).join("");

  mount.innerHTML =
    '<section class="crx-hba">' +
      '<div class="crx-hba__header">' +
        '<p class="crx-hba__kicker">Premium Brands</p>' +
        '<h2 class="crx-hba__title">Built around the brands you ride</h2>' +
        '<p class="crx-hba__sub">We carry the world\'s most elite cycling brands and build every bike to your exact specification.</p>' +
      '</div>' +
      '<div class="crx-hba__viewport">' +
        '<div class="crx-hba__track">' + cardsHTML + '</div>' +
        '<button class="crx-hba__arrow crx-hba__arrow--prev" type="button" aria-label="Previous">&#8249;</button>' +
        '<button class="crx-hba__arrow crx-hba__arrow--next" type="button" aria-label="Next">&#8250;</button>' +
      '</div>' +
      '<div class="crx-hba__cta-wrap">' +
        '<a href="/bike-builds" class="crx-hba__cta">Explore our brands &rarr;</a>' +
      '</div>' +
    '</section>';

  /* ── inject styles ── */
  var style = document.createElement("style");
  style.textContent =
    '.crx-hba{padding:44px 0;text-align:center;overflow:hidden;width:100%;' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;' +
      'background:#fff;box-sizing:border-box}' +

    '.crx-hba__header{max-width:960px;margin:0 auto 32px;padding:0 20px}' +
    '.crx-hba__kicker{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;opacity:.5;margin:0 0 8px}' +
    '.crx-hba__title{font-size:clamp(22px,3.6vw,34px);font-weight:900;margin:0 0 12px;line-height:1.1;color:#111;white-space:nowrap}' +
    '.crx-hba__sub{font-size:15px;line-height:1.55;opacity:.65;margin:0;color:#333}' +

    /* viewport with edge fade */
    '.crx-hba__viewport{position:relative;width:100%;overflow:hidden;padding:28px 0;' +
      '-webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 2%,#000 98%,transparent 100%);' +
      'mask-image:linear-gradient(90deg,transparent 0%,#000 2%,#000 98%,transparent 100%)}' +
    '.crx-hba__track{display:flex;align-items:center;gap:18px;will-change:transform}' +

    /* cards — scale/opacity driven by JS via inline styles for fluid transitions */
    '.crx-hba__card{' +
      'flex:0 0 auto;width:160px;height:200px;' +
      'background:#111;border:1px solid rgba(255,255,255,.06);border-radius:16px;' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;' +
      'cursor:pointer;color:#fff;' +
      'transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;' +
      'outline:none;-webkit-tap-highlight-color:transparent;padding:0;font-family:inherit}' +

    '.crx-hba__card-logo{width:80px;height:80px;object-fit:contain;pointer-events:none;transition:opacity .3s ease}' +
    '.crx-hba__card-name{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fff;transition:opacity .3s ease}' +

    /* navigation arrows – overlaid inside the viewport */
    '.crx-hba__arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;' +
      'width:42px;height:42px;border-radius:50%;border:1px solid rgba(0,0,0,.12);' +
      'background:rgba(255,255,255,.92);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);' +
      'font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;' +
      'transition:background .2s,color .2s,box-shadow .2s;color:#111;line-height:1;padding:0;' +
      'box-shadow:0 2px 8px rgba(0,0,0,.1)}' +
    '.crx-hba__arrow:hover{background:#111;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.2)}' +
    '.crx-hba__arrow--prev{left:12px}' +
    '.crx-hba__arrow--next{right:12px}' +

    /* cta */
    '.crx-hba__cta-wrap{margin-top:32px}' +
    '.crx-hba__cta{display:inline-block;padding:12px 30px;border-radius:999px;font-size:14px;font-weight:800;' +
      'letter-spacing:.02em;background:#111;color:#fff;text-decoration:none;transition:opacity .2s}' +
    '.crx-hba__cta:hover{opacity:.78}' +

    /* reduced motion */
    '@media(prefers-reduced-motion:reduce){' +
      '.crx-hba__viewport{overflow-x:auto;-webkit-overflow-scrolling:touch}' +
    '}' +

    /* responsive */
    '@media(max-width:640px){' +
      '.crx-hba__card{width:130px;height:170px}' +
      '.crx-hba__card-logo{width:60px;height:60px}' +
      '.crx-hba__arrow{width:34px;height:34px;font-size:18px}' +
      '.crx-hba__arrow--prev{left:6px}' +
      '.crx-hba__arrow--next{right:6px}' +
    '}';

  document.head.appendChild(style);

  /* ── rAF-driven continuous scroll with center-card emphasis ── */
  var track = mount.querySelector(".crx-hba__track");
  var viewport = mount.querySelector(".crx-hba__viewport");
  var allCards = Array.prototype.slice.call(track.querySelectorAll(".crx-hba__card"));
  var n = brands.length;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  var activeIdx = n;            /* start at first card of middle set */
  var animating = false;
  var autoTimer = null;
  var hovered = false;

  /* Easing */
  function ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /* Centre a card in the viewport (no animation) */
  function centreOn(idx) {
    var vpW = viewport.offsetWidth;
    var card = allCards[idx];
    var offset = -(card.offsetLeft - (vpW / 2) + (card.offsetWidth / 2));
    track.style.transform = "translateX(" + offset + "px)";
  }

  /* Apply scale + glow — all cards stay fully opaque (black bg images) */
  function applyProximity() {
    allCards.forEach(function(card, i) {
      var dist = Math.abs(i - activeIdx);
      if (dist === 0) {
        card.style.transform = "scale(1.12)";
        card.style.boxShadow = "0 8px 40px rgba(255,255,255,.12), 0 0 0 2px rgba(255,255,255,.15)";
        card.style.borderColor = "rgba(255,255,255,.18)";
        card.querySelector(".crx-hba__card-logo").style.opacity = "1";
        card.querySelector(".crx-hba__card-name").style.opacity = "1";
      } else if (dist === 1) {
        card.style.transform = "scale(0.88)";
        card.style.boxShadow = "none";
        card.style.borderColor = "rgba(255,255,255,.06)";
        card.querySelector(".crx-hba__card-logo").style.opacity = ".45";
        card.querySelector(".crx-hba__card-name").style.opacity = ".45";
      } else {
        card.style.transform = "scale(0.8)";
        card.style.boxShadow = "none";
        card.style.borderColor = "rgba(255,255,255,.03)";
        card.querySelector(".crx-hba__card-logo").style.opacity = ".25";
        card.querySelector(".crx-hba__card-name").style.opacity = ".25";
      }
    });
  }

  /* Silently wrap index back to middle set if we've drifted into a clone */
  function wrapIndex() {
    if (activeIdx < n) {
      activeIdx += n;
      centreOn(activeIdx);
    } else if (activeIdx >= 2 * n) {
      activeIdx -= n;
      centreOn(activeIdx);
    }
  }

  /* Animate from current card to a new index */
  function goTo(idx, callback) {
    if (animating) return;
    animating = true;

    var vpW = viewport.offsetWidth;
    var startCard = allCards[activeIdx];
    var endCard = allCards[idx];
    var startX = -(startCard.offsetLeft - (vpW / 2) + (startCard.offsetWidth / 2));
    var endX = -(endCard.offsetLeft - (vpW / 2) + (endCard.offsetWidth / 2));

    activeIdx = idx;
    applyProximity();

    var startTime = null;
    var duration = 300;

    function step(now) {
      if (!startTime) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var x = startX + (endX - startX) * ease(progress);
      track.style.transform = "translateX(" + x + "px)";
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        animating = false;
        wrapIndex();
        applyProximity();
        if (callback) callback();
      }
    }
    requestAnimationFrame(step);
  }

  function next() { goTo(activeIdx + 1); }
  function prev() { goTo(activeIdx - 1); }

  /* Auto-rotate: advance one card every 2 seconds */
  function startAuto() {
    stopAuto();
    autoTimer = setInterval(function() {
      if (!hovered && !animating) next();
    }, 2000);
  }
  function stopAuto() { clearInterval(autoTimer); }
  function resetAuto() { stopAuto(); startAuto(); }

  /* Arrow click handlers */
  mount.querySelector(".crx-hba__arrow--next").addEventListener("click", function() {
    if (animating) return;
    next();
    resetAuto();
  });
  mount.querySelector(".crx-hba__arrow--prev").addEventListener("click", function() {
    if (animating) return;
    prev();
    resetAuto();
  });

  /* Click: non-active card → focus it; active card → navigate to brand URL */
  allCards.forEach(function(card, i) {
    card.addEventListener("click", function() {
      if (animating) return;
      if (i === activeIdx) {
        var url = card.getAttribute("data-crx-hba-url");
        if (url) window.location.href = url;
        return;
      }
      goTo(i);
      resetAuto();
    });
  });

  /* Pause on hover */
  viewport.addEventListener("mouseenter", function() { hovered = true; });
  viewport.addEventListener("mouseleave", function() { hovered = false; });

  /* Init */
  centreOn(activeIdx);
  applyProximity();
  startAuto();
  window.addEventListener("resize", function() { centreOn(activeIdx); });
}


/* ───────────────────────────────────────────────────
   3-C. HOMEPAGE: FROM THE LAST RIDE TO THE FIRST SKI
   Two image tiles: winter bike storage + nordic shop.
   Styles live in custom.css (search "crx-lrfs").
   Mount (Content > Homepage, above the brands mount):
   <div class="crx-lrfs-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitLastRideFirstSki() {
  var mount = document.querySelector(".crx-lrfs-mount");
  if (!mount) return;

  /* ── Edit these ── */
  var TILES = [
    {
      tag: "Park it for winter",
      head: "Winter bike storage. $250.",
      cta: "See details →",
      url: "/service/winter-storage/",
      img: "https://cdn.shoplightspeed.com/shops/635245/files/78388101/storage-tile.jpg", 
      alt: "Bikes hanging on storage hooks"
    },
    {
      tag: "Prep for ski season",
      head: "The nordic shop is open.",
      cta: "Shop ski →",
      url: "/ski/",
      img: "https://cdn.shoplightspeed.com/shops/635245/files/27159581/1200x1200x1/ski.jpg",
      alt: "Nordic skis at The Cyclery"
    }
  ];

  /* Bike hanging on storage hooks, drawn in lines (no text) */
  var STORAGE_SVG =
    '<svg class="crx-lrfs__graphic" viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10 8h180" opacity=".35"/>' +
      '<path d="M60 8v14a5 5 0 0 1-10 0M140 8v14a5 5 0 0 0 10 0" opacity=".6"/>' +
      '<circle cx="55" cy="60" r="27"/><circle cx="145" cy="60" r="27"/>' +
      '<path d="M55 60l40 2-12-30h44M95 62l29-30M55 60l28-28M124 32l21 28M118 26h14M76 28h16"/>' +
      '<circle cx="95" cy="62" r="5"/>' +
    '</svg>';

  function tileHTML(t) {
    var media = t.img ? '<img class="crx-lrfs__img" src="' + t.img + '" alt="' + t.alt + '" loading="lazy">'
              : t.graphic ? STORAGE_SVG : "";
    return '<a class="crx-lrfs__tile" href="' + t.url + '">' + media +
      '<span class="crx-lrfs__body">' +
        '<span class="crx-lrfs__tag">' + t.tag + '</span>' +
        '<span class="crx-lrfs__head">' + t.head + '</span>' +
        '<span class="crx-lrfs__cta">' + t.cta + '</span>' +
      '</span></a>';
  }

  mount.innerHTML =
    '<section class="crx-lrfs">' +
      '<div class="crx-lrfs__header">' +
        '<h2 class="crx-lrfs__title">From the last ride to the first ski</h2>' +
        '<p class="crx-lrfs__sub">Store your bike for the winter and pick it up tuned and ready on April 1. Then head over to the nordic side for skis, boots and wax.</p>' +
      '</div>' +
      '<div class="crx-lrfs__grid">' + TILES.map(tileHTML).join("") + '</div>' +
    '</section>';
}

/* ───────────────────────────────────────────────────
   3-B. HOMEPAGE BRANDS – GRID
   Static gallery of dark brand cards (no carousel).
   6 per row on desktop, 4 on tablet, 3 on phones.
   Mount: <div class="crx-homebike-alt-b-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitHomeBikeAltB() {
  var mount = document.querySelector(".crx-homebike-alt-b-mount");
  if (!mount) return;

  var CDN = "https://cdn.shoplightspeed.com/shops/635245/files/";
  var brands = [
    { name: "Factor",      url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547498&min=0&max=20000", img: CDN + "75058063/factor.png" },
    { name: "ENVE",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=2818995&min=0&max=20000", img: CDN + "75058062/enve.png" },
    { name: "TIME",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547339&min=0&max=20000", img: CDN + "75058071/time.png" },
    { name: "Look",        url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547338&min=0&max=20000", img: CDN + "75058064/look.png" },
    { name: "Bianchi",     url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547502&min=0&max=20000", img: CDN + "75058058/bianchi.png" },
    { name: "Specialized", url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547244&min=0&max=20000", img: CDN + "75058070/specialized.png" },
    { name: "Colnago",     url: "https://www.thecyclery.ca/service/store-hours/",                              img: CDN + "75058059/colnago.png" },
    { name: "De Rosa",     url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1547503&min=0&max=20000", img: CDN + "75058060/derosa.png" },
    { name: "Scott",       url: "https://www.thecyclery.ca/bike/bicycles/?mode=grid&limit=12&sort=popular&brand=1611752&min=0&max=20000", img: CDN + "75058069/scott.png" },
    { name: "Merckx",      url: "https://www.thecyclery.ca/service/store-hours/",                                                        img: CDN + "75058065/merckx.png" },
    { name: "Ridley",      url: "https://www.thecyclery.ca/service/store-hours/",                                                        img: CDN + "75058067/ridley.png" },
  ];

  function cardHTML(brand) {
    return '<a href="' + brand.url + '" class="crx-hbb__card">' +
      '<img class="crx-hbb__card-logo" src="' + brand.img + '" alt="' + brand.name + '" loading="lazy">' +
      '<span class="crx-hbb__card-name">' + brand.name + '</span>' +
    '</a>';
  }

  /* 12th card fills the grid: 6+6 / 4+4+4 / 3x4 */
  var moreCard =
    '<a href="https://www.thecyclery.ca/service/store-hours/" class="crx-hbb__card crx-hbb__card--more">' +
      '<span class="crx-hbb__more-big">+ More</span>' +
      '<span class="crx-hbb__card-name">We source any build</span>' +
    '</a>';

  mount.innerHTML =
    '<section class="crx-hbb">' +
      '<div class="crx-hbb__header">' +
        '<h2 class="crx-hbb__title">Built around the brands you ride</h2>' +
        '<p class="crx-hbb__sub">We carry the world\'s most elite cycling brands and build every bike to your exact specification. Don\'t see a model in our catalog? We can source and order it for you — <a href="https://www.thecyclery.ca/service/store-hours/" class="crx-hbb__sub-link">contact us</a> to inquire.</p>' +
      '</div>' +
      '<div class="crx-hbb__grid">' + brands.map(cardHTML).join("") + moreCard + '</div>' +
    '</section>';

  var style = document.createElement("style");
  style.textContent =
    '.crx-hbb{padding:24px 56px 40px;text-align:center;width:100%;box-sizing:border-box;' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:#fff}' +
    '.crx-hbb__header{max-width:960px;margin:0 auto 24px}' +
    '.crx-hbb__title{font-size:clamp(22px,3.6vw,34px);font-weight:900;margin:0 0 12px;line-height:1.1;color:#111}' +
    '.crx-hbb__sub{font-size:15px;line-height:1.55;opacity:.65;margin:0;color:#333}' +
    '.crx-hbb__sub-link{color:#111;font-weight:700;text-decoration:underline;text-underline-offset:2px}' +

    '.crx-hbb__grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;max-width:1328px;margin:0 auto}' +
    '.crx-hbb .crx-hbb__card{aspect-ratio:4/5;background:#000;border-radius:4px;' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;' +
      'text-decoration:none;color:#fff;transition:transform .3s ease,box-shadow .3s ease}' +
    '.crx-hbb .crx-hbb__card:hover{transform:translateY(-4px);box-shadow:0 10px 30px rgba(0,0,0,.3)}' +
    '.crx-hbb .crx-hbb__card-logo{width:50%;max-width:100px;aspect-ratio:1;height:auto;object-fit:contain;margin:0;opacity:.9}' +
    '.crx-hbb .crx-hbb__card-name{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.7);padding:0 8px}' +
    '.crx-hbb .crx-hbb__card--more{background:#A41314}' +
    '.crx-hbb .crx-hbb__card--more .crx-hbb__card-name{color:rgba(255,255,255,.85)}' +
    '.crx-hbb .crx-hbb__more-big{font-size:clamp(18px,2vw,24px);font-weight:900;color:#fff}' +


    '@media(max-width:1024px){.crx-hbb__grid{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
    '@media(max-width:640px){' +
      '.crx-hbb{padding:16px 16px 32px}' +
      '.crx-hbb__grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}' +
      '.crx-hbb .crx-hbb__card{gap:6px}' +
      '.crx-hbb .crx-hbb__card-name{font-size:10px}' +
    '}' +
    '@media(prefers-reduced-motion:reduce){.crx-hbb .crx-hbb__card:hover{transform:none}}';

  document.head.appendChild(style);
}


/* ───────────────────────────────────────────────────
   4. CONTACT PAGE – BIKE REQUEST CTA
   Renders a styled section with a button that opens
   the existing request modal (Section 1).
   Requires BOTH mounts on the contact page:
     <div class="crx-rqnl-mount"></div>
     <div class="crx-contact-bikereq-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitContactBikeRequest() {
  var mount = document.querySelector(".crx-contact-bikereq-mount");
  if (!mount) return;

  mount.innerHTML =
    '<section class="crx-cbr">' +
      '<div class="crx-cbr__inner">' +
        '<p class="crx-cbr__kicker">Custom Bike Inquiry</p>' +
        '<h2 class="crx-cbr__title">Looking for a specific build?</h2>' +
        '<p class="crx-cbr__sub">We work with the world\'s top cycling brands and can source models that may not appear in our online catalog. Tell us what you\'re looking for and we\'ll take it from there.</p>' +
        '<button type="button" class="crx-cbr__btn">Get a custom quote</button>' +
      '</div>' +
    '</section>';

  /* ── inject styles ── */
  var style = document.createElement("style");
  style.textContent =
    '.crx-cbr{padding:0 0 32px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;' +
      'box-sizing:border-box}' +
    '.crx-cbr__inner{background:#dddddd;border:1px solid rgba(0,0,0,.08);border-radius:12px;' +
      'padding:32px 28px;text-align:left}' +
    '.crx-cbr__kicker{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;opacity:.5;margin:0 0 8px}' +
    '.crx-cbr__title{font-size:clamp(20px,3vw,26px);font-weight:900;margin:0 0 10px;line-height:1.15;color:#111}' +
    '.crx-cbr__sub{font-size:14px;line-height:1.6;opacity:.65;margin:0 0 20px;color:#333}' +
    '.crx-cbr__btn{display:inline-block;padding:11px 26px;border-radius:999px;font-size:14px;font-weight:800;' +
      'letter-spacing:.02em;background:#111;color:#fff;border:none;cursor:pointer;' +
      'font-family:inherit;transition:opacity .2s}' +
    '.crx-cbr__btn:hover{opacity:.78}';

  /* hide the modal's own trigger button — our CTA replaces it */
  var modalBtn = document.querySelector(".crx-rqnl__open");
  if (modalBtn) modalBtn.style.display = "none";

  document.head.appendChild(style);

  /* ── open the existing request modal when button is clicked ── */
  mount.querySelector(".crx-cbr__btn").addEventListener("click", function() {
    var modal = document.querySelector(".crx-rqnl__modal");
    if (modal) {
      modal.classList.add("crx-rqnl__modal--open");
      modal.setAttribute("aria-hidden", "false");
    }
  });
}


/* ───────────────────────────────────────────────────
   5-A. DONATION SECTION – BOLD STATEMENT
   Dark full-width banner, large type, strong presence.
   Feels like a team announcement / race-day energy.
   Mount: <div class="crx-donate-a-mount"></div>
   ─────────────────────────────────────────────────── */
function crxDonateHTML(prefix) {
  return '<section class="' + prefix + '">' +
    '<div class="' + prefix + '__inner">' +
      '<div class="' + prefix + '__watermark" aria-hidden="true">' +
        '<span class="' + prefix + '__wm-line1">Cyclery Racing -</span>' +
        '<span class="' + prefix + '__wm-line2">Abacus Data</span>' +
      '</div>' +
      '<div class="' + prefix + '__content">' +
        '<h3 class="' + prefix + '__tagline">BEHIND EVERY FINISH LINE IS A TEAM THAT BELIEVED.</h3>' +
        '<p class="' + prefix + '__sub">The Cyclery Racing is one of Canada\u2019s oldest women\u2019s road programs. Your support keeps Cyclery Racing on the start line at prestigious events like the Tour de Gatineau UCI races, and gives ambitious riders the resources to chase their potential.</p>' +
        '<div class="' + prefix + '__actions">' +
          '<a href="https://www.zeffy.com/en-CA/donation-form/the-cyclery-racing" target="_blank" rel="noopener" class="' + prefix + '__btn">Donate</a>' +
          '<a href="https://www.cycleryracing.ca" target="_blank" rel="noopener" class="' + prefix + '__link">VISIT CYCLERYRACING.CA</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</section>';
}

/* ── shared base CSS (layout only, no colors) ── */
function crxDonateBaseCSS(p) {
  return '.' + p + '{display:block;padding:0 20px;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;box-sizing:border-box;width:100%}' +
    '.' + p + '__inner{border-radius:6px;padding:48px 56px 40px;position:relative;overflow:hidden;max-width:1200px;margin:0 auto;text-align:center}' +
    '.' + p + '__watermark{pointer-events:none;margin:0 0 12px}' +
    '.' + p + '__wm-line1,.' + p + '__wm-line2{display:block;font-weight:900;line-height:.9;letter-spacing:-.03em}' +
    '.' + p + '__wm-line1{font-size:120px}' +
    '.' + p + '__wm-line2{font-size:120px}' +
    '.' + p + '__content{position:relative;z-index:2}' +
    '.' + p + '__tagline{font-size:14px;font-weight:800;letter-spacing:.06em;margin:0 0 8px;text-transform:uppercase}' +
    '.' + p + '__sub{font-size:15px;line-height:1.55;margin:0 auto 56px;max-width:660px}' +
    '.' + p + '__actions{display:flex;flex-direction:column;align-items:center;gap:12px}' +
    '.' + p + '__btn{display:inline-block;padding:20px 88px;font-size:32px;font-weight:700;border-radius:6px;text-decoration:none;transition:opacity .2s,transform .2s;letter-spacing:.01em}' +
    '.' + p + '__btn:hover{opacity:.85;transform:scale(1.03)}' +
    '.' + p + '__link{font-size:12px;font-weight:700;text-decoration:underline;text-underline-offset:3px;letter-spacing:.08em;transition:opacity .2s}' +
    '.' + p + '__link:hover{opacity:.6}' +
    '@media(max-width:900px){' +
      '.' + p + '__wm-line1,.' + p + '__wm-line2{font-size:80px}' +
    '}' +
    '@media(max-width:640px){' +
      '.' + p + '__inner{padding:28px 20px 24px}' +
      '.' + p + '__wm-line1,.' + p + '__wm-line2{font-size:48px}' +
      '.' + p + '__tagline{font-size:11px}' +
      '.' + p + '__sub{font-size:13px;margin-bottom:32px}' +
      '.' + p + '__btn{padding:14px 52px;font-size:22px}' +
    '}' +
    '@media(max-width:400px){' +
      '.' + p + '__wm-line1,.' + p + '__wm-line2{font-size:36px}' +
    '}';
}

/* 5-A  PINK version — only #f07ded bg + #bd48ba text, nothing else */
function crxInitDonateA() {
  var mount = document.querySelector(".crx-donate-a-mount");
  if (!mount) return;
  mount.innerHTML = crxDonateHTML("crx-dna");
  var style = document.createElement("style");
  style.textContent =
    '.crx-donate-a-mount{display:block!important;width:100%!important;overflow:visible!important}' +
    crxDonateBaseCSS("crx-dna") +
    '.crx-dna__inner{background:#f07ded}' +
    '.crx-dna__wm-line1,.crx-dna__wm-line2{color:#bd48ba}' +
    '.crx-dna__tagline{color:#bd48ba}' +
    '.crx-dna__sub{color:#bd48ba}' +
    '.crx-dna__btn{background:#bd48ba;color:#f07ded}' +
    '.crx-dna__link{color:#bd48ba}';
  document.head.appendChild(style);
}


/* ───────────────────────────────────────────────────
   5-B. DONATION SECTION – BLACK + WHITE
   Same layout as Option A but #111 bg, white headings,
   grey body text.
   Mount: <div class="crx-donate-b-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitDonateB() {
  var mount = document.querySelector(".crx-donate-b-mount");
  if (!mount) return;
  mount.innerHTML = crxDonateHTML("crx-dnb");
  var style = document.createElement("style");
  style.textContent =
    '.crx-donate-b-mount{display:block!important;width:100%!important;overflow:visible!important}' +
    crxDonateBaseCSS("crx-dnb") +
    '.crx-dnb__inner{background:#111}' +
    '.crx-dnb__wm-line1,.crx-dnb__wm-line2{color:rgba(255,255,255,.12)}' +
    '.crx-dnb__tagline{color:#fff}' +
    '.crx-dnb__sub{color:rgba(255,255,255,.55)}' +
    '.crx-dnb__btn{background:#fff;color:#111}' +
    '.crx-dnb__link{color:rgba(255,255,255,.5)}';
  document.head.appendChild(style);
}


/* ───────────────────────────────────────────────────
   5-C. DONATION SECTION – SPLIT / ABSTRACT
   Two-column layout with text left and a geometric
   accent block on the right. Personality without photos.
   Mount: <div class="crx-donate-c-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitDonateC() {
  var mount = document.querySelector(".crx-donate-c-mount");
  if (!mount) return;

  mount.innerHTML =
    '<section class="crx-dnc">' +
      '<div class="crx-dnc__inner">' +
        '<div class="crx-dnc__text">' +
          '<p class="crx-dnc__kicker">Cyclery Racing</p>' +
          '<h2 class="crx-dnc__title">Behind every finish line is a team that believed.</h2>' +
          '<p class="crx-dnc__sub">The Cyclery Racing &mdash; Abacus Data team competes across Canada\'s top cycling events. Your support keeps us on the start line.</p>' +
          '<div class="crx-dnc__actions">' +
            '<a href="https://www.zeffy.com/en-CA/donation-form/the-cyclery-racing" target="_blank" rel="noopener" class="crx-dnc__btn">Donate &rarr;</a>' +
            '<a href="https://www.thecyclery.ca" class="crx-dnc__link">The Cyclery</a>' +
          '</div>' +
        '</div>' +
        '<div class="crx-dnc__visual" aria-hidden="true">' +
          '<div class="crx-dnc__block crx-dnc__block--1"></div>' +
          '<div class="crx-dnc__block crx-dnc__block--2"></div>' +
          '<div class="crx-dnc__block crx-dnc__block--3"></div>' +
          '<span class="crx-dnc__visual-label">EST. 2024</span>' +
        '</div>' +
      '</div>' +
    '</section>';

  var style = document.createElement("style");
  style.textContent =
    '.crx-donate-c-mount{display:block!important;width:100%!important;overflow:visible!important}' +
    '.crx-dnc{display:block;padding:0 20px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;box-sizing:border-box;width:100%}' +
    '.crx-dnc__inner{display:flex;align-items:center;gap:48px;max-width:1000px;margin:0 auto;' +
      'background:#fafafa;border:1px solid rgba(0,0,0,.07);border-radius:6px;padding:44px 40px;overflow:hidden}' +

    '.crx-dnc__text{flex:1;min-width:0}' +
    '.crx-dnc__kicker{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.14em;opacity:.4;margin:0 0 10px}' +
    '.crx-dnc__title{font-size:clamp(20px,3vw,26px);font-weight:900;margin:0 0 12px;line-height:1.2;color:#111}' +
    '.crx-dnc__sub{font-size:14px;line-height:1.65;opacity:.55;margin:0 0 24px;color:#333}' +
    '.crx-dnc__actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap}' +
    '.crx-dnc__btn{display:inline-block;padding:11px 26px;border-radius:999px;font-size:14px;font-weight:800;' +
      'letter-spacing:.02em;background:#111;color:#fff;text-decoration:none;transition:opacity .2s}' +
    '.crx-dnc__btn:hover{opacity:.78}' +
    '.crx-dnc__link{font-size:13px;font-weight:700;color:#111;text-decoration:underline;text-underline-offset:2px;transition:opacity .2s}' +
    '.crx-dnc__link:hover{opacity:.55}' +

    /* abstract geometric accent */
    '.crx-dnc__visual{position:relative;flex:0 0 220px;height:200px}' +
    '.crx-dnc__block{position:absolute;border-radius:4px}' +
    '.crx-dnc__block--1{width:140px;height:140px;background:#111;top:10px;left:40px;opacity:.9}' +
    '.crx-dnc__block--2{width:100px;height:100px;background:#333;top:50px;left:90px;opacity:.7}' +
    '.crx-dnc__block--3{width:60px;height:60px;background:#666;top:0;left:10px;opacity:.5}' +
    '.crx-dnc__visual-label{position:absolute;bottom:8px;right:0;font-size:10px;font-weight:800;letter-spacing:.14em;opacity:.25;text-transform:uppercase}' +

    '@media(max-width:720px){' +
      '.crx-dnc__inner{flex-direction:column;gap:28px;padding:32px 24px}' +
      '.crx-dnc__visual{flex:0 0 auto;width:100%;height:120px}' +
      '.crx-dnc__block--1{width:100px;height:100px;left:calc(50% - 30px);top:5px}' +
      '.crx-dnc__block--2{width:70px;height:70px;left:calc(50% + 20px);top:30px}' +
      '.crx-dnc__block--3{width:45px;height:45px;left:calc(50% - 70px);top:0}' +
    '}';

  document.head.appendChild(style);
}

/* ───────────────────────────────────────────────────
   6. MAURTEN BICARB GUIDE
   Loads only on pages containing:
   <div id="bicarb-guide"></div>
   ─────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {
  crxInitMaurtenBicarbGuide();
});

function crxInitMaurtenBicarbGuide() {
  var mount = document.getElementById("bicarb-guide");
  if (!mount) return;

  var stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.type = "text/css";
  stylesheet.href = "https://www.maurten.com/assets/bicarb-guide/css/guide.css";
  document.head.appendChild(stylesheet);

  crxInjectBicarbAccordions(mount);

  var script = document.createElement("script");
  script.src = "https://www.maurten.com/assets/bicarb-guide/js/guide.js";
  script.defer = true;

  script.onload = function () {
    guide.init({
      wrapperElementId: "#bicarb-guide",
      language: "EN",
      products: {
        bicarb_15: {
          url: "https://www.thecyclery.ca/maurten-bicarb-system.html?id=119035500&quantity=1",
          description: "Box of 4 servings",
          text: "The Maurten Bicarb System is an advanced sports fuel designed to help athletes push the boundaries of effort and power during high-intensity exercise."
        },
        bicarb_19: {
          url: "https://www.thecyclery.ca/maurten-bicarb-system.html?id=119035501&quantity=1",
          description: "Box of 4 servings",
          text: "The Maurten Bicarb System is an advanced sports fuel designed to help athletes push the boundaries of effort and power during high-intensity exercise."
        },
        bicarb_22: {
          url: "https://www.thecyclery.ca/maurten-bicarb-system.html?id=119035499&quantity=1",
          description: "Box of 4 servings",
          text: "The Maurten Bicarb System is an advanced sports fuel designed to help athletes push the boundaries of effort and power during high-intensity exercise."
        }
      }
    });
  };

  document.head.appendChild(script);
}

function crxInjectBicarbAccordions(mount) {
  if (document.getElementById("crx-bicarb-acc-styles")) return;

  var style = document.createElement("style");
  style.id = "crx-bicarb-acc-styles";
  style.textContent =
    '.crx-bicarb-acc{max-width:760px;margin:32px 0 16px;font-family:inherit;color:#111;text-align:left}' +
    '.crx-bicarb-acc__intro{font-size:15px;line-height:1.6;color:#333;margin:0 0 24px}' +
    '.crx-bicarb-acc__intro p{margin:0 0 12px}' +
    '.crx-bicarb-acc__intro p:last-child{margin-bottom:0}' +
    '.crx-bicarb-acc__item{border-bottom:1px solid #e5e5e5}' +
    '.crx-bicarb-acc__item:first-child{border-top:1px solid #e5e5e5}' +
    '.crx-bicarb-acc__sum{list-style:none;cursor:pointer;padding:18px 8px;font-size:16px;font-weight:600;display:flex;justify-content:space-between;align-items:center;gap:12px}' +
    '.crx-bicarb-acc__sum::-webkit-details-marker{display:none}' +
    '.crx-bicarb-acc__sum::after{content:"+";font-size:22px;font-weight:400;line-height:1;transition:transform .2s ease}' +
    '.crx-bicarb-acc__item[open] .crx-bicarb-acc__sum::after{content:"–"}' +
    '.crx-bicarb-acc__body{padding:0 8px 20px;font-size:15px;line-height:1.6;color:#333}' +
    '.crx-bicarb-acc__body p{margin:0 0 12px}' +
    '.crx-bicarb-acc__body p:last-child{margin-bottom:0}';
  document.head.appendChild(style);

  var wrap = document.createElement("section");
  wrap.className = "crx-bicarb-acc";
  wrap.innerHTML =
    '<div class="crx-bicarb-acc__intro">' +
      '<p>The Maurten Bicarb System does for bicarbonate what Maurten Gel 100 and Drink Mixes did for carbohydrates — use Hydrogel Technology to encapsulate the bicarb and carry it through the stomach to be absorbed.</p>' +
      '<p>Lactate is not the enemy — it\u2019s a fuel source generated during all-out, high-intensity exercise. It\u2019s the increase in acidity during these efforts that overwhelms the muscles and leads to exhaustion. Large doses of sodium bicarbonate counteract the negative effects of the rising acidity, but there\u2019s always been a catch — stomach issues that cancel out any performance gains.</p>' +
      '<p>The Bicarb System cracks the code to deliver the smoothest, most effective bicarb experience ever.</p>' +
    '</div>' +
    '<details class="crx-bicarb-acc__item">' +
      '<summary class="crx-bicarb-acc__sum">Ingredients</summary>' +
      '<div class="crx-bicarb-acc__body">' +
        '<p>Bicarb System is a carbohydrate hydrogel mix with bicarbonate.</p>' +
        '<p>Sugars (maltodextrin, fructose), sodium bicarbonate, modified starch, hydroxypropyl cellulose, magnesium stearate, flavor, xanthan gum, silicon dioxide.</p>' +
        '<p><strong>High sodium content. Max 2 servings per week.</strong></p>' +
      '</div>' +
    '</details>' +
    '<details class="crx-bicarb-acc__item">' +
      '<summary class="crx-bicarb-acc__sum">What is the Maurten Bicarb System?</summary>' +
      '<div class="crx-bicarb-acc__body">' +
        '<p>The Maurten Bicarb System combines sodium bicarbonate with a specially formulated hydrogel to support high-intensity performance by helping to buffer the acid produced by active muscles during intense exercise. It is designed to make high bicarbonate doses more tolerable compared to traditional methods.</p>' +
        '<p>Bicarbonate can be used in training and racing for sports that require intermittent or constant intensity near or above the anaerobic threshold — such as cycling, middle-distance running, rowing, swimming, team sports, and combat sports. It can also be used in threshold (interval) training for all types of endurance sports.</p>' +
        '<p>During endurance events with periods of intense exercise or when athletes are able to maintain intensities at a high percentage of their maximal aerobic capacity, sodium bicarbonate has the potential to improve performance. This is currently an area of intense and ongoing research.</p>' +
      '</div>' +
    '</details>' +
    '<details class="crx-bicarb-acc__item">' +
      '<summary class="crx-bicarb-acc__sum">Who is the Bicarb System intended for?</summary>' +
      '<div class="crx-bicarb-acc__body">' +
        '<p>It is designed for athletes performing near or above their anaerobic threshold — such as in middle-distance running, rowing, cycling, or intense interval training. It is <strong>not primarily a carbohydrate fuel</strong> but a tool for specific performance demands.</p>' +
      '</div>' +
    '</details>' +
    '<details class="crx-bicarb-acc__item">' +
      '<summary class="crx-bicarb-acc__sum">How does the Maurten Bicarb System work?</summary>' +
      '<div class="crx-bicarb-acc__body">' +
        '<p>Maurten Hydrogel Technology helps with the ingestion of the mini tablets and protects them from dissolving prematurely in the stomach. Because of their small size, the mini tablets are not caught in the stomach like capsules. This results in a more controlled transfer from the stomach to the intestine where they gradually disintegrate, and the sodium bicarbonate is absorbed.</p>' +
      '</div>' +
    '</details>';

  mount.insertAdjacentElement("beforebegin", wrap);
}

// MESSAGE BAR JS TO MAKE IT CLICKABLE! 
document.addEventListener("DOMContentLoaded", () => {
  // Where a click on the red announcement bar goes. Update when the bar text changes.
  if (window.crxBXMode) return;   /* Boxing Day handles the bar itself */
  const destination = window.crxGGOn ? "/service/gift-guide/" : (typeof crxBFLive === "function" && crxBFLive()) ? "/service/black-friday-2026/" : "/service/winter-storage/";

  // Look for the element containing the announcement text near the top of the page
  const candidates = document.querySelectorAll("body *");

  for (const element of candidates) {
    const text = element.textContent?.trim();

    if (
      text &&
      text.length < 150 &&
      element.getBoundingClientRect().top < 150
    ) {
      const style = window.getComputedStyle(element);

      // Ignore hidden elements
      if (style.display === "none" || style.visibility === "hidden") continue;

      // Find the smallest element containing the announcement
      const childHasSameText = [...element.children].some(
        (child) => child.textContent?.trim() === text
      );

      if (!childHasSameText) {
        element.style.cursor = "pointer";
        element.setAttribute("role", "link");
        element.setAttribute("tabindex", "0");

        const goToPage = () => {
          window.location.href = destination;
        };

        element.addEventListener("click", goToPage);

        element.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            goToPage();
          }
        });

        break;
      }
    }
  }
});
/* ───────────────────────────────────────────────────
   WINTER STORAGE PAGE  (/service/winter-storage/)
   Mount: <div class="crx-ws-mount"></div>
   Add  crxInitWinterStorage();  to the DOMContentLoaded list at the top.
   ─────────────────────────────────────────────────── */
function crxInitWinterStorage() {
  const mount = document.querySelector(".crx-ws-mount");
  if (!mount) return;

  /* ── Edit these ── */
  const HOURS = "Mon–Fri 10am–6pm · Sat 10am–5pm · Sun closed";
  const PHOTO_URL = "";               // shop photo URL; leave "" to hide the photo
  const PHONE = "(613) 730-2856";
  const PHONE_LINK = "tel:+16137302856";
  const ADDRESS = "1115 Bank Street, Ottawa ON K1S 3X4";
  const MAPS = "https://maps.google.com/?q=1115+Bank+Street+Ottawa+ON+K1S+3X4";

  /* Font: Open Sauce Sans (same family as Canva's Open Sauce) */
  if (!document.querySelector("link[data-crx-ws-fonts]")) {
    [400, 600, 700, 900].forEach((w) => {
      const f = document.createElement("link");
      f.rel = "stylesheet";
      f.href = `https://cdn.jsdelivr.net/npm/@fontsource/open-sauce-sans@5/${w}.css`;
      f.setAttribute("data-crx-ws-fonts", "");
      document.head.appendChild(f);
    });
  }

  /* Page tweaks: hide the theme's plain title, let the content go full width */
  const intro = document.querySelector(".text-page__intro h1");
  if (intro) intro.style.display = "none";
  const section = mount.closest(".text-page__content");
  if (section) {
    section.classList.remove("container", "max-width-sm", "padding-top-lg", "padding-bottom-xl");
  }

  const tick = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B10D0E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"></path></svg>`;
  const tuneItems = [
    "Wheel truing (off bike)",
    "Brake adjustments",
    "Gear adjustments",
    "Chain lubrication",
    "Safety check of all bolts and quick releases",
    "Tire inflation",
    "Bike cleaning",
    "Drivetrain removed, soaked and cleaned in our parts washer",
    "Hub adjustment",
  ];

  const sideTop = PHOTO_URL
    ? `<div class="crx-ws__photo" role="img" aria-label="A mechanic working on a bike at The Cyclery" style="background-image:url('${PHOTO_URL}')"></div>`
    : `<div class="crx-ws__note">
         <h3 class="crx-ws__display">Ready before everyone else.</h3>
         <p>Skip the spring tune-up rush. Your bike is serviced and waiting when the first nice day hits.</p>
       </div>`;

  mount.innerHTML = `
  <div class="crx-ws">

    <section class="crx-ws__wrap crx-ws__hero">
      <div class="crx-ws__hero-copy">
        <p class="crx-ws__badge">Winter Storage 2026–27</p>
        <h1 class="crx-ws__display crx-ws__h1">Hang it up<br>for winter.</h1>
        <p class="crx-ws__lead">The warm days are behind us. Leave your bike on one of our hooks until April 1 and pick it up tuned, clean and ready to ride.</p>
        <div class="crx-ws__btns">
          <a class="crx-ws__btn crx-ws__btn--line" href="${PHONE_LINK}">Call ${PHONE}</a>
        </div>
      </div>
      <div class="crx-ws__tag-col" aria-label="Winter storage: $250, Level 2 Tune included, ready by April 1, 2027">
        <div class="crx-ws__hook" aria-hidden="true"></div>
        <div class="crx-ws__tag">
          <div class="crx-ws__tag-hole" aria-hidden="true"></div>
          <div class="crx-ws__tag-top"><span class="crx-ws__tag-brand">THE CYCLERY</span><span class="crx-ws__tag-hookno">Hook # ____</span></div>
          <div class="crx-ws__tag-rule"></div>
          <span class="crx-ws__tag-label">Winter storage</span>
          <span class="crx-ws__display crx-ws__tag-price">$250</span>
          <ul class="crx-ws__ticks">
            <li>${tick}Level 2 Tune included ($150 value)</li>
            <li>${tick}Stored indoors</li>
            <li>${tick}Ready by April 1, 2027</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="crx-ws__strip">
      <div class="crx-ws__wrap crx-ws__strip-grid">
        <div class="crx-ws__stat"><span class="crx-ws__display crx-ws__stat-big">$250</span><span class="crx-ws__stat-small">One price for the whole season</span></div>
        <div class="crx-ws__stat"><span class="crx-ws__display crx-ws__stat-big">Tune 2</span><span class="crx-ws__stat-small">Included with your storage</span></div>
        <div class="crx-ws__stat"><span class="crx-ws__display crx-ws__stat-big">Apr 1</span><span class="crx-ws__stat-small">Pick up, ready to ride</span></div>
      </div>
    </section>

    <section class="crx-ws__wrap crx-ws__section">
      <h2 class="crx-ws__display crx-ws__h2">Your bike's winter, sorted.</h2>
      <div class="crx-ws__steps">
        <div class="crx-ws__step crx-ws__step--now"><span class="crx-ws__step-when">Now</span><h3>Drop it off</h3><p>Any time during store hours, no appointment needed. Take off lights, bags and computers first.</p></div>
        <div class="crx-ws__step"><span class="crx-ws__step-when">Winter</span><h3>It hangs with us</h3><p>Stored indoors, Level 2 Tune included.</p></div>
        <div class="crx-ws__step"><span class="crx-ws__step-when">Before pickup</span><h3>We give you a heads-up</h3><p>We contact you 5 days ahead. Your bike gets cleaned, charged and aired up.</p></div>
        <div class="crx-ws__step"><span class="crx-ws__step-when">By April 1</span><h3>Ride away</h3><p>First nice day of spring, you're ready before everyone else.</p></div>
      </div>
    </section>

    <section class="crx-ws__wrap crx-ws__tune-row">
      <div class="crx-ws__tune">
        <div class="crx-ws__tune-head">LEVEL 2 TUNE</div>
        <div class="crx-ws__tune-price"><s>$150.00</s><strong>Included</strong><span>with Winter Storage</span></div>
        <ul>${tuneItems.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>
      <div class="crx-ws__side">
        ${sideTop}
        <div class="crx-ws__addons">
          <div><h3>Optional add-ons</h3><p class="crx-ws__addons-sub">Ask at drop-off.</p></div>
          <div class="crx-ws__chips"><span class="crx-ws__chip">Sealant refresh · $40</span><span class="crx-ws__chip">Chain wax · $40</span></div>
        </div>
      </div>
    </section>

    <section class="crx-ws__wrap">
      <h2 class="crx-ws__display crx-ws__h2" style="font-size:clamp(28px,5vw,36px)">Good to know</h2>
      <div class="crx-ws__faq">
        <div><h3>One price for the season</h3><p>$250 no matter when you drop off or pick up.</p></div>
        <div><h3>E-bikes</h3><p>For battery safety we accept Specialized, Bosch, Shimano and TQ systems only. No throttle e-bikes.</p></div>
        <div><h3>Late pickup</h3><p>Bikes not picked up by April 1, 2027 are charged $10 per day.</p></div>
      </div>
    </section>

    <section class="crx-ws__visit" id="crx-ws-visit">
      <div class="crx-ws__wrap crx-ws__visit-row">
        <div class="crx-ws__visit-copy">
          <h2 class="crx-ws__display">Bring it in.</h2>
          <p>Drop off any time during store hours: ${HOURS}<br>${ADDRESS}<br>Questions? Give us a call before you come in.</p>
        </div>
        <div class="crx-ws__btns">
          <a class="crx-ws__btn crx-ws__btn--red" href="${MAPS}" target="_blank" rel="noopener">Get directions</a>
          <a class="crx-ws__btn crx-ws__btn--light" href="${PHONE_LINK}">Call ${PHONE}</a>
        </div>
      </div>
    </section>

  </div>`;
}
/* ───────────────────────────────────────────────────
   HOMEPAGE HERO BANNER → WINTER STORAGE (whole banner clickable)
   ─────────────────────────────────────────────────── */
function crxInitHeroLink() {
  const hero = document.querySelector("section.hero");
  if (!hero) return;
  const a = document.createElement("a");
  a.href = "/giftcard/";                       /* bottom banner = gift cards */
  a.setAttribute("aria-label", "Gift cards");
  a.style.cssText = "position:absolute;inset:0;z-index:5;";
  hero.style.position = "relative";
  hero.appendChild(a);
}

/* ───────────────────────────────────────────────────
   7. SALE / CYBER MONDAY TAGS (product cards + product pages)
   Only products listed below get a custom tag. Everything else
   keeps Lightspeed's normal "Sale" badge.
   Works anywhere a product card shows: homepage featured products,
   categories, search, the Cyber Monday page.
   Dates are Toronto time. To preview a tag before its start date,
   add ?crxbf=preview to the page URL (only you see it).
   ─────────────────────────────────────────────────── */
function crxInitSaleBadges() {
  var BF_START = "2026-11-20T00:00:00-05:00";
  var BF_END   = "2026-12-01T00:00:00-05:00";

  /* ── Edit these ──
     slug  = end of the product link without ".html"
             thecyclery.ca/bont-riot-g-mtb-shoe.html → "bont-riot-g-mtb-shoe"
     label = tag text. "{pct}" is replaced by the real % off (needs a
             crossed-out price; if there isn't one, no tag shows). */
  var TAGS = [
    /* Bont demo for Vince: on now */
    { slug: "bont-riot-g-mtb-shoe",     label: "Cyber Monday −{pct}%", start: "2026-11-17T00:00:00-05:00", end: BF_END },
    { slug: "bont-riot-24-road-shoe",   label: "Cyber Monday −{pct}%", start: "2026-11-17T00:00:00-05:00", end: BF_END },
    { slug: "bont-vaypor-sl-road-shoe", label: "Cyber Monday −{pct}%", start: "2026-11-17T00:00:00-05:00", end: BF_END }

    /* Cyber Monday products: add one line per product, e.g.
    ,{ slug: "wahoo-kickr-core-2-w-zwift-cogo", label: "Cyber Monday −{pct}%", start: BF_START, end: BF_END } */
  ];

  /* Special-order note: replaces Lightspeed's plain "On backorder" text
     on these products (only sizes with backorders on show it). */
  var SPECIAL_ORDER_BF = Date.now() < Date.parse(BF_END);  /* Black Friday wording until Nov 30, regular wording after */
  var SPECIAL_ORDER = {
    match: /^bont-/,
    stock: "Not in stock · Special order",
    text: SPECIAL_ORDER_BF
      ? "Special order · Final sale. We order your size in early December; it's ready for pickup or shipped no later than December 24. Special orders can't be returned, refunded or exchanged."
      : "Special order. We order your size from Bont and email you when it's in, ready for pickup or shipping. Special orders can't be returned, refunded or exchanged.",
    cart: SPECIAL_ORDER_BF
      ? "Special order · Final sale. Ready or shipped by December 24. We'll email you when it's in."
      : "Special order. We'll email you when it's in.",
    end: "2099-01-01T00:00:00-05:00"
  };

  /* One-off bikes. sold: true shows SOLD in black. */
  var DOOR_CRASHERS = [
    /* one: true = only one left, tag says "Only 1" */
    { slug: "25-specialized-tarmac-sl8-sw-di2-sildst-dovgry-blk", one: true,  sold: false }, /* 56 */
    { slug: "",                                                 one: true,  sold: false }, /* 3T Exploro GRX, 56: not on eCom yet */
    { slug: "26-bianchi-sprint-105-di2",                        one: false, sold: false }, /* 53, 55 */
    { slug: "look-795-blade-2-road-frame",                      one: false, sold: false }, /* S, M */
    { slug: "bianchi-specialissima-rc-frameset-miami-drip",     one: true,  sold: false }, /* 50 */
    { slug: "enve-melee-frameset",                              one: false, sold: false }, /* 52, 54, 56 */
    { slug: "open-up-frameset",                                 one: true,  sold: false }  /* XL */
  ];
  window.CRX_DOOR_CRASHERS = DOOR_CRASHERS; /* shared with the Cyber Monday page */

  var DC_START = "2026-11-17T00:00:00-05:00";
  var DC_LABEL = "Cyber Monday · Only 1 · Final sale";
  var DC_LABEL_FEW = "Cyber Monday · Final sale";
  var DC_NOTE = "Cyber Monday · Final sale. Limited stock. No returns, refunds or exchanges.";

  var preview = /[?&]crxbf=preview/.test(location.search);
  var now = Date.now();
  function live(start, end) {
    return preview || (now >= Date.parse(start) && now < Date.parse(end));
  }
  function slugOf(href) {
    return (href || "").split("?")[0].split("#")[0].split("/").pop().replace(/\.html$/, "");
  }
  function num(el) {
    if (!el) return 0;
    return parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
  }

  /* Returns {text, sold} or null */
  function labelFor(slug, oldEl, newEl) {
    var i;
    for (i = 0; i < DOOR_CRASHERS.length; i++) {
      var d = DOOR_CRASHERS[i];
      if (d.slug && d.slug === slug && live(DC_START, BF_END)) {
        if (d.sold) return { text: "Sold", sold: true };
        var w0 = num(oldEl), i0 = num(newEl), dp = w0 && i0 && i0 < w0 ? Math.round((1 - i0 / w0) * 100) : 0;
        return { text: "Cyber Monday" + (dp > 20 ? " −" + dp + "%" : "") + (d.one ? " · Only 1" : " · Final sale"), sold: false };
      }
    }
    for (i = 0; i < TAGS.length; i++) {
      var t = TAGS[i];
      if (t.slug !== slug || !live(t.start, t.end)) continue;
      if (t.label.indexOf("{pct}") === -1) return { text: t.label, sold: false };
      var was = num(oldEl), is = num(newEl);
      if (!was || !is || is >= was) return null;
      return { text: t.label.replace("{pct}", Math.round((1 - is / was) * 100)), sold: false };
    }
    return null;
  }
  function paint(badge, lab) {
    if (badge.textContent !== lab.text) badge.textContent = lab.text; /* avoid re-triggering the observer */
    badge.classList.add("crx-bf-badge");
    badge.classList.toggle("crx-bf-badge--sold", lab.sold);
  }

  function doCards() {
    var cards = document.querySelectorAll(".prod-card");
    Array.prototype.forEach.call(cards, function (card) {
      var link = card.querySelector('a[href$=".html"]');
      if (!link) return;
      var lab = labelFor(slugOf(link.href), card.querySelector(".prod-card__old-price"), card.querySelector(".prod-card__price"));
      if (!lab) return;
      if (!lab.sold && card.className.indexOf("crx-bf-card") === -1) card.className += " crx-bf-card";
      var badge = card.querySelector(".prod-card__badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "prod-card__badge";
        card.insertBefore(badge, card.firstChild);
      }
      paint(badge, lab);
    });
  }

  function doProductPage() {
    var wrap = document.querySelector(".product__price-wrapper");
    if (!wrap) return;
    var slug = slugOf(location.pathname);
    var badge = document.querySelector(".crx-bf-badge--page");
    var lab = labelFor(slug, wrap.querySelector(".product__price--old"), wrap.querySelector(".product__price"));
    if (!lab) { if (badge) badge.style.display = "none"; return; }
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "crx-bf-badge crx-bf-badge--page";
      wrap.parentNode.insertBefore(badge, wrap);
    }
    badge.style.display = "";
    paint(badge, lab);
    if (!lab.sold && wrap.className.indexOf("crx-bf-price") === -1) wrap.className += " crx-bf-price";
  }

  var style = document.createElement("style");
  style.textContent =
    ".crx-bf-badge{background:#A41314 !important;color:#fff !important;font-weight:800;" +
      "font-size:11px;letter-spacing:.06em;text-transform:uppercase;line-height:1.2}" +
    ".crx-bf-badge--sold{background:#111 !important}" +
    /* sale price bold red, old price grey */
    ".crx-bf-card .prod-card__price,.crx-bf-price .product__price{color:#A41314 !important;font-weight:800 !important}" +
    ".crx-bf-card .prod-card__old-price,.crx-bf-price .product__price--old{color:#888 !important;font-weight:400 !important}" +
    ".crx-bf-badge--page{display:inline-block;padding:6px 10px;margin:0 0 10px;font-size:12px}" +
    ".crx-so-note{background:#FBE9E9;border-left:3px solid #A41314;color:#5A0A0B;" +
      "padding:10px 12px;margin:0 0 12px;font-size:14px;font-weight:600;line-height:1.4}" +
    ".out-of-stock[data-crx-so]{color:#A41314;font-weight:700}" +
    ".out-of-stock[data-crx-ss]{color:#1a7f37;font-weight:700}" +
    ".crx-so-cart{margin:6px 0 0;font-size:12px;font-weight:700;color:#A41314;line-height:1.35}";
  document.head.appendChild(style);

  /* Remembers which cart items are special orders (this browser only) */
  var SO_KEY = "crxSpecialOrders";
  function soLoad() { try { return JSON.parse(localStorage.getItem(SO_KEY) || "[]"); } catch (e) { return []; } }
  function soSave(list) { try { localStorage.setItem(SO_KEY, JSON.stringify(list.slice(-20))); } catch (e) {} }

  /* Backorder items we can get fast (ordered from the distributor the same day) */
  var SHIP_SOON = {
    slugs: ["wahoo-kickr-core-2-w-11s-cassette", "wahoo-kickr-v6-w-zwift-click-and-cog"],
    stock: "Available · Ships in 2–3 business days",
    text: "Ready for pickup or shipped in 2–3 business days. Cyber Monday items are final sale.",
    end: BF_END
  };
  function doShipSoon() {
    if (!document.querySelector(".product__price-wrapper")) return;
    if (SHIP_SOON.slugs.indexOf(slugOf(location.pathname)) < 0) return;
    if (!preview && Date.now() >= Date.parse(SHIP_SOON.end)) return;
    var stock = null;
    Array.prototype.forEach.call(document.querySelectorAll(".out-of-stock"), function (el) {
      if (el.getAttribute("data-crx-ss") || /on backorder/i.test(el.textContent)) stock = el;
    });
    var note = document.querySelector(".crx-ss-note");
    if (!stock) { if (note) note.parentNode.removeChild(note); return; }
    if (!stock.getAttribute("data-crx-ss")) { stock.setAttribute("data-crx-ss", "1"); stock.textContent = SHIP_SOON.stock; }
    var btn = document.querySelector(".btn--add-to-cart");
    if (btn && !note) {
      note = document.createElement("div");
      note.className = "crx-so-note crx-ss-note";
      note.textContent = SHIP_SOON.text;
      btn.parentElement.parentNode.insertBefore(note, btn.parentElement);
    }
  }

  function doSpecialOrderNote() {
    if (!document.querySelector(".product__price-wrapper")) return;
    if (!SPECIAL_ORDER.match.test(slugOf(location.pathname))) return;
    if (!preview && Date.now() >= Date.parse(SPECIAL_ORDER.end)) return;

    var stock = null;
    Array.prototype.forEach.call(document.querySelectorAll(".out-of-stock"), function (el) {
      if (el.getAttribute("data-crx-so") || /on backorder/i.test(el.textContent)) stock = el;
    });
    var note = document.querySelector(".crx-so-note");
    if (!stock) { if (note) note.parentNode.removeChild(note); return; }

    /* 1. Stock line */
    if (!stock.getAttribute("data-crx-so")) {
      stock.setAttribute("data-crx-so", "1");
      stock.textContent = SPECIAL_ORDER.stock;
    }

    /* 2. Note right above the Add to cart button */
    var btn = document.querySelector(".btn--add-to-cart");
    if (btn && !note) {
      note = document.createElement("div");
      note.className = "crx-so-note";
      note.textContent = SPECIAL_ORDER.text;
      var row = btn.parentElement;
      row.parentNode.insertBefore(note, row);
    }

    /* 3. Remember this variant when it's added to the cart */
    var form = document.getElementById("product_configure_form");
    if (form && !form.getAttribute("data-crx-so")) {
      form.setAttribute("data-crx-so", "1");
      form.addEventListener("submit", function () {
        var m = (form.action || "").match(/cart\/add\/(\d+)/);
        if (!m) return;
        var parts = Array.prototype.map.call(form.querySelectorAll("select"), function (sel) {
          var lab = form.querySelector('label[for="' + sel.id + '"]');
          var name = lab ? lab.textContent.replace(/[*:]/g, "").trim() : "";
          return name + ": " + (sel.options[sel.selectedIndex] || {}).text;
        });
        var list = soLoad().filter(function (x) { return x.id !== m[1]; });
        list.push({ id: m[1], slug: slugOf(location.pathname), parts: parts });
        soSave(list);
      });
    }
  }

  /* Adds the special-order line under those items in the cart page and cart drawer */
  function doCartNotes() {
    var list = soLoad();
    if (!list.length) return;
    function addNote(container) {
      if (!container || container.querySelector(".crx-so-cart")) return;
      var p = document.createElement("p");
      p.className = "crx-so-cart";
      p.textContent = SPECIAL_ORDER.cart;
      container.appendChild(p);
    }
    list.forEach(function (item) {
      /* Cart page: product link carries ?id=<variant> */
      Array.prototype.forEach.call(document.querySelectorAll('.gui-table a.gui-bold[href*="id=' + item.id + '"]'), function (a) {
        if (/[?&]id=(\d+)/.exec(a.href)[1] === item.id) addNote(a.closest("td"));
      });
      /* Cart drawer: match product + all chosen options */
      Array.prototype.forEach.call(document.querySelectorAll(".dr-cart__product"), function (li) {
        var a = li.querySelector('h2 a[href*="' + item.slug + '.html"]');
        var opts = li.querySelector("p");
        if (!a || !opts) return;
        var ok = item.parts.every(function (part) { return opts.textContent.indexOf(part) !== -1; });
        if (ok) addNote(opts.parentElement);
      });
    });
  }

  /* Final sale note above Add to cart on door crasher pages */
  function doDoorCrasherNote() {
    if (!document.querySelector(".product__price-wrapper")) return;
    var slug = slugOf(location.pathname), hit = null;
    for (var i = 0; i < DOOR_CRASHERS.length; i++) {
      if (DOOR_CRASHERS[i].slug && DOOR_CRASHERS[i].slug === slug) hit = DOOR_CRASHERS[i];
    }
    if (!hit || hit.sold || !live(DC_START, BF_END)) return;
    var btn = document.querySelector(".btn--add-to-cart");
    if (!btn || document.querySelector(".crx-dc-note")) return;
    var note = document.createElement("div");
    note.className = "crx-so-note crx-dc-note";
    note.textContent = DC_NOTE;
    var row = btn.parentElement;
    row.parentNode.insertBefore(note, row);
  }

  function run() { doCards(); doProductPage(); doSpecialOrderNote(); doShipSoon(); doDoorCrasherNote(); doCartNotes(); }
  run();

  /* Re-run when the theme swaps prices (size picked) or loads more products */
  var t = null;
  new MutationObserver(function () {
    clearTimeout(t);
    t = setTimeout(run, 150);
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
}

/* ───────────────────────────────────────────────────
   8. HOMEPAGE PRODUCT ROWS (Bont on sale, door crashers)
   Pulls real product cards from a Lightspeed page (search or
   category), so prices, stock and tags stay live.
   Mounts (Content > Homepage, where you want each row):
     <div class="crx-hp-bont-mount"></div>
     <div class="crx-hp-dc-mount"></div>
   ─────────────────────────────────────────────────── */
function crxInitProductRows() {
  /* ── Edit these ── */
  var ROWS = [
    {
      mount: ".crx-hp-bont-mount",
      source: "/search/bont/",          /* page to pull cards from */
      match: /^bont-/,                  /* keep only product links starting with "bont-" */
      kicker: "Special order any size",
      title: "Bont shoes",
      sub: "Every size, Standard and Wide. Not on the shelf? We'll special-order your size.",
      cta: null                         /* no button: these are the only Bont shoes */
    },
    {
      mount: ".crx-hp-dc-mount",
      source: "",                       /* e.g. "/black-friday/door-crashers/" once the category exists */
      match: /.*/,
      kicker: "Cyber Monday Sale",
      title: "One-off frames & bikes",
      sub: "When it's gone, it's gone. We ship across Canada.",
      cta: { text: "See all door crashers", url: "" }
    }
  ];

  function slugOf(href) {
    return (href || "").split("?")[0].split("#")[0].split("/").pop().replace(/\.html$/, "");
  }

  if (!document.getElementById("crx-hp-rows-css")) {
    var style = document.createElement("style");
    style.id = "crx-hp-rows-css";
    style.textContent =
      ".crx-hpr{padding:40px 56px 24px;box-sizing:border-box;width:100%;" +
        "font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif}" +
      ".crx-hpr__head{max-width:1328px;margin:0 auto 24px;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}" +
      ".crx-hpr .crx-hpr__kicker{margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#A41314}" +
      ".crx-hpr .crx-hpr__title{margin:0;font-size:clamp(22px,3vw,32px);font-weight:900;line-height:1.1;color:#111}" +
      ".crx-hpr .crx-hpr__sub{margin:6px 0 0;font-size:15px;line-height:1.5;color:#555}" +
      ".crx-hpr .crx-hpr__cta{flex-shrink:0;text-decoration:none}" +
      ".crx-hpr__grid{max-width:1328px;margin:0 auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}" +
      ".crx-hpr__grid .prod-card{position:relative;margin:0}" +
      "@media(max-width:1024px){.crx-hpr__grid{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
      /* fewer than 4 products: spread across the full width */
      "@media(min-width:641px){.crx-hpr__grid--n1{grid-template-columns:minmax(0,1fr)}" +
        ".crx-hpr__grid--n2{grid-template-columns:repeat(2,minmax(0,1fr))}" +
        ".crx-hpr__grid--n3{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
      /* phones: one swipeable row, next card peeking in */
      "@media(max-width:640px){.crx-hpr{padding:28px 0 16px}" +
        ".crx-hpr__head{padding:0 16px;margin-bottom:16px}" +
        ".crx-hpr .crx-hpr__sub{font-size:14px}" +
        ".crx-hpr__grid{display:grid;grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:68%;" +
          "gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 8px;scroll-padding:0 16px;" +
          "-webkit-overflow-scrolling:touch;scrollbar-width:none}" +
        ".crx-hpr__grid::-webkit-scrollbar{display:none}" +
        ".crx-hpr__grid .prod-card{scroll-snap-align:start}" +
        ".crx-hpr__grid .crx-bf-badge{font-size:10px;letter-spacing:.04em;padding:5px 7px;max-width:calc(100% - 20px)}}";
    document.head.appendChild(style);
  }

  ROWS.forEach(function (row) {
    var mount = document.querySelector(row.mount);
    if (!mount || !row.source) return;

    fetch(row.source, { credentials: "same-origin" })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var cards = Array.prototype.filter.call(doc.querySelectorAll(".prod-card"), function (card) {
          var a = card.querySelector('a[href$=".html"]');
          return a && row.match.test(slugOf(a.href));
        });
        if (!cards.length) return;

        var cta = row.cta && row.cta.url
          ? '<a class="btn btn--primary crx-hpr__cta" href="' + row.cta.url + '">' + row.cta.text + ' &rarr;</a>' : "";
        mount.innerHTML =
          '<section class="crx-hpr">' +
            '<div class="crx-hpr__head"><div>' +
              '<p class="crx-hpr__kicker">' + row.kicker + '</p>' +
              '<h2 class="crx-hpr__title">' + row.title + '</h2>' +
              '<p class="crx-hpr__sub">' + row.sub + '</p>' +
            '</div>' + cta + '</div>' +
            '<div class="crx-hpr__grid"></div>' +
          '</section>';
        var grid = mount.querySelector(".crx-hpr__grid");
        if (cards.length < 4) grid.className += " crx-hpr__grid--n" + cards.length;
        cards.slice(0, 8).forEach(function (card) {
          grid.appendChild(document.importNode(card, true));
        });
      })
      .catch(function () { /* leave the mount empty if the page can't load */ });
  });
}







































/* ───────────────────────────────────────────────────
   9. CYBER MONDAY  (homepage takeover + landing page)
   Turns on by itself Nov 20 at 12:00 am (Toronto) and off Dec 1.
   Nothing to paste on the homepage on Friday: the code adds the
   Cyber Monday hero and tiles and hides the normal hero.

   Landing page: eCom > Content > Pages > new page
     Title: Cyber Monday 2026   ·   URL: black-friday-2026
     Content (HTML view):  <div class="crx-bfp-mount"></div>
   Before Nov 20 the page shows a "starts Friday" teaser
   (with the Bont deal, which is already on).

   Preview everything now (only you see it): add ?crxbf=preview
     thecyclery.ca/?crxbf=preview
     thecyclery.ca/service/black-friday-2026/?crxbf=preview
   ─────────────────────────────────────────────────── */
function crxBFLive() {
  var START = Date.parse("2026-11-20T00:00:00-05:00");
  var END = Date.parse("2026-12-01T00:00:00-05:00");
  if (/[?&]crxbf=preview/.test(location.search)) return true;
  var now = Date.now();
  return now >= START && now < END;
}

function crxInitBlackFriday() {
  var PAGE = "/service/black-friday-2026/";
  var CDN = "https://cdn.shoplightspeed.com/shops/635245/files/";

  /* ── Edit these: the sections of the Cyber Monday page, in order ──
     sources = category/brand pages to pull products from
     slugs   = exact products (used for door crashers)
     keep    = only keep products whose name matches (optional)
     skip    = drop products whose link matches (optional)
     tag     = true: cards get "Cyber Monday −X%"  ·  false: no tag (Wahoo) */
  var SECTIONS = [
    { id: "door-crashers", title: "Door crashers", label: "One-off frames & bikes", sub: "Only one of each.",
      slugs: (window.CRX_DOOR_CRASHERS || []).map(function (d) { return d.slug; }).filter(Boolean), tag: "dc" },
    { id: "bont", title: "Bont shoes", sub: "Every size, Standard and Wide.\nNot on the shelf? We'll special-order your size.",
      sources: ["/brands/bont-cycling/"], tag: true, early: true },
    { id: "wahoo", title: "Wahoo trainers & computers", nav: "Wahoo", sub: "KICKR trainers and ELEMNT computers at Cyber Monday prices.",
      sources: ["/brands/wahoo/"], keep: /kickr|elemnt|bolt|roam|rollr|\bace\b/i,
      drop: /freehub|feet|floor mat/i, tag: true, saleOnly: true },
    { id: "ski", title: "Nordic ski", sub: "Skis, boots and poles at 20% off or more.",
      sources: ["/sale/xc-ski/"], slugs: ["salomon-s-max-carbon-skate-mv-boot"], min: 0.20, tag: true, pin: ["salomon-s-max-carbon-skate-mv-boot"],
      promo: true },
    { id: "bikes", title: "Bikes, frames & wheels", nav: "Bikes & frames", sub: "Complete bikes, framesets and wheels.",
      sources: ["/sale/bikes-and-wheels/", "/sale/framesets/"], min: 0.15, tag: true },
    { id: "helmets", title: "Helmets", sub: "Cyber Monday prices on helmets from POC, Specialized, Kask and more.",
      sources: ["/sale/helmets/", "/sale/poc-helmet-clearance/"], tag: true },
    { id: "clothing", title: "Clothing", sub: "Men's and women's kit, base layers and winter gear.",
      sources: ["/sale/mens-clothing/", "/sale/womens-clothing/"], tag: true },
    { id: "shoes", title: "Cycling shoes", sub: "Road and mountain shoes at Cyber Monday prices.",
      sources: ["/sale/shoes/"], skip: /^bont-/, tag: true }
  ];

  /* Homepage tiles (shown under the door crashers / Bont rows) */
  var TILES = [
    { tag: "Cyber Monday prices", big: "Wahoo", line: "KICKR trainers & ELEMNT computers.", cta: "Shop Wahoo →", url: PAGE + "#wahoo",
      img: CDN + "78452444/wahoo.png" },
    { tag: "Early season ski", big: "−30%", line: "Full ski packages. 20% off any 2 of the 3.", cta: "How it works →", url: PAGE + "#ski",
      img: CDN + "27159581/1200x1200x1/ski.jpg" },
    { tag: "Clothing & helmets", big: "−70%", line: "Kit, base layers, winter gear and helmets.", cta: "Shop clothing →", url: PAGE + "#clothing",
      img: CDN + "31781707/1200x1200x1/clothing.jpg", up: "clothing" }
  ];

  /* Homepage hero after the sale (Dec 1 on) */
  var WINTER = { img: CDN + "27159581/1600x900x1/ski.jpg", kicker: "Winter at The Cyclery", title: "Ski season<br>is here.",
    lead: "Nordic skis, boots and poles, plus ski wax service in store.", cta: "Shop Nordic", url: "/ski/", cta2: "Gift cards", url2: "/giftcard/" };

  /* Full-price product push between the door crashers and the tiles (no discount) */
  var PUSH = null; /* Zwift Ride sold out Dec 11. To bring a banner back, replace null with an object like the one below. */
  var PUSH_ZWIFT = { url: "/zwift-ride-v2-with-kickr-core-2.html", img: CDN + "78498102/800x800x2/zwift-ride.jpg",
    tag: "In stock now", title: "Zwift Ride", sub: "with KICKR Core 2",
    line: "Smart frame, virtual shifting and KICKR Core 2 trainer. Everything you need to ride Zwift all winter. In-store pickup.",
    price: "$2,099.99", cta: "Shop Zwift Ride →" };

  /* Lightspeed "No image available" placeholders uploaded as product photos */
  var NO_IMAGE = [58993200, 58994769, 58994776, 58995352];

  var HERO_IMG = CDN + "75960329/1600x900x1/cyclery-racing-2026-team.jpg";
  var isHome = location.pathname === "/" || location.pathname === "";
  var pageMount = document.querySelector(".crx-bfp-mount");
  var live = crxBFLive();
  if (!pageMount && !live && !isHome) return;
  /* Cyber Monday is over: the old landing page sends people to the homepage (preview with ?crxbf=preview still works) */
  if (pageMount && !live) { location.replace("/"); return; }

  var DC = {};
  (window.CRX_DOOR_CRASHERS || []).forEach(function (d) { if (d.slug) DC[d.slug] = d; });

  /* ── styles ── */
  if (!live && !document.getElementById("crx-bf-post-css")) {
    var pc = document.createElement("style"); pc.id = "crx-bf-post-css";
    pc.textContent = ".crx-bf-hero--winter .crx-bf-hero__img{filter:none;background-size:cover;background-position:center}.crx-bf-push a{text-align:left}html body .crx-bf,html body .crx-bfp{--neon:#A41314!important}.crx-bfp-head .crx-l,.crx-bfp-head .crx-bfp-lead,.crx-bfp-head .crx-d{color:#fff!important}.crx-bfp-head,.crx-bf-btn--neon,.crx-bfp-promo__t--neon,.crx-bf-tile .crx-l,.crx-bf-push .crx-l{color:#fff!important}" +
      ".crx-bfp-up{background:#A41314!important;color:#fff!important}.crx-hpr .crx-hpr__kicker{background:#A41314!important;color:#fff!important}.crx-hpr-info .crx-l{color:#fff!important}";
    document.head.appendChild(pc);
  }
  if (!document.getElementById("crx-bf-css")) {
    var css = document.createElement("style");
    css.id = "crx-bf-css";
    css.textContent = [
      "@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,800;0,900;1,900&display=swap');",
      ".crx-bf{--neon:#E4FF3A;--red:#A41314;--ink:#111;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:var(--ink)}",
      ".crx-bf *{box-sizing:border-box}",
      ".crx-bf .crx-d{font-family:'Archivo',Arial,sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:-.03em;line-height:.88}",
      ".crx-bf .crx-l{font-family:'Archivo',Arial,sans-serif;font-weight:800;letter-spacing:.14em;text-transform:uppercase}",
      /* hero */
      ".crx-bf-hero{position:relative;background:#000;color:#fff;overflow:hidden;width:100vw;margin-left:calc(50% - 50vw)}",
      ".crx-bf-hero__img{position:absolute;right:0;top:0;bottom:0;width:60%;background-size:auto 215%;background-position:center 0;filter:grayscale(1) contrast(1.1)}",
      ".crx-bf-hero__fade{position:absolute;inset:0;background:linear-gradient(90deg,#000 42%,rgba(0,0,0,.55) 65%,rgba(0,0,0,.1))}",
      ".crx-bf-hero__in{position:relative;max-width:1328px;margin:0 auto;padding:64px 56px;display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center}",
      ".crx-bf-hero--home .crx-bf-hero__in{grid-template-columns:1fr;min-height:520px}",
      ".crx-bf-hero--home .crx-bf-hero__img{width:66%}",
      ".crx-bf-hero .crx-bf-kick{color:#fff;opacity:.85;font-size:13px}",
      ".crx-bf-hero h1{margin:14px 0 0;color:var(--neon);font-size:clamp(64px,9vw,148px)}",
      ".crx-bf-hero .crx-bf-lead{margin:18px 0 0;font-size:20px;line-height:1.4;font-weight:600;max-width:520px;color:#fff}",
      ".crx-bf-hero .crx-bf-btns{display:flex;gap:12px;margin-top:28px;flex-wrap:wrap}",
      ".crx-bf-btn{display:inline-flex;align-items:center;height:52px;padding:0 28px;font-weight:800;font-size:14px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none!important}",
      ".crx-bf-btn--neon{background:var(--neon);color:#000!important}",
      ".crx-bf-btn--ghost{border:2px solid #fff;color:#fff!important}",
      ".crx-bf-count{display:flex;gap:10px;margin-top:26px}",
      ".crx-bf-count div{background:#111;border:1px solid #333;padding:10px 14px;min-width:78px;text-align:center}",
      ".crx-bf-count b{display:block;font-family:'Archivo',Arial,sans-serif;font-size:34px;font-weight:900;color:var(--neon);line-height:1}",
      ".crx-bf-count span{font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.7}",
      /* start list */
      ".crx-bf-sl{background:#fff;color:var(--ink);border-radius:14px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.45);position:relative}",
      ".crx-bf-sl__band{background:var(--red);color:#fff;display:flex;justify-content:space-between;padding:14px 22px;font-size:12px}",
      ".crx-bf-sl ol{list-style:none;margin:0;padding:6px 0}",
      ".crx-bf-sl li a{display:grid;grid-template-columns:46px 1fr auto;align-items:center;gap:14px;padding:9px 22px;color:var(--ink)!important;text-decoration:none!important;border-bottom:1px dashed #e2e2e2}",
      ".crx-bf-sl li:last-child a{border-bottom:0}",
      ".crx-bf-sl li a:hover{background:#f6f6f6}",
      ".crx-bf-sl .crx-bf-no{background:#000;color:var(--neon);font-family:'Archivo',Arial,sans-serif;font-weight:900;font-size:17px;text-align:center;padding:5px 0}",
      ".crx-bf-sl .crx-bf-nm{font-weight:700;font-size:15px}",
      ".crx-bf-sl .crx-bf-n{font-size:12px;color:#777;white-space:nowrap}",
      /* sticky chips */
      ".crx-bf-chips{position:sticky;top:0;z-index:20;background:#000;width:100vw;margin-left:calc(50% - 50vw)}",
      ".crx-bf-chips__in{max-width:1328px;margin:0 auto;padding:10px 56px;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}",
      ".crx-bf-chips__in::-webkit-scrollbar{display:none}",
      ".crx-bf-chips a{flex-shrink:0;display:inline-flex;gap:8px;align-items:center;color:#fff!important;text-decoration:none!important;border:1px solid #333;padding:7px 12px;font-size:13px;font-weight:700}",
      ".crx-bf-chips a b{color:var(--neon);font-family:'Archivo',Arial,sans-serif}",
      /* sections */
      ".crx-bf-sec{max-width:1328px;margin:0 auto;padding:56px 56px 8px;scroll-margin-top:60px}",
      ".crx-bf-sec__head{display:grid;grid-template-columns:auto 1fr auto;gap:22px;align-items:end;border-bottom:3px solid var(--ink);padding-bottom:16px;margin-bottom:24px}",
      ".crx-bf-bib{position:relative;width:96px;height:78px;background:var(--neon);display:flex;align-items:center;justify-content:center;border-radius:6px}",
      ".crx-bf-bib b{font-family:'Archivo',Arial,sans-serif;font-weight:900;font-size:44px;color:#000;letter-spacing:-.04em}",
      ".crx-bf-bib i{position:absolute;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #00000033}",
      ".crx-bf-sec h2{margin:0;font-size:clamp(30px,4vw,52px);color:var(--ink)}",
      ".crx-bf-sec p.crx-bf-sub{margin:8px 0 0;color:#555;font-size:15px;line-height:1.5}",
      ".crx-bf-sec .crx-bf-n{font-size:13px;color:#777;white-space:nowrap;padding-bottom:6px}",
      ".crx-bf-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}",
      ".crx-bf-grid .prod-card{position:relative;margin:0}",
      ".crx-bf-homedc{width:100vw;margin-left:calc(50% - 50vw)}",
      "@media(min-width:641px){.crx-bf-homedc .crx-hpr{padding:48px 56px 16px}}",
      "@media(max-width:640px){.crx-hpr .crx-hpr__kicker{font-size:11px;letter-spacing:.1em}}",
      ".crx-bf .crx-bf-all{display:table;margin:26px auto 0;border:2px solid var(--ink);padding:14px 26px;font-weight:800;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink)!important;text-decoration:none!important}",
      ".crx-bf-more{display:block;margin:26px auto 0;background:none;border:2px solid var(--ink);height:48px;padding:0 26px;font-weight:800;font-size:13px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}",
      ".crx-bf-empty{color:#777;font-size:15px;padding:12px 0 24px}",
      ".crx-bf-foot{max-width:1328px;margin:40px auto 0;padding:24px 56px 56px;color:#555;font-size:14px;line-height:1.6;border-top:1px solid #e4e4e4}",
      /* landing page */
      ".crx-bfp{width:100vw;margin-left:calc(50% - 50vw);background:#fff}",
      ".crx-bfp-head{background:var(--neon);color:#000}",
      ".crx-bfp-head__in{max-width:1328px;margin:0 auto;padding:40px 56px 34px;display:grid;grid-template-columns:auto 1fr;column-gap:40px;align-items:end}",
      ".crx-bfp-kick{grid-column:1/-1;font-size:12px;margin-bottom:10px}",
      ".crx-bfp-head h1{margin:0;font-size:clamp(56px,8vw,112px);color:#000}",
      ".crx-bfp-lead{margin:0 0 10px;font-size:17px;line-height:1.45;font-weight:600;max-width:460px}",
      ".crx-bf-count--light{margin:0 0 12px}.crx-bf-count--light div{background:#000;border-color:#000}.crx-bf-count--light span{color:#fff}",
      ".crx-bfp-jump{position:sticky;top:0;z-index:2;background:#000}",
      ".crx-bfp-jump__in{max-width:1328px;margin:0 auto;padding:0 56px;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}",
      ".crx-bfp-jump__in::-webkit-scrollbar{display:none}",
      ".crx-bfp-jump a{flex-shrink:0;color:#fff!important;text-decoration:none!important;font-weight:700;font-size:14px;padding:14px 14px;border-bottom:3px solid transparent}",
      ".crx-bfp-jump a:hover{border-bottom-color:var(--neon)}",
      ".crx-bfp-jump a span{color:var(--neon);margin-left:6px;font-weight:800}",
      ".crx-bfp-sec{max-width:1328px;margin:0 auto;padding:60px 56px 8px;scroll-margin-top:56px;border-bottom:1px solid #eee}",
      ".crx-bfp-sec__head{text-align:center;margin-bottom:26px}",
      ".crx-bfp-up{display:inline-block;background:#000;color:var(--neon);font-size:12px;padding:6px 10px;margin-bottom:12px}",
      ".crx-bfp-sec h2{margin:0;font-size:clamp(30px,3.6vw,46px);color:var(--ink)}",
      ".crx-bfp-sub{margin:10px auto 0;max-width:620px;color:#555;font-size:15px;line-height:1.5}",
      ".crx-bfp-n{margin:6px 0 0;color:#888;font-size:13px}",
      ".crx-bfp-note{max-width:820px;margin:0 auto 26px;border:2px solid #000;padding:14px 18px;font-size:15px;line-height:1.5;text-align:center}",

      ".crx-bfp-promo{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:16px}",
      ".crx-bfp-howp{margin:6px 0 0;font-size:15px;line-height:1.5}.crx-bfp-fine{margin:4px 0 0;font-size:13px;line-height:1.45;opacity:.75}",
      ".crx-bfp-pkg{margin:0 0 56px;padding-bottom:48px;border-bottom:1px solid #eee}",
      ".crx-bfp-promo .crx-bfp-promo__t--neon b{font-size:15px;font-weight:800}",
      ".crx-bfp-promo__t--neon a.crx-bfp-promo__go{color:#000!important;text-decoration:none!important}",
      "@media(max-width:1024px){.crx-bfp-promo{grid-template-columns:1fr 1fr}}",
      ".crx-bfp-promo__t{display:flex;flex-direction:column;justify-content:flex-end;gap:6px;padding:28px;min-height:240px;text-decoration:none!important;color:inherit!important}",
      ".crx-bfp-promo__t b{font-size:20px;line-height:1.25}",
      ".crx-bfp-promo__t span{font-size:14px;line-height:1.45}",
      ".crx-bfp-promo__t--dark{background:#000;color:#fff!important}",
      ".crx-bfp-promo__t--dark .crx-d{font-size:96px;color:var(--neon);line-height:.85;margin-bottom:6px}",
      ".crx-bfp-promo__t--feat{background:#f4f4f4;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:20px}",
      ".crx-bfp-promo__t--feat>div{display:flex;flex-direction:column;gap:6px}",
      ".crx-bfp-promo__img{height:100%;min-height:190px;background:#fff center/contain no-repeat}",
      ".crx-bfp-promo__t--feat .crx-l{font-size:11px;color:var(--red)}",
      ".crx-bfp-promo__t--feat ins{text-decoration:none;color:var(--red);font-weight:900;font-size:30px;font-family:'Archivo',Arial,sans-serif}",
      ".crx-bfp-promo__t--feat del{color:#888;font-size:16px}",
      ".crx-bfp-promo__t--neon{background:var(--neon);color:#000!important}",
      ".crx-bfp-promo__t--neon .crx-l{font-size:11px}",
      ".crx-bfp-promo__go{margin-top:8px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:13px!important;border-bottom:2px solid #000;align-self:flex-start}",
      ".crx-bfp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}",
      ".crx-bfp-grid .prod-card{position:relative;margin:0}",
      ".crx-bfp-more{display:block;margin:28px auto 40px;background:#000;color:#fff;border:0;height:50px;padding:0 30px;font-weight:800;font-size:13px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}",
      ".crx-bfp-foot{max-width:1328px;margin:0 auto;padding:32px 56px 56px;color:#555;font-size:14px;line-height:1.6}",
      ".crx-bfp-more--link{display:table;line-height:50px;height:auto;color:#fff!important;text-decoration:none!important;margin:28px auto 8px}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__grid{grid-template-columns:1fr}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__tile:nth-child(2){display:none}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__tile{aspect-ratio:21/8}",
      ".crx-hpr .crx-hpr__kicker{display:inline-block;background:#000;color:#E4FF3A;font-family:'Archivo',Arial,sans-serif;font-weight:800;font-size:12px;letter-spacing:.14em;padding:6px 10px;margin:0 0 12px}",
      ".crx-lrfs-mount .crx-lrfs .crx-lrfs__tag{background:#fff!important;color:#000!important}",
      "@media(min-width:1025px){.crx-hpr__grid.crx-hpr__grid--n3{max-width:1000px}}",
      /* modern homepage rows: left header, See all link, grey square cards */
      ".crx-hpr .crx-hpr__head{flex-direction:row!important;justify-content:space-between!important;align-items:flex-end!important;text-align:left!important;border-bottom:2px solid #111;padding-bottom:16px;margin:0 auto 24px!important;gap:20px}",
      ".crx-hpr .crx-hpr__title{font-family:'Archivo',Arial,sans-serif!important;font-weight:900!important;font-style:italic;text-transform:uppercase;letter-spacing:-.02em;font-size:clamp(30px,3.4vw,44px)!important;line-height:.95!important}",
      ".crx-hpr .crx-hpr__sub{margin-top:8px!important}",
      ".crx-hpr__all{flex-shrink:0;font-family:'Archivo',Arial,sans-serif;font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#111!important;text-decoration:none!important;border-bottom:2px solid #111;padding-bottom:3px;margin-bottom:6px}",
      ".crx-hpr .prod-card .media-wrapper{position:relative;height:0;padding-bottom:100%!important;background:#F2F2EF!important;overflow:hidden}",
      ".crx-hpr .prod-card .media-wrapper img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:contain!important;padding:9%;mix-blend-mode:multiply}",
      ".crx-hpr .prod-card .padding-sm{text-align:left!important;padding-left:0!important;padding-right:0!important}",
      ".crx-hpr-info{text-align:left;background:#000;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:28px;aspect-ratio:1/1}",
      ".crx-hpr-info .crx-l{color:#E4FF3A;font-family:'Archivo',Arial,sans-serif;font-weight:800;font-size:12px;letter-spacing:.14em;text-transform:uppercase}",
      ".crx-hpr-info b{font-size:19px;line-height:1.3}.crx-hpr-info span:last-child{font-size:14px;opacity:.7}",
      /* deal bar under the hero */
      ".crx-bf-deals{width:100vw;margin-left:calc(50% - 50vw);background:#111}",
      ".crx-bf-deals__in{display:flex}",
      ".crx-bf-deals a{flex:1;display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-right:1px solid #2a2a2a;color:#fff!important;text-decoration:none!important}",
      ".crx-bf-deals a:hover{background:#1c1c1c}",
      ".crx-bf-deals b{font-size:14px}.crx-bf-deals .crx-l{font-size:11px;color:var(--neon);min-height:13px}",
      /* winter storage as a split banner, photo darkened */
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs__header{display:none}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__tile{aspect-ratio:auto!important;height:400px}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__tile::after{display:none}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__img{width:52%;right:auto;filter:grayscale(.35) brightness(.62)}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__body{left:52%;right:0;top:0;bottom:0;background:#000;justify-content:center;padding:48px 56px;gap:14px}",
      ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__head{max-width:none;font-size:clamp(34px,4vw,60px);text-transform:uppercase}",
      ".crx-lrfs__more{font-size:17px;line-height:1.5;opacity:.85;max-width:440px}",
      /* full-price push banner */
      ".crx-bf-push{width:100vw;margin-left:calc(50% - 50vw);padding:24px 56px 0}",
      ".crx-bf-push a{max-width:1328px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;min-height:400px;background:#000;color:#fff!important;text-decoration:none!important}",
      ".crx-bf-push__img{background:#F2F2EF center/contain no-repeat;background-blend-mode:multiply;background-origin:content-box;padding:28px}",
      ".crx-bf-push__body{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:14px;padding:48px 56px}",
      ".crx-bf-push .crx-l{background:var(--neon);color:#000;font-size:11px;padding:5px 9px}",
      ".crx-bf-push__t{font-family:'Archivo',Arial,sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:-.02em;line-height:.9;font-size:clamp(40px,4.6vw,72px);color:var(--neon)}",
      ".crx-bf-push__t small{display:block;font-size:.42em;color:#fff;letter-spacing:0;margin-top:8px}",
      ".crx-bf-push__line{font-size:17px;line-height:1.5;opacity:.85;max-width:440px}",
      ".crx-bf-push__p{font-family:'Archivo',Arial,sans-serif;font-weight:900;font-size:30px}",
      ".crx-bf-push .crx-bf-go{font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;border-bottom:2px solid var(--neon);padding-bottom:2px}",
      "@media(max-width:640px){.crx-bf-push{padding:16px 16px 0}.crx-bf-push a{grid-template-columns:1fr;min-height:0}.crx-bf-push__img{height:240px;padding:16px}.crx-bf-push__body{padding:24px 20px;gap:10px}.crx-bf-push__line{font-size:15px}}",
      /* homepage tiles */
      ".crx-bf-tiles{width:100vw;margin-left:calc(50% - 50vw);padding:24px 56px 40px}",
      ".crx-bf-tiles__in{max-width:1328px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}",
      ".crx-bf-tile{position:relative;text-align:left;aspect-ratio:4/5;overflow:hidden;background:#111 center/cover no-repeat;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;text-decoration:none!important;color:#fff!important}",
      ".crx-bf-tile::before{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.9) 0%,rgba(0,0,0,.55) 40%,rgba(0,0,0,0) 75%)}",
      ".crx-bf-tile--dark{background:#0b0b0b}",
      ".crx-bf-tile--dark::before{background:none}",
      ".crx-bf-tile__prod{position:absolute;left:8%;right:8%;top:6%;height:38%;background:#fff center/contain no-repeat;border-radius:10px}",
      ".crx-bf-tile>*{position:relative}",
      ".crx-bf-tile .crx-l{align-self:flex-start;background:var(--neon);color:#000;font-size:11px;padding:5px 9px}",
      ".crx-bf-tile .crx-d{margin-top:12px;font-size:clamp(28px,2.6vw,40px);color:var(--neon)}",
      ".crx-bf-tile .crx-bf-tile__big{font-size:clamp(48px,5vw,76px);line-height:.9}",
      ".crx-bf-tile__line{margin-top:10px;font-size:17px;font-weight:700;line-height:1.35;max-width:320px}",
      ".crx-bf-tile span.crx-bf-go{margin-top:14px;font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;border-bottom:2px solid var(--neon);align-self:flex-start;padding-bottom:2px}",
      /* tablet / phone */
      "@media(max-width:1024px){.crx-bf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.crx-bf-hero__in{grid-template-columns:1fr}.crx-bf-hero__img{width:100%;opacity:.45}}",
      "@media(max-width:640px){.crx-bf-hero__in{padding:40px 16px 32px;gap:28px}.crx-bf-hero .crx-bf-lead{font-size:17px}",
        ".crx-bf-chips__in{padding:8px 16px}",
        ".crx-bf-sec{padding:40px 16px 4px}.crx-bf-sec__head{grid-template-columns:auto 1fr;gap:14px}.crx-bf-sec .crx-bf-n{display:none}",
        ".crx-bf-bib{width:64px;height:54px}.crx-bf-bib b{font-size:30px}",
        ".crx-bf-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}",
        ".crx-bf-grid .crx-bf-badge{font-size:10px;letter-spacing:.04em;padding:5px 7px;max-width:calc(100% - 16px)}",
        ".crx-bf-foot{padding:20px 16px 40px}",
        ".crx-bfp-head__in{grid-template-columns:1fr;padding:28px 16px 22px}.crx-bfp-lead{font-size:15px;margin-top:10px}",
        ".crx-bfp-jump{position:static}.crx-bfp-jump__in{flex-wrap:wrap;overflow:visible;padding:10px 12px;gap:6px}",
        ".crx-bfp-jump a{flex:1 1 calc(50% - 6px);font-size:13px;padding:9px 10px;border:1px solid #333;border-bottom:1px solid #333}",
        ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__tile{aspect-ratio:16/10}",
        ".crx-bfp-pkg{margin:0 0 32px;padding-bottom:32px}.crx-bfp-pkg .crx-bfp-promo{margin:0 16px}.crx-bfp-promo{grid-template-columns:1fr 1fr;gap:10px}.crx-bfp-promo__t--neon{grid-column:1/-1}.crx-bfp-promo__t{min-height:0;padding:22px}.crx-bfp-promo__t--dark .crx-d{font-size:56px}.crx-bfp-promo__t--dark b{font-size:16px}.crx-bfp-promo__img{min-height:140px}",
        ".crx-bfp-sec{padding:40px 0 4px}.crx-bfp-sec__head{padding:0 16px}.crx-bfp-note{margin:0 16px 20px;font-size:14px}",
        ".crx-bfp-grid{display:grid;grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:62%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 8px;scrollbar-width:none}",
        ".crx-bfp-grid::-webkit-scrollbar{display:none}.crx-bfp-grid .prod-card{scroll-snap-align:start}",
        ".crx-bfp-grid--all{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr));overflow:visible}",
        ".crx-bfp-grid .crx-bf-badge{font-size:10px;letter-spacing:.04em;padding:5px 7px;max-width:calc(100% - 16px)}",
        ".crx-bfp-more{margin:20px auto 32px}.crx-bfp-foot{padding:24px 16px 40px}",
        ".crx-bf-tiles{padding:16px 16px 28px}.crx-bf-tiles__in{grid-template-columns:1fr;gap:12px}.crx-bf-tile{aspect-ratio:4/3;padding:20px}.crx-bf-hero--home .crx-bf-sl{display:none}",
        ".crx-hpr .crx-hpr__head{margin:0 16px 16px!important;padding:0 0 12px!important;flex-direction:column!important;align-items:flex-start!important;gap:10px}",
        ".crx-hpr .crx-hpr__title{font-size:30px!important}.crx-hpr .crx-hpr__kicker{font-size:10px!important}.crx-hpr__all{font-size:11px;margin:0}",
        ".crx-hpr-info{aspect-ratio:auto;padding:22px}",
        ".crx-bf-deals__in{display:grid;grid-template-columns:1fr 1fr}.crx-bf-deals a{border-bottom:1px solid #2a2a2a;padding:12px 16px}",
        ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__tile{height:auto;display:flex;flex-direction:column}",
        ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__img{position:relative;width:100%;height:220px}",
        ".crx-lrfs-mount.crx-lrfs--solo .crx-lrfs .crx-lrfs__body{position:relative;left:auto;top:auto;bottom:auto;right:auto;padding:24px 20px}}"
    ].join("");
    document.head.appendChild(css);
  }

  /* ── helpers ── */
  function money(n) { return "C$" + Number(n).toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function slugOf(u) { return String(u || "").split("?")[0].split("/").pop().replace(/\.html$/, ""); }
  function list(x) { return Array.isArray(x) ? x : Object.keys(x || {}).map(function (k) { return x[k]; }); }
  function getJSON(url) {
    return fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "format=json", { credentials: "same-origin" })
      .then(function (r) { return r.json(); });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function bib(no) { return '<div class="crx-bf-bib"><i style="left:7px;top:7px"></i><i style="right:7px;top:7px"></i><i style="left:7px;bottom:7px"></i><i style="right:7px;bottom:7px"></i><b>' + no + "</b></div>"; }

  function card(p, tag) {
    var price = p.price || {}, now = price.price, old = price.price_old;
    var slug = slugOf(p.url), url = "/" + p.url;
    var img = p.image ? CDN + p.image + "/300x400x1/image.jpg" : "";
    var img2 = p.image ? CDN + p.image + "/600x800x1/image.jpg" : "";
    var badge = "", cls = "prod-card";
    if (tag === "dc" && DC[slug]) {
      var dcp = old > now ? Math.round((1 - now / old) * 100) : 0;
      badge = DC[slug].sold ? "Sold" : (live ? "Cyber Monday" + (dcp > 20 ? " −" + dcp + "%" : "") : (dcp ? "−" + dcp + "%" : "Sale")) + (DC[slug].one ? " · Only 1" : " · Final sale");
      cls += DC[slug].sold ? "" : " crx-bf-card";
    } else if (tag && old > now) {
      badge = tag === "plain" ? (live ? "Cyber Monday" : "Sale") : (live ? "Cyber Monday −" : "−") + Math.round((1 - now / old) * 100) + "%";
      cls += " crx-bf-card";
    }
    return '<div class="' + cls + '">' +
      (badge ? '<span class="prod-card__badge crx-bf-badge' + (DC[slug] && DC[slug].sold ? " crx-bf-badge--sold" : "") + '">' + esc(badge) + "</span>" : "") +
      '<div class="prod-card__img-wrapper"><a href="' + url + '" class="prod-card__img-link" aria-label="' + esc(p.title) + '">' +
      '<figure class="media-wrapper media-wrapper--3:4 bg-contrast-lower">' +
      (img ? '<img src="' + img + '" srcset="' + img + " 300w, " + img2 + ' 600w" sizes="(min-width: 400px) 300px, 150px" alt="' + esc(p.title) + '" loading="lazy">' : "") +
      "</figure></a></div>" +
      '<div class="padding-sm text-center"><h3 class="text-base margin-bottom-xs"><a href="' + url + '" class="product-card__title">' + esc(p.title) + "</a></h3>" +
      '<div class="margin-bottom-xs"><ins class="prod-card__price">' + money(now) + "</ins>" +
      (old > now ? ' <del class="prod-card__old-price">' + money(old) + "</del>" : "") + "</div></div></div>";
  }

  function loadSection(s) {
    var jobs = [];
    (s.sources || []).forEach(function (src) {
      jobs.push(getJSON(src + "?limit=100").then(function (d) { return list(d.collection && d.collection.products); }).catch(function () { return []; }));
    });
    (s.slugs || []).forEach(function (slug) {
      jobs.push(getJSON("/" + slug + ".html").then(function (d) { return d.product ? [d.product] : []; }).catch(function () { return []; }));
    });
    return Promise.all(jobs).then(function (lists) {
      var seen = {}, out = [];
      lists.forEach(function (l) {
        l.forEach(function (p) {
          var slug = slugOf(p.url);
          if (!p || seen[p.id]) return;
          if (s.keep && !s.keep.test(p.title || "")) return;
          if (s.drop && s.drop.test(p.title || "")) return;
          if (!p.image || NO_IMAGE.indexOf(p.image) > -1) return;           /* no photo: leave it off */
          if ((s.tag === true || s.tag === "plain" || s.saleOnly) && !(p.price && p.price.price_old > p.price.price)) return; /* not actually discounted */
          if (s.min && !(p.price && p.price.price_old > 0 && 1 - p.price.price / p.price.price_old >= s.min - 0.005)) return;
          if (s.skip && s.skip.test(slug)) return;
          if (s.id !== "door-crashers" && DC[slug]) return;
          seen[p.id] = 1; out.push(p);
        });
      });
      if (s.tag) out.sort(function (a, b) { return (b.price.price_old ? 1 - b.price.price / b.price.price_old : 0) - (a.price.price_old ? 1 - a.price.price / a.price.price_old : 0); });
      (s.pin || []).slice().reverse().forEach(function (slug) {
        for (var k = 0; k < out.length; k++) if (slugOf(out[k].url) === slug) { out.unshift(out.splice(k, 1)[0]); break; }
      });
      return out;
    });
  }

  function heroHTML(onPage) {
    var startList = SECTIONS.map(function (s, i) {
      return '<li><a href="' + (onPage ? "" : PAGE) + "#" + s.id + '"><span class="crx-bf-no">' + pad(i + 1) + '</span><span class="crx-bf-nm">' + esc(s.title.split(" · ")[0]) +
        '</span><span class="crx-bf-n" data-crx-bf-n="' + s.id + '"></span></a></li>';
    }).join("");
    var body = live
      ? '<p class="crx-bf-lead">In store and online.</p>' +
        '<div class="crx-bf-btns"><a class="crx-bf-btn crx-bf-btn--neon" href="' + PAGE + '">Shop the deals</a>' +
        '<a class="crx-bf-btn crx-bf-btn--ghost" href="' + PAGE + '#door-crashers">Door crashers</a></div>'
      : '<p class="crx-bf-lead">Monday, November 30.</p>' +
        '<div class="crx-bf-count" data-crx-bf-count></div>';
    return '<section class="crx-bf crx-bf-hero' + (onPage ? "" : " crx-bf-hero--home") + '"><div class="crx-bf-hero__img" style="background-image:url(' + HERO_IMG + ')"></div><div class="crx-bf-hero__fade"></div>' +
      '<div class="crx-bf-hero__in"><div><div class="crx-l crx-bf-kick">Nov 20–30 · All final sale</div><h1 class="crx-d">Cyber<br>Monday.</h1>' + body + "</div>" +
      (onPage ? '<div class="crx-bf-sl"><div class="crx-bf-sl__band crx-l"><span>Start list</span><span>' + SECTIONS.length + " categories</span></div><ol>" + startList + "</ol></div>" : "") +
      "</div></section>";
  }

  function countdown(el) {
    var t = Date.parse("2026-11-20T00:00:00-05:00");
    function tick() {
      var s = Math.max(0, Math.floor((t - Date.now()) / 1000));
      var parts = [[Math.floor(s / 86400), "days"], [Math.floor(s % 86400 / 3600), "hrs"], [Math.floor(s % 3600 / 60), "min"], [s % 60, "sec"]];
      el.innerHTML = parts.map(function (p) { return "<div><b>" + pad(p[0]) + "</b><span>" + p[1] + "</span></div>"; }).join("");
    }
    tick();
    if (Date.now() >= t) return; /* already started or over: never auto-reload */
    var iv = setInterval(function () {
      tick();
      if (Date.now() >= t && !live) { clearInterval(iv); setTimeout(function () { location.reload(); }, 1500); }
    }, 1000);
  }

  var PKG = '<div class="crx-bfp-pkg"><div class="crx-bfp-sec__head"><span class="crx-l crx-bfp-up">Early season ski package sale</span>' +
    '<h2 class="crx-d">Ski packages</h2><p class="crx-bfp-sub">Nov 20–30, in store and online.</p></div>' +
    '<div class="crx-bfp-promo">' +
    '<div class="crx-bfp-promo__t crx-bfp-promo__t--dark"><span class="crx-d">30%</span><b>off full packages</b><span>Skis + boots + poles.</span></div>' +
    '<div class="crx-bfp-promo__t crx-bfp-promo__t--dark"><span class="crx-d">20%</span><b>off any combo</b><span>Any 2 of the 3, like skis + boots or skis + poles.</span></div>' +
    '<div class="crx-bfp-promo__t crx-bfp-promo__t--neon"><span class="crx-l">Ordering online?</span>' +
      '<p class="crx-bfp-howp">Add your skis, boots and poles to the cart and check out at the regular price. Once your order is in, we apply your package discount and refund the difference to your card.</p>' +
      '<p class="crx-bfp-fine">Club discounts don\'t stack. Single items don\'t qualify.</p>' +
      '<a class="crx-bfp-promo__go" href="/ski/">Shop all ski →</a></div>' +
    '</div></div>';

  /* ── landing page (no hero: label + jump bar, then one row per deal) ── */
  if (pageMount) {
    var secs = live ? SECTIONS : SECTIONS.filter(function (s) { return s.id !== "wahoo"; }); /* Wahoo joins Nov 20 */
    pageMount.innerHTML =
      '<div class="crx-bf crx-bfp">' +
      '<header class="crx-bfp-head"><div class="crx-bfp-head__in">' +
        '<div class="crx-l crx-bfp-kick">' + (live ? 'Nov 20–30 · In store &amp; online' : 'Cyber Monday is over') + '</div>' +
        '<h1 class="crx-d">' + (live ? 'Cyber Monday' : 'Still on sale') + '</h1>' +
        '<p class="crx-bfp-lead">' + (live ? 'All Cyber Monday items are final sale.' : 'Sale items are final sale.') + '</p>' +
      '</div></header>' +
      '<nav class="crx-bfp-jump"><div class="crx-bfp-jump__in">' + secs.map(function (s) {
        return '<a href="#' + s.id + '">' + esc(s.nav || s.title) + '<span data-crx-bf-up="' + s.id + '"></span></a>'; }).join("") + "</div></nav>" +
      secs.map(function (s) {
        return '<section class="crx-bfp-sec" id="' + s.id + '">' + (s.promo ? PKG : "") + '<div class="crx-bfp-sec__head">' +
          '<span class="crx-l crx-bfp-up" data-crx-bf-up2="' + s.id + '"></span>' +
          '<h2 class="crx-d">' + esc(s.title) + '</h2><p class="crx-bfp-sub">' + esc(s.sub).replace(/\n/g, "<br>") + '</p>' +
          '<p class="crx-bfp-n" data-crx-bf-n2="' + s.id + '"></p></div>' +

          '<div class="crx-bfp-grid"></div></section>';
      }).join("") +
      '<div class="crx-bfp-foot">All sale and Cyber Monday items are final sale. Free pickup at 1115 Bank Street, Ottawa, or we ship across Canada. ' +
      'Questions? <a href="mailto:sales@thecyclery.ca">sales@thecyclery.ca</a> · (613) 730-2856</div></div>';
    var cd = pageMount.querySelector("[data-crx-bf-count]");
    if (cd) countdown(cd);
    var box = pageMount.closest(".text-page__content");
    var head = box && box.previousElementSibling;
    if (head && head.tagName === "SECTION" && head.querySelector("h1")) head.style.display = "none";
    if (box) { box.style.paddingTop = "0"; box.style.maxWidth = "none"; }

    var smax = pageMount.querySelector("[data-crx-bf-smax]");
    if (smax) getJSON("/salomon-s-max-carbon-skate-mv-boot.html").then(function (d) {
      if (d.product && d.product.image) smax.style.backgroundImage = "url(" + CDN + d.product.image + "/600x600x1/image.jpg)";
    }).catch(function () {});

    secs.forEach(function (s) {
      var sec = pageMount.querySelector("#" + s.id), grid = sec.querySelector(".crx-bfp-grid");
      loadSection(s).then(function (items) {
        var n = items.length;
        var up = 0;
        items.forEach(function (p) { var o = p.price.price_old, v = p.price.price; if (o > v) up = Math.max(up, Math.round((1 - v / o) * 100)); });
        var upTxt = s.label ? s.label + (up > 20 ? " · Up to " + up + "% off" : "") : up ? "Up to " + up + "% off" : s.tag === false ? "Cyber Monday prices" : "";
        var u1 = pageMount.querySelector('[data-crx-bf-up="' + s.id + '"]'); if (u1) u1.textContent = up ? " −" + up + "%" : "";
        var u2 = sec.querySelector("[data-crx-bf-up2]"); if (upTxt) u2.textContent = upTxt; else u2.remove();
        sec.querySelector("[data-crx-bf-n2]").textContent = n ? n + (n === 1 ? " item" : " items") : "";
        if (!n) { grid.outerHTML = '<p class="crx-bf-empty">New deals going up. Check back soon, or ask us in store.</p>'; return; }
        var SHOW = 8;
        grid.innerHTML = items.slice(0, SHOW).map(function (p) { return card(p, s.tag); }).join("");
        if (n > SHOW || window.innerWidth <= 640 && n > 2) {
          var btn = document.createElement("button");
          btn.className = "crx-bfp-more"; btn.type = "button"; btn.textContent = "Show all " + n + " →";
          btn.onclick = function () {
            grid.insertAdjacentHTML("beforeend", items.slice(SHOW).map(function (p) { return card(p, s.tag); }).join(""));
            grid.className += " crx-bfp-grid--all"; btn.remove();
          };
          grid.after(btn);
        }
      });
    });
  }

  /* ── site-wide: tag the same products on every page (categories, search, product pages) ── */
  function paintAll(map) {
    Array.prototype.forEach.call(document.querySelectorAll(".prod-card:not(.crx-bf-card)"), function (c) {
      var a = c.querySelector('a[href$=".html"]'); if (!a) return;
      var t = map[slugOf(a.getAttribute("href"))]; if (!t) return;
      var b = c.querySelector(".prod-card__badge");
      if (!b) { b = document.createElement("span"); b.className = "prod-card__badge"; c.insertBefore(b, c.firstChild); }
      b.textContent = t; b.className += " crx-bf-badge"; b.style.display = "";
      c.className += " crx-bf-card";
    });
    var w = document.querySelector(".product__price-wrapper");
    var t2 = map[slugOf(location.pathname)];
    if (w && t2 && !document.querySelector(".crx-bf-badge--page")) {
      var pb = document.createElement("span"); pb.className = "crx-bf-badge crx-bf-badge--page"; pb.textContent = t2;
      w.parentNode.insertBefore(pb, w); w.className += " crx-bf-price";
    }
  }
  if (live && !pageMount) {
    var KEY = "crxBFmap2", cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) {}
    var ready = cached && Date.now() - cached.t < 30 * 60 * 1000 ? Promise.resolve(cached.m) :
      Promise.all(SECTIONS.filter(function (s) { return s.tag && s.tag !== "dc"; }).map(function (s) {
        return loadSection(s).then(function (items) { return items.map(function (p) {
          var o = p.price.price_old, n = p.price.price;
          return [slugOf(p.url), !(o > n) ? "" : s.tag === "plain" ? "Cyber Monday" : "Cyber Monday −" + Math.round((1 - n / o) * 100) + "%"];
        }); });
      })).then(function (lists) {
        var m = {}; lists.forEach(function (l) { l.forEach(function (x) { if (x[1]) m[x[0]] = x[1]; }); });
        try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), m: m })); } catch (e) {}
        return m;
      });
    ready.then(function (m) {
      paintAll(m);
      var timer; new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(function () { paintAll(m); }, 200); })
        .observe(document.body, { childList: true, subtree: true });
    });
  }

  /* ── announcement bar: neon + Cyber Monday text while live ── */
  if (live) {
    var bar = document.querySelector(".main-header__top-section");
    var msg = bar && bar.querySelector(".main-header__nav-grid > div");
    if (bar) { bar.style.background = "#E4FF3A"; bar.style.color = "#000"; Array.prototype.forEach.call(bar.querySelectorAll("a"), function (a) { a.style.color = "#000"; }); }
    if (msg) { msg.textContent = "CYBER MONDAY · NOV 20–30 · SHOP THE DEALS →"; msg.style.fontWeight = "800"; msg.style.letterSpacing = ".06em"; }
  }

  /* ── homepage rows (Bont): header link + special-order card, once the row has loaded ── */
  function polishBont() {
    var m = document.querySelector(".crx-hp-bont-mount");
    var h = m && m.querySelector(".crx-hpr__head");
    if (!h) return false;
    if (!h.querySelector(".crx-hpr__all")) h.insertAdjacentHTML("beforeend", '<a class="crx-hpr__all" href="/brands/bont-cycling/">Shop Bont →</a>');
    var g = m.querySelector(".crx-hpr__grid");
    if (g && !g.querySelector(".crx-hpr-info")) {
      g.className = g.className.replace(/\s*crx-hpr__grid--n\d/g, "");
      g.insertAdjacentHTML("beforeend", '<div class="crx-hpr-info"><span class="crx-l">Special order</span>' +
        '<b>Every size, Standard and Wide. Not on the shelf? We\'ll special-order your size.</b><span>Special orders are final sale.</span></div>');
    }
    return true;
  }
  if (isHome) { var pb = 0, pbt = setInterval(function () { if (polishBont() || ++pb > 40) clearInterval(pbt); }, 250); }

  /* ── homepage: Cyber Monday hero now (countdown), the rest from Nov 20 ── */
  if (isHome) {
    var slide = document.querySelector(".hero-slideshow");
    var hero = slide && (slide.closest("section") || slide);
    if (hero && live) {
      var dealSecs = SECTIONS.filter(function (x) { return live || x.id !== "wahoo"; });
      hero.insertAdjacentHTML("beforebegin", heroHTML(false) +
        '<nav class="crx-bf crx-bf-deals"><div class="crx-bf-deals__in">' + dealSecs.map(function (x) {
          return '<a href="' + PAGE + '#' + x.id + '"><b>' + esc(x.nav || x.title) + '</b><span class="crx-l" data-crx-bf-deal="' + x.id + '">' +
            (x.tag === false ? "BF prices" : "") + '</span></a>'; }).join("") + '</div></nav>');
      dealSecs.forEach(function (x) {
        if (x.tag === false) return;
        loadSection(x).then(function (items) {
          var up = 0;
          items.forEach(function (p) { var o = p.price.price_old, v = p.price.price; if (o > v) up = Math.max(up, Math.round((1 - v / o) * 100)); });
          var el = document.querySelector('[data-crx-bf-deal="' + x.id + '"]');
          if (el && up) el.textContent = (x.id === "bont" ? up + "% off" : "Up to " + (x.id === "clothing" ? Math.floor(up / 10) * 10 : up) + "% off");
        });
      });
      hero.style.display = "none";
      var cdh = document.querySelector(".crx-bf-hero--home [data-crx-bf-count]");
      if (cdh) countdown(cdh);
    }
    /* after the sale: winter hero, storage + nordic tiles, Zwift Ride, brands, door crashers, then Lightspeed's own sections */
    if (!live && hero) {
      hero.insertAdjacentHTML("beforebegin",
        '<section class="crx-bf crx-bf-hero crx-bf-hero--home crx-bf-hero--winter"><div class="crx-bf-hero__img" style="background-image:url(' + WINTER.img + ')"></div><div class="crx-bf-hero__fade"></div>' +
        '<div class="crx-bf-hero__in"><div><div class="crx-l crx-bf-kick">' + esc(WINTER.kicker) + '</div><h1 class="crx-d">' + WINTER.title + '</h1>' +
        '<p class="crx-bf-lead">' + esc(WINTER.lead) + '</p><div class="crx-bf-btns">' +
        '<a class="crx-bf-btn crx-bf-btn--neon" href="' + WINTER.url + '">' + esc(WINTER.cta) + '</a>' +
        '<a class="crx-bf-btn crx-bf-btn--ghost" href="' + WINTER.url2 + '">' + esc(WINTER.cta2) + '</a></div></div></div></section>');
      hero.style.display = "none";
      var lr = document.querySelector(".crx-lrfs-mount"), br = document.querySelector(".crx-homebike-alt-b-mount"), bo = document.querySelector(".crx-hp-bont-mount");
      if (bo) bo.style.display = "none";
      if (lr && br) lr.parentNode.insertBefore(br, lr.nextSibling);
      if (lr && PUSH) lr.insertAdjacentHTML("afterend", '<section class="crx-bf crx-bf-push"><a href="' + PUSH.url + '"><span class="crx-bf-push__img" style="background-image:url(' + PUSH.img + ')"></span>' +
          '<span class="crx-bf-push__body"><span class="crx-l">' + esc(PUSH.tag) + '</span><span class="crx-bf-push__t">' + esc(PUSH.title) + '<small>' + esc(PUSH.sub) + '</small></span>' +
          '<span class="crx-bf-push__line">' + esc(PUSH.line) + '</span><span class="crx-bf-push__p">' + esc(PUSH.price) + '</span><span class="crx-bf-go">' + esc(PUSH.cta) + '</span></span></a></section>');
      var dcAt = br || lr || hero;
      dcAt.insertAdjacentHTML("afterend",
        '<div class="crx-bf crx-bf-homedc"><section class="crx-hpr" id="crx-bf-home-dc"><div class="crx-hpr__head"><div>' +
        '<p class="crx-hpr__kicker">One-off frames &amp; bikes<span data-crx-bf-dcup></span></p><h2 class="crx-hpr__title">Door crashers</h2>' +
        '</div></div><div class="crx-hpr__grid"></div></section></div>');
      loadSection(SECTIONS[0]).then(function (items) {
        var g = document.querySelector("#crx-bf-home-dc .crx-hpr__grid"), up = 0;
        items.forEach(function (p) { var o = p.price.price_old, v = p.price.price; if (o > v) up = Math.max(up, Math.round((1 - v / o) * 100)); });
        if (up > 20) document.querySelector("[data-crx-bf-dcup]").textContent = " · Up to " + up + "% off";
        if (!items.length) { document.getElementById("crx-bf-home-dc").style.display = "none"; return; }
        g.innerHTML = items.slice(0, 4).map(function (p) { return card(p, "dc"); }).join("");
      });
    }
    var bfHero = live && (document.querySelector(".crx-bf-deals") || document.querySelector(".crx-bf-hero--home"));
    if (bfHero) {
      var dcs = SECTIONS[0];
      bfHero.insertAdjacentHTML("afterend",
        '<div class="crx-bf crx-bf-homedc"><section class="crx-hpr" id="crx-bf-home-dc"><div class="crx-hpr__head"><div>' +
        '<p class="crx-hpr__kicker">One-off frames &amp; bikes<span data-crx-bf-dcup></span></p><h2 class="crx-hpr__title">Door crashers</h2>' +
        '</div><a class="crx-hpr__all" href="' + PAGE + '#door-crashers">See all →</a></div><div class="crx-hpr__grid"></div></section></div>' +
        (live && PUSH ? '<section class="crx-bf crx-bf-push"><a href="' + PUSH.url + '"><span class="crx-bf-push__img" style="background-image:url(' + PUSH.img + ')"></span>' +
          '<span class="crx-bf-push__body"><span class="crx-l">' + esc(PUSH.tag) + '</span><span class="crx-bf-push__t">' + esc(PUSH.title) + '<small>' + esc(PUSH.sub) + '</small></span>' +
          '<span class="crx-bf-push__line">' + esc(PUSH.line) + '</span><span class="crx-bf-push__p">' + esc(PUSH.price) + '</span><span class="crx-bf-go">' + esc(PUSH.cta) + '</span></span></a></section>' : "") +
        (live ? '<section class="crx-bf crx-bf-tiles"><div class="crx-bf-tiles__in">' + TILES.map(function (t, i) {
          return '<a class="crx-bf-tile" href="' + t.url + '" style="background-image:url(' + t.img + ')">' +
            '<span class="crx-l">' + esc(t.tag) + '</span><span class="crx-d crx-bf-tile__big" data-crx-bf-tile="' + i + '">' + esc(t.big) + '</span>' +
            '<span class="crx-bf-tile__line">' + esc(t.line) + '</span><span class="crx-bf-go">' + esc(t.cta) + "</span></a>";
        }).join("") + "</div></section>" : ""));
      loadSection(dcs).then(function (items) {
        var g = document.querySelector("#crx-bf-home-dc .crx-hpr__grid");
        var up = 0;
        items.forEach(function (p) { var o = p.price.price_old, v = p.price.price; if (o > v) up = Math.max(up, Math.round((1 - v / o) * 100)); });
        if (up > 20) document.querySelector("[data-crx-bf-dcup]").textContent = " · Up to " + up + "% off";
        if (!items.length) { document.getElementById("crx-bf-home-dc").style.display = "none"; return; }
        g.innerHTML = items.slice(0, 4).map(function (p) { return card(p, dcs.tag); }).join("");
      });
      if (live) TILES.forEach(function (t, i) {
        if (false) getJSON("/" + t.product + ".html").then(function (d) {
          var el = document.querySelector('[data-crx-bf-prod="' + i + '"]');
          if (el && d.product && d.product.image) el.style.backgroundImage = "url(" + CDN + d.product.image + "/600x600x1/image.jpg)";
        }).catch(function () {});
        if (t.up) loadSection(SECTIONS.filter(function (x) { return x.id === t.up; })[0]).then(function (items) {
          var up = 0;
          items.forEach(function (p) { var o = p.price.price_old, v = p.price.price; if (o > v) up = Math.max(up, Math.round((1 - v / o) * 100)); });
          var h = document.querySelector('[data-crx-bf-tile="' + i + '"]');
          if (h && up > 20) h.textContent = "−" + Math.floor(up / 10) * 10 + "%";
        });
      });
      /* winter storage tile goes big on its own; the ski tile is covered above */
      var lr = live && document.querySelector(".crx-lrfs-mount");
      if (lr) {
        lr.className += " crx-lrfs--solo";
        var lt = lr.querySelector(".crx-lrfs__title"); if (lt) lt.textContent = "Winter bike storage";
        var ls = lr.querySelector(".crx-lrfs__sub"); if (ls) ls.textContent = "Store your bike for the winter and pick it up tuned and ready on April 1.";
        var lb = lr.querySelector(".crx-lrfs__tile .crx-lrfs__body"), lc = lb && lb.querySelector(".crx-lrfs__cta");
        if (lc && !lb.querySelector(".crx-lrfs__more")) lc.insertAdjacentHTML("beforebegin", '<span class="crx-lrfs__more">Level 2 Tune included. Pick it up tuned and ready on April 1.</span>');
      }
    }
  }
}

/* ───────────────────────────────────────────────────
   10. 12 GIFTS OF CHRISTMAS (Dec 13–24, 2026)
   Page:  eCom page /service/gift-guide/ with <div class="crx-gg-mount"></div>
   Home:  replaces the winter hero while it runs (Dec 13–24).
   One gift opens each morning at midnight (Toronto time).
   Preview any day: ?crxgg=5  (shows the page as on day 5)
   ─────────────────────────────────────────────────── */
function crxInitGiftGuide() {
  var START = Date.parse("2026-12-13T00:00:00-05:00");
  var END = Date.parse("2026-12-24T00:00:00-05:00");   /* ended early: Boxing Day takes over on Dec 24 */
  var PAGE = "/service/gift-guide/";
  var CDN = "https://cdn.shoplightspeed.com/shops/635245/files/";
  var PNG = "https://reginatrevs.github.io/cyclery-js/gg/"; /* cut-out photos for the polaroids */
  var DATES = ["Sun Dec 13", "Mon Dec 14", "Tue Dec 15", "Wed Dec 16", "Thu Dec 17", "Fri Dec 18", "Sat Dec 19", "Sun Dec 20", "Mon Dec 21", "Tue Dec 22", "Wed Dec 23", "Thu Dec 24"];

  /* The 12 gifts, in order. slug = product URL without .html. who = shown in red. why = one or two sentences. */
  var GIFTS = [
    { w: "ski", b: "150", slug: "salomon-s-max-carbon-skate-mv-boot", png: "smax", name: "Salomon S/Max Carbon skate boot", who: "For the skate skier ready to upgrade", why: "A racing skate boot at its best price this season. Sizes are limited, so check theirs first." },
    { w: "ski", b: "100", slug: "swix-tbs-pendulum-basket-kit-pro", png: "pendulum", name: "Swix TBS Pendulum Basket Kit Pro", who: "For the Nordic skier with Swix poles", why: "Three pairs of carbon pendulum baskets (leaf, paw and claw) for Swix TBS poles, so they have the right basket for every kind of snow." },
    { w: "commuter cyclist", b: "50", slug: "topeak-redlite-aero-rear-light", png: "light", name: "Topeak Redlite Aero rear light", who: "For the commuter", why: "Short winter days mean riding home in the dark. A bright rear light is the most useful gift on this list." },
    { w: "cyclist commuter", b: "50", slug: "silca-super-secret-20-3oz", png: "silca", name: "Silca Super Secret drip wax", who: "For anyone who rides", why: "Keeps a chain quiet and clean for longer. Every rider uses chain lube, few buy the good stuff for themselves." },
    { w: "ski cyclist commuter", b: "50", slug: "icebreaker-merino-200-oasis-balaclava-unisex", png: "balaclava", name: "Icebreaker merino balaclava", who: "For winter riders and skiers", why: "Merino face and neck cover for cold mornings. Fits under a helmet or a toque, and works off the bike too." },
    { w: "ski cyclist unsure", b: "25 50", slug: "jakroo-budal-lite-headband-the-cyclery", png: "headband", name: "The Cyclery headband by Jakroo", who: "For locals and anyone who skis our trails", why: "A light ski headband with our shop logo. Keeps ears warm on cold laps without the bulk of a toque, and a gift with a bit of Ottawa in it." },
    { w: "cyclist indoor", b: "50", slug: "precision-fuel-carb-electrolyte-drink-mix-510g", png: "pfuel", name: "Precision Fuel carb & electrolyte mix", who: "For the rider who trains all winter", why: "Drink mix for long rides and indoor sessions. The stocking stuffer that always gets used." },
    { w: "indoor cyclist", b: "100", slug: "garmin-hrm-200-ant-bt", png: "hrm", name: "Garmin HRM 200 heart rate strap", who: "For the indoor rider", why: "Pairs over ANT+ and Bluetooth with their trainer app or bike computer. Makes every indoor session count." },
    { w: "cyclist", b: "100", slug: "silca-chain-waxing-system", png: "waxsys", name: "Silca chain waxing system", who: "For the tinkerer", why: "Hot wax a chain at home. A project gift they'll use all year, and a quieter, cleaner bike." },
    { w: "ski", b: "100", slug: "vauhti-thermo-drinkbelt-klaebo-edition", png: "drinkbelt", name: "Vauhti Thermo Drinkbelt, Klaebo Edition", who: "For the skier who goes long", why: "An insulated bottle belt that keeps drinks warm on cold days, with a zip pocket for snacks. Klæbo approved." },
    { w: "cyclist", b: "50", slug: "elite-vico-carbon-cage", png: "cage", name: "Elite Vico Carbon bottle cage", who: "For the road rider", why: "A light carbon cage that holds bottles tight on rough roads. Easy to fit, easy to wrap, and every bike needs two." },
    { w: "unsure ski cyclist commuter indoor", b: "50 100 150", card: true, name: "Cyclery gift card, any amount", url: "/giftcard/", who: "For anyone you're not sure about", why: "Christmas Eve and still stuck? Any amount, in store or online. They pick, you're the hero." }
  ];

  var qs = location.search.match(/[?&]crxgg=(\d+)/);
  var now = Date.now();
  var day = qs ? Math.min(12, Math.max(1, +qs[1])) : Math.floor((now - START) / 864e5) + 1;
  var active = !!qs || (now >= START && now < END);
  if (!active) {
    /* guide is over: its page sends people to the homepage (preview with ?crxgg=5 still works) */
    if (now >= END && document.querySelector(".crx-gg-mount")) location.replace("/");
    return;
  }
  if (day > 12) day = 12;
  window.crxGGOn = true;

  var isHome = location.pathname === "/" || location.pathname === "";
  var mount = document.querySelector(".crx-gg-mount");
  if (!isHome && !mount) { bar(); return; }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function money(n) { return "C$" + (+n).toFixed(2).replace(/\.00$/, ""); }
  function getJSON(u) { return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "format=json", { credentials: "same-origin" }).then(function (r) { return r.json(); }); }
  var cache = {};
  function product(g) {
    if (g.card) return Promise.resolve({ name: g.name, url: g.url, img: "", price: "", old: 0 });
    if (cache[g.slug]) return cache[g.slug];
    return (cache[g.slug] = getJSON("/" + g.slug + ".html").then(function (d) {
      var p = d.product || {}, im = p.image && (p.image.id || p.image);
      return { name: g.name || p.title || "", url: "/" + g.slug + ".html", img: g.png ? PNG + g.png + ".png" : im ? CDN + im + "/600x600x2/" + g.slug + ".jpg" : "", price: p.price && p.price.price, old: p.price && p.price.price_old };
    }).catch(function () { return { name: g.name || "", url: "/" + g.slug + ".html", img: "", price: "", old: 0 }; }));
  }

  /* fonts + styles */
  if (!document.getElementById("crx-gg-font")) {
    var f = document.createElement("link"); f.id = "crx-gg-font"; f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Archivo:ital,wght@1,900&family=IBM+Plex+Mono:wght@400;500&display=swap";
    document.head.appendChild(f);
  }
  var GRAIN = "url(\"data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.9' numOctaves='1' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .9 0 0 0 -.38'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>") + "\")";
  var SNOW = "radial-gradient(rgba(255,255,255,.95) 1.4px,transparent 2px),radial-gradient(rgba(255,255,255,.85) 2.2px,transparent 3px),radial-gradient(rgba(255,255,255,.7) 1px,transparent 1.6px),radial-gradient(rgba(255,255,255,.9) 3px,transparent 4px)";
  var css = [
    ".crx-gg{--slate:#1E2A33;--steel:#5E6E7A;--red:#A41314;--ink:#16202A;--frost:#F3F5F7;font-family:inherit;color:var(--ink)}",
    ".crx-gg *{box-sizing:border-box}",
    ".crx-gg .m{font-family:'IBM Plex Mono',ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase}",
    ".crx-gg .d{font-family:'Archivo','Helvetica Neue',Arial,sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:-.02em;line-height:.9}",
    ".crx-gg .btn{display:inline-block;padding:17px 27px;font-size:13px;text-decoration:none!important;border:1.5px solid transparent}",
    ".crx-gg .btn--red{background:var(--red);color:#fff!important}",
    ".crx-gg .btn--line{border-color:currentColor}",
    /* hero */
    ".crx-gg-hero{position:relative;overflow:hidden;width:100vw;margin-left:calc(50% - 50vw);margin-top:0;padding:64px max(24px,calc(50vw - 656px)) 80px;display:grid;grid-template-columns:1fr 520px;gap:40px;align-items:center;color:#fff;background:radial-gradient(38% 66% at 78% 56%,rgba(240,246,250,1) 0%,rgba(200,220,233,.9) 30%,rgba(140,174,198,.5) 58%,rgba(140,174,198,0) 82%),linear-gradient(90deg,#1E3550 0%,#2F5070 40%,#5F86A6 72%,#8DAEC6 100%)}",
    ".crx-gg-hero:before,.crx-gg-hero:after{content:'';position:absolute;inset:0;pointer-events:none}",
    ".crx-gg-hero:before{background-image:" + SNOW + ";background-size:83px 97px,157px 139px,61px 71px,233px 211px;background-position:7px 11px,51px 37px,13px 3px,90px 60px;opacity:.85;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.08) 0,rgba(0,0,0,.08) 45%,#000 66%);mask-image:linear-gradient(90deg,rgba(0,0,0,.08) 0,rgba(0,0,0,.08) 45%,#000 66%)}",
    ".crx-gg-hero:after{background-image:radial-gradient(rgba(255,255,255,.9) 3.5px,transparent 5px),radial-gradient(rgba(255,255,255,.8) 2.5px,transparent 4px);background-size:211px 187px,131px 163px;background-position:40px 20px,110px 90px;filter:blur(1.5px);opacity:.8;-webkit-mask-image:linear-gradient(90deg,transparent 0,transparent 45%,#000 66%);mask-image:linear-gradient(90deg,transparent 0,transparent 45%,#000 66%)}",
    ".crx-gg-hero>*{position:relative;z-index:1}",
    ".crx-gg-hero:before,.crx-gg-hero:after,.crx-gg-strip:before{display:none!important}",
    ".crx-gg-hero__copy{display:flex;flex-direction:column;gap:22px;align-items:flex-start}",
    ".crx-gg-hero__kick{font-size:13px;color:#fff}",
    ".crx-gg-hero h1{margin:0;font-size:clamp(52px,7vw,104px);color:#fff;text-shadow:0 2px 24px rgba(10,20,26,.35)}",
    ".crx-gg-hero p{margin:0;font-size:19px;line-height:1.55;max-width:520px;color:#fff;text-shadow:0 1px 12px rgba(10,20,26,.4)}",
    ".crx-gg-hero__btns{display:flex;gap:12px;flex-wrap:wrap}",
    ".crx-gg-hero__note{font-size:12px;color:#fff}",
    /* tree */
    ".crx-gg-tree{display:flex;flex-direction:column;align-items:center;gap:6px}",
    ".crx-gg-tree__row{display:flex;gap:10px}",
    ".crx-gg-tree__star{width:44px;height:44px}",
    /* polaroid */
    ".crx-gg-pol{position:relative;display:block;background:#fff;padding:var(--b,12px) var(--b,12px) 0;box-shadow:0 1px 0 rgba(0,0,0,.05),0 16px 34px -20px rgba(20,32,42,.45);text-decoration:none!important;color:var(--ink)!important}",
    ".crx-gg-pol__ph{position:relative;aspect-ratio:1/1;overflow:hidden;background:radial-gradient(120% 90% at 50% 30%,#F1F4F6 0%,#CDD6DC 55%,#90A0AB 100%)}",
    ".crx-gg-pol__ph:before{display:none;content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.95) 1px,transparent 1.7px),radial-gradient(rgba(255,255,255,.7) 1.6px,transparent 2.2px);background-size:31px 37px,67px 61px;background-position:3px 7px,29px 13px;z-index:1;pointer-events:none;opacity:.55}",
    ".crx-gg-pol__ph img{position:absolute;left:12%;top:12%;width:76%;height:76%;object-fit:contain;filter:drop-shadow(0 14px 16px rgba(20,32,42,.22))}",
    ".crx-gg-pol__ph--photo img{inset:0;left:0;top:0;width:100%;height:100%;object-fit:cover;mix-blend-mode:normal;filter:saturate(.8)}",
    ".crx-gg-pol__card{position:absolute;left:19%;right:19%;top:30%;aspect-ratio:1.6/1;background:var(--red);border-radius:5px;box-shadow:0 14px 30px -12px rgba(0,0,0,.5);display:flex;align-items:flex-end;padding:7%;color:#fff;font-size:10px}",
    ".crx-gg-pol__cap{font-size:11px;padding:10px 2px 12px;line-height:1.45}",
    ".crx-gg-pol__today{position:absolute;right:-8px;top:-10px;z-index:2;font-size:10px;background:var(--red);color:#fff;padding:4px 7px;transform:rotate(3deg)}",
    ".crx-gg-pol--locked{opacity:.85;box-shadow:0 10px 24px -20px rgba(20,32,42,.25)}",
    ".crx-gg-pol--locked .crx-gg-pol__ph{background:linear-gradient(180deg,#EEF2F5,#E2E8EC);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#C3CCD3}",
    ".crx-gg-pol--locked .crx-gg-pol__ph:before{opacity:.9}",
    ".crx-gg-pol--locked .d{font-style:normal;font-size:38px}",
    ".crx-gg-pol--locked .crx-gg-pol__cap{color:#8a96a0}",
    ".crx-gg-tree .crx-gg-pol{--b:8px;width:104px}",
    ".crx-gg-tree .crx-gg-pol__cap{font-size:9px;padding:6px 1px 8px}",
    /* sections */
    ".crx-gg-sec{padding:72px 0 8px}",
    ".crx-gg-head{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:1.5px solid var(--ink);padding-bottom:14px;margin-bottom:30px;gap:16px}",
    ".crx-gg-head span{font-size:12px;color:var(--steel)}",
    ".crx-gg-head h2{margin:10px 0 0;font-size:clamp(30px,4vw,44px);color:var(--slate)}",
    ".crx-gg-head a{font-size:12px;color:var(--ink)!important;border-bottom:1.5px solid var(--ink);padding-bottom:3px;text-decoration:none!important;white-space:nowrap}",
    ".crx-gg-today{display:grid;grid-template-columns:minmax(0,480px) 1fr;gap:56px;align-items:center}",
    ".crx-gg-today .crx-gg-pol{--b:18px;transform:rotate(-1deg)}",
    ".crx-gg-today .crx-gg-pol__cap{font-size:13px}",
    ".crx-gg-today__txt{display:flex;flex-direction:column;gap:16px;align-items:flex-start}",
    ".crx-gg-today__who{font-size:13px;color:var(--red)}",
    ".crx-gg-today__name{font-size:clamp(32px,4.4vw,58px);color:var(--slate)}",
    ".crx-gg-today__why{font-size:18px;line-height:1.55;max-width:540px;color:#2C3842}",
    ".crx-gg-price{font-weight:800;font-size:28px}",
    ".crx-gg-price s{font-size:.6em;color:#8a96a0;font-weight:600;margin-left:8px}",
    ".crx-gg-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px 24px}",
    ".crx-gg-item{display:flex;flex-direction:column;gap:10px}",
    ".crx-gg-item__who{font-size:11px;color:var(--red)}",
    ".crx-gg-item__name{font-size:16px;font-weight:700;color:var(--ink)!important;text-decoration:none!important}",
    ".crx-gg-item__why{font-size:14px;line-height:1.5;color:#45525C}",
    ".crx-gg-item .crx-gg-price{font-size:16px}",
    ".crx-gg-next{position:relative;overflow:hidden;min-height:380px;padding:26px;display:flex;flex-direction:column;justify-content:space-between;background:transparent;border:1.5px dashed #B5C2CA}",
    ".crx-gg-next:before{display:none;content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.95) 1.4px,transparent 2px),radial-gradient(rgba(255,255,255,.8) 2.4px,transparent 3.2px);background-size:59px 67px,131px 113px;background-position:5px 9px,41px 27px;opacity:.5;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 35%,transparent 70%);mask-image:linear-gradient(180deg,#000 0,#000 35%,transparent 70%)}",
    ".crx-gg-next>*{position:relative}",
    ".crx-gg-next__tag{align-self:flex-start;font-size:11px;color:var(--steel);border:1px solid #B5C2CA;padding:5px 8px}",
    ".crx-gg-next .d{font-size:38px;color:#9AA8B2}",
    ".crx-gg-next__hint{font-size:12px;margin-top:14px;color:var(--slate)}",
    ".crx-gg-next p{font-size:14px;margin:8px 0 0;color:#5E6E7A;line-height:1.5}",
    ".crx-gg-duo{display:grid;grid-template-columns:1fr;gap:20px;margin-top:72px}",
    ".crx-gg-duo>a{min-height:240px;padding:44px;display:flex;flex-direction:column;justify-content:space-between;text-decoration:none!important}",
    ".crx-gg-duo__dark{background:var(--slate);color:#E8EDF1!important}",
    ".crx-gg-duo__light{background:#fff;color:var(--ink)!important}",
    ".crx-gg-duo .d{font-size:clamp(34px,4vw,54px)}",
    ".crx-gg-duo__light .d{color:var(--slate)}",
    ".crx-gg-duo .m{font-size:12px}",
    ".crx-gg-duo__go{align-self:flex-start;border-bottom:1.5px solid currentColor;padding-bottom:3px}",
    ".crx-gg-info{display:grid;grid-template-columns:repeat(2,1fr);gap:40px;padding:64px 0 24px}",
    ".crx-gg-info>div{border-top:1.5px solid var(--ink);padding-top:16px;display:flex;flex-direction:column;gap:8px}",
    ".crx-gg-info .m{font-size:12px;color:var(--red)}",
    ".crx-gg-info b{font-size:21px}",
    ".crx-gg-info p{margin:0;font-size:15px;color:#45525C}",
    /* finder */
    ".crx-gg-find{background:#EEF2F5;padding:36px 36px 40px;margin-top:72px}",
    ".crx-gg-find h2{margin:8px 0 6px;font-size:clamp(30px,4vw,44px);color:var(--slate)}",
    ".crx-gg-find__lead{margin:0 0 22px;font-size:16px;color:#45525C}",
    ".crx-gg-find__row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}",
    ".crx-gg-find__lab{font-size:11px;color:var(--steel);width:70px}",
    ".crx-gg-chip{font:inherit;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;padding:11px 15px;background:#fff;color:var(--ink);border:1.5px solid #C9D4DB;cursor:pointer;text-decoration:none!important}",
    ".crx-gg-chip:hover{border-color:var(--slate)}",
    ".crx-gg-chip[aria-pressed=true]{background:var(--slate);border-color:var(--slate);color:#fff}",
    ".crx-gg-find__res{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:22px}",
    ".crx-gg-res{display:flex;gap:12px;align-items:center;background:#fff;padding:10px;text-decoration:none!important;color:var(--ink)!important}",
    ".crx-gg-res img{width:64px;height:64px;object-fit:contain;flex:none}",
    ".crx-gg-res__n{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:700;line-height:1.3}",
    ".crx-gg-res__n small{font-family:'IBM Plex Mono',monospace;font-weight:400;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--red)}",
    ".crx-gg-res--lock{background:transparent;border:1.5px dashed #B5C2CA}",
    ".crx-gg-res__lock{width:64px;height:64px;flex:none;display:flex;align-items:center;justify-content:center;background:#E2E8EC;color:#9AA8B2;font-family:'Archivo',Arial,sans-serif;font-weight:900;font-style:italic;font-size:22px}",
    ".crx-gg-res--lock .crx-gg-res__n{font-weight:500;color:#45525C}",
    ".crx-gg-find__none{font-size:14px;color:#45525C;margin-top:18px}",
    ".crx-gg-find__sub{display:flex;justify-content:space-between;align-items:baseline;margin:30px 0 0;font-size:12px;color:var(--steel)}",
    ".crx-gg-find__sub a{color:var(--ink)!important;border-bottom:1.5px solid var(--ink);text-decoration:none!important}",
    ".crx-gg-shop{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:14px}",
    ".crx-gg-shop a{display:flex;flex-direction:column;gap:5px;background:#fff;padding:10px;text-decoration:none!important;color:var(--ink)!important;font-size:12px;line-height:1.3}",
    ".crx-gg-shop img{width:78%;margin:0 auto 4px;aspect-ratio:1/1;object-fit:contain}",
    ".crx-gg-shop b{font-size:13px}",
    ".crx-gg-shop s{color:#8a96a0;font-weight:400;margin-left:6px;font-size:12px}",
    ".crx-gg-shop__sale{color:var(--red)}",
    /* homepage strip */
    ".crx-gg-strip{position:relative;overflow:hidden;background:#A41314;width:100vw;margin-left:calc(50% - 50vw);padding:40px max(20px,calc(50vw - 656px));display:flex;gap:18px 40px;align-items:center;justify-content:space-between;flex-wrap:wrap}",
    ".crx-gg-strip:before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.5) 1.2px,transparent 2px),radial-gradient(rgba(255,255,255,.35) 2px,transparent 3px);background-size:83px 61px,151px 113px;background-position:11px 7px,57px 31px}",
    ".crx-gg-strip>*{position:relative}",
    ".crx-gg-strip__t{display:flex;flex-direction:column;gap:6px}",
    ".crx-gg-strip__t span{font-size:14px;color:#F6D9D9}",
    ".crx-gg-strip .crx-gg-chip{background:transparent;color:#fff;border-color:rgba(255,255,255,.6);padding:14px 20px;font-size:13px}",
    ".crx-gg-strip .crx-gg-chip:hover{background:#fff;color:#A41314!important;border-color:#fff}",
    ".crx-gg-strip .crx-gg-chip:first-child{background:#fff;color:#A41314!important;border-color:#fff}",
    ".crx-gg-strip b{font-family:'Archivo',Arial,sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;font-size:40px;line-height:.95;color:#fff;letter-spacing:-.02em}",
    ".crx-gg-strip__chips{display:flex;flex-wrap:wrap;gap:8px}",
    /* homepage: cold look on the other sections */
    "body.crx-gg-on .crx-hpr__title,body.crx-gg-on .crx-lrfs__title,body.crx-gg-on .crx-hbb h2{color:#1E2A33}",
    "@media(max-width:820px){",
    ".crx-gg-find{padding:24px 18px 28px;margin-top:44px;width:100vw;margin-left:calc(50% - 50vw)}",
    ".crx-gg-find__lab{width:100%}",
    ".crx-gg-chip{padding:10px 12px;font-size:11px}",
    ".crx-gg-find__res{grid-template-columns:1fr;gap:10px}",
    ".crx-gg-shop{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}",
    ".crx-gg-shop a{padding:7px;font-size:10.5px}.crx-gg-shop b{font-size:12px}.crx-gg-shop s{display:block;margin:0}",
    ".crx-gg-strip{padding:28px 16px}.crx-gg-strip b{font-size:30px}.crx-gg-strip__t{width:100%}.crx-gg-strip .crx-gg-chip{padding:11px 13px;font-size:11px}",
    "}",
    /* phone */
    "@media(max-width:820px){",
    ".crx-gg-hero{grid-template-columns:1fr;padding:30px 20px 34px;gap:18px;background:radial-gradient(70% 34% at 50% 68%,rgba(240,246,250,1) 0%,rgba(200,220,233,.9) 30%,rgba(140,174,198,.45) 60%,rgba(140,174,198,0) 85%),linear-gradient(180deg,#1E3550 0%,#2F5070 40%,#5F86A6 100%)}",
    ".crx-gg-hero:before,.crx-gg-hero:after{-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,.06) 0,rgba(0,0,0,.06) 250px,#000 330px);mask-image:linear-gradient(180deg,rgba(0,0,0,.06) 0,rgba(0,0,0,.06) 250px,#000 330px)}",
    ".crx-gg-hero__copy{display:contents}",
    ".crx-gg-hero__kick{order:1;font-size:10px}.crx-gg-hero h1{order:2}.crx-gg-hero p{order:3;font-size:15px}",
    ".crx-gg-hero>.crx-gg-tree{order:4;margin:6px 0}",
    ".crx-gg-hero__btns{order:5;flex-direction:column;width:100%}.crx-gg-hero__btns .btn{text-align:center}",
    ".crx-gg-hero__note{order:6;font-size:9px;text-align:center;width:100%}",
    ".crx-gg-tree__row{gap:6px}.crx-gg-tree .crx-gg-pol{--b:5px;width:58px}.crx-gg-tree .crx-gg-pol__cap{font-size:7px;padding:4px 0 6px}.crx-gg-tree__star{width:30px;height:30px}",
    ".crx-gg-tree .crx-gg-pol__dt{display:none}.crx-gg-tree .crx-gg-pol--locked .d{font-size:20px}.crx-gg-tree .crx-gg-pol__today{font-size:7px;padding:2px 4px}",
    ".crx-gg-sec{padding:40px 0 6px}",
    ".crx-gg-today{grid-template-columns:1fr;gap:22px}.crx-gg-today .crx-gg-pol{--b:12px}",
    ".crx-gg-today__why{font-size:15px}",
    ".crx-gg-grid{grid-template-columns:1fr 1fr;gap:24px 14px}",
    ".crx-gg-item__why{font-size:12px}.crx-gg-item__name{font-size:13px}.crx-gg-item__who{font-size:9px}",
    ".crx-gg-next{min-height:280px;padding:16px}.crx-gg-next .d{font-size:22px}",
    ".crx-gg-duo{grid-template-columns:1fr;margin-top:40px}.crx-gg-duo>a{padding:26px;min-height:0;gap:12px}",
    ".crx-gg-info{grid-template-columns:1fr;gap:22px;padding:34px 0 10px}",
    "}"
  ].join("");
  if (!document.getElementById("crx-gg-css")) { var st = document.createElement("style"); st.id = "crx-gg-css"; st.textContent = css; document.head.appendChild(st); }

  var WHO = [["cyclist", "Cyclist"], ["ski", "Skier"], ["commuter", "Commuter"], ["indoor", "Indoor rider"], ["unsure", "Everyone"]];
  var BUD = [["25", "Under $25"], ["50", "Under $50"], ["100", "$50–150"], ["150", "$150+"]];
  /* "More from the shop": where the finder looks for each pick (popular, in stock, with a photo) */
  var SHOP = {
    cyclist: { src: ["/bike/bike-accessories/", "/clothing/clothing-accessories/", "/bike/tools-lube/", "/nutrition/"], keep: /light|computer|bottle|cage|saddle ?bag|frame bag|pump|multi ?tool|mini ?tool|lube|wax|glove|sock|cap\b|hat\b|warmer|gel|bar\b|chew|drink mix|sunglass|bell|heart|sensor|cleaning kit|tool kit|chamois|buff|neck/i, url: "/bike/bike-accessories/" },
    ski: { src: ["/ski/waxes/", "/ski/waxing-tools-and-accessories/", "/ski/bags-drink-belts/", "/clothing/clothing-accessories/"], keep: /wax|iron|brush|cork|kit|belt|bag|mitt|toque|headband|thermos/i, url: "/ski/" },
    commuter: { src: ["/bike/bike-accessories/"], keep: /light|lock|bell|fender|basket|bag|pannier|mirror|glove|reflect/i, url: "/bike/bike-accessories/" },
    indoor: { src: ["/bike/trainers/", "/nutrition/drink-mixes-and-powder/", "/bike/bike-accessories/"], keep: /trainer|kickr|zwift|mat|fan|sweat|heart|hrm|sensor|cadence|drink|mix|electrolyte|click|cog/i, url: "/bike/trainers/" },
    unsure: { src: ["/clothing/clothing-accessories/", "/bike/bike-accessories/", "/skin-care-clothing-care/"], keep: /sock|glove|cap\b|hat\b|toque|buff|neck|warmer|bottle|light|chamois|cream|sunglass/i, url: "/clothing/clothing-accessories/" },
    any: { src: ["/bike/bike-accessories/", "/clothing/clothing-accessories/", "/ski/waxes/"], keep: /light|computer|bottle|cage|pump|multi ?tool|lube|glove|sock|cap\b|hat\b|toque|warmer|buff|neck|wax|sunglass|bell/i, url: "/bike/bike-accessories/" }
  };
  var JUNK = /battery|bolt|wrench|patch|tube\b|cable|housing|bearing|spoke|valve|hanger|cleat|adapter|replacement|spare|screw|washer|pad\b|chain ring|chainring|cassette|brake|derailleur|freehub|rotor|tire|tyre|bottom bracket|\bbbt?-|external bb|grips?\b|degreaser|\bgal\b|gear cover|headset|crank|stem\b|seatpost|lever/i;
  var TYPES = /sock|glove|mitt|cap\b|hat\b|toque|buff|neck|warmer|bottle|cage|light|chamois|cream|sunglass|lube|wax|pump|tool|computer|gel|bar\b|chew|mix|bag|bell/i;
  var PRICE = { "25": "&max=25", "50": "&max=50", "100": "&min=50&max=150", "150": "&min=150" };
  var listCache = {};
  function shopList(who, bud) {
    var s = SHOP[who || "any"], skip = {};
    GIFTS.forEach(function (g) { if (g.slug) skip[g.slug] = 1; });
    return Promise.all(s.src.map(function (u) {
      var key = u + (PRICE[bud] || "");
      if (!listCache[key]) listCache[key] = getJSON(u + "?sort=popular&limit=100" + (PRICE[bud] || "")).then(function (d) {
        var p = d.collection && d.collection.products; return p ? (Array.isArray(p) ? p : Object.keys(p).map(function (k) { return p[k]; })) : [];
      }).catch(function () { return []; });
      return listCache[key];
    })).then(function (lists) {
      var out = [], seen = {}, kinds = {}, i = 0, more = true;
      while (out.length < 12 && more) {       /* take turns from each list so one category doesn't fill the row */
        more = false;
        lists.forEach(function (l) {
          var p = l[i]; if (!p) return; more = true;
          var slug = String(p.url || "").replace(/^.*\//, "").replace(/\.html$/, "");
          if (out.length >= 12 || seen[p.id] || skip[slug] || !p.available || !p.image) return;
          if (s.keep && !s.keep.test(p.title || "")) return;
          if (!(p.price && p.price.price >= (bud === "25" ? 10 : 18)) || JUNK.test(p.title || "")) return;   /* not gift material */
          var ty = ((p.title || "").match(TYPES) || ["other"])[0].toLowerCase();   /* max 3 of a kind (socks, gloves...) */
          if ((kinds[ty] = (kinds[ty] || 0) + 1) > 3) return;
          seen[p.id] = 1; out.push(p);
        });
        i++;
      }
      return out;
    });
  }
  function nice(t) { return String(t || "").replace(/^([A-Z0-9'&\- ]{2,}),\s*/, function (m, b) { return b.charAt(0) + b.slice(1).toLowerCase() + " "; }); }
  function chipsHTML(list, key, sel, asLink) {
    return list.map(function (c) {
      return asLink ? '<a class="crx-gg-chip" href="' + PAGE + "?who=" + c[0] + '#find">' + c[1] + "</a>"
        : '<button type="button" class="crx-gg-chip" data-' + key + '="' + c[0] + '" aria-pressed="' + (sel === c[0]) + '">' + c[1] + "</button>";
    }).join("");
  }
  function polaroid(i, p, opts) {
    opts = opts || {};
    var g = GIFTS[i], n = i + 1, num = (n < 10 ? "0" : "") + n;
    var cap = opts.cap || ("N° " + num + '<span class="crx-gg-pol__dt"> · ' + DATES[i].slice(4) + "</span>");
    var ph = g.card ? '<div class="crx-gg-pol__ph"><span class="crx-gg-pol__card m">Gift card</span></div>'
      : '<div class="crx-gg-pol__ph' + (g.photo ? " crx-gg-pol__ph--photo" : "") + '">' + (p && p.img ? '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' : "") + "</div>";
    return '<a class="crx-gg-pol" href="' + (opts.href || (p && p.url) || "#") + '" style="transform:rotate(' + (opts.rot || 0) + 'deg)">' +
      (n === day && !opts.noToday ? '<span class="crx-gg-pol__today m">Today</span>' : "") + ph + '<div class="crx-gg-pol__cap m">' + cap + "</div></a>";
  }
  function lockedPol(i, rot) {
    var n = i + 1, num = (n < 10 ? "0" : "") + n;
    return '<div class="crx-gg-pol crx-gg-pol--locked" style="transform:rotate(' + rot + 'deg)"><div class="crx-gg-pol__ph"><span class="d">' + num + '</span></div><div class="crx-gg-pol__cap m">N° ' + num + '<span class="crx-gg-pol__dt"> · soon</span></div></div>';
  }
  var ROT = [-2, 1.5, -1, 2, -1.5, 1];
  function treeHTML(link) {
    var rows = [[0], [1, 2], [3, 4, 5], [6, 7, 8, 9], [10, 11]];
    var star = '<svg class="crx-gg-tree__star" viewBox="0 0 24 24" aria-hidden="true"><path fill="#C9D1D7" stroke="#A41314" stroke-width="1.2" d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.7l7.1-.6z"/></svg>';
    return '<div class="crx-gg-tree">' + star + rows.map(function (r) {
      return '<div class="crx-gg-tree__row">' + r.map(function (i) {
        var rot = ROT[(i + 1) % 6];
        return i < day ? '<div data-crx-gg-tree="' + i + '">' + polaroid(i, null, { rot: rot, href: link ? PAGE + "#gift-" + (i + 1) : "#gift-" + (i + 1) }) + "</div>" : lockedPol(i, rot * 0.6);
      }).join("") + "</div>";
    }).join("") + "</div>";
  }
  function fillTree(root) {
    GIFTS.slice(0, day).forEach(function (g, i) {
      product(g).then(function (p) {
        var w = root.querySelector('[data-crx-gg-tree="' + i + '"] .crx-gg-pol__ph');
        if (w && p.img && !w.querySelector("img")) w.innerHTML = '<img src="' + p.img + '" alt="' + esc(p.name) + '">';
      });
    });
  }
  function heroHTML(onHome) {
    return '<section class="crx-gg crx-gg-hero"><div class="crx-gg-hero__copy">' +
      '<h1 class="d">12 Gifts of Christmas</h1>' +
      "<p>One gift a day, each with who it's for and why it's worth it. Small things they'll actually use, a few big ones, and gift cards for everyone else.</p>" +
      '<div class="crx-gg-hero__btns"><a class="btn btn--red m" href="' + (onHome ? PAGE : "") + '#today">See today\'s gift →</a><a class="btn btn--line m" href="' + (onHome ? PAGE : "") + '#all-gifts">All the gifts</a></div>' +
      '<span class="crx-gg-hero__note m">Order online · pick up in store</span></div>' + treeHTML(onHome) + "</section>";
  }
  function priceHTML(p) {
    if (!p.price) return "";
    return money(p.price) + (p.old && p.old > p.price ? "<s>" + money(p.old) + "</s>" : "");
  }

  function bar() {
    var b = document.querySelector(".main-header__top-section");
    var msg = b && b.querySelector(".main-header__nav-grid > div");
    if (!msg || msg.getAttribute("data-crx-gg")) return;
    msg.setAttribute("data-crx-gg", "1");
    b.style.background = "#1E3550"; b.style.color = "#fff";   /* cold blue bar during the guide */
    Array.prototype.forEach.call(b.querySelectorAll("a"), function (x) { x.style.color = "#fff"; });
    var num = (day < 10 ? "0" : "") + day;
    msg.innerHTML = '<a href="' + PAGE + '" style="color:inherit;text-decoration:none">12 GIFTS OF CHRISTMAS · GIFT N° ' + num + " IS OPEN →</a>";
  }

  bar();

  /* ── HOMEPAGE: swap the winter hero for the gift guide hero ── */
  if (isHome) {
    var anchor = document.querySelector(".crx-bf-hero--winter");
    if (!anchor || document.querySelector(".crx-gg-hero")) return;
    anchor.insertAdjacentHTML("beforebegin", heroHTML(true));
    anchor.style.display = "none";
    var gh = document.querySelector(".crx-gg-hero");
    fillTree(gh);
    document.body.className += " crx-gg-on";
    gh.insertAdjacentHTML("afterend", '<div class="crx-gg crx-gg-strip"><div class="crx-gg-strip__t"><b>Find their gift</b><span class="m">Who are you shopping for?</span></div><div class="crx-gg-strip__chips">' + chipsHTML(WHO, "", "", true) + "</div></div>");
    /* door crashers straight after the gift strip, before the storage + nordic tiles */
    var dc = document.querySelector(".crx-bf-homedc"), strip = document.querySelector(".crx-gg-strip");
    if (dc && strip) strip.parentNode.insertBefore(dc, strip.nextSibling);
    return;
  }

  /* ── GIFT GUIDE PAGE ── */
  /* full width: hide Lightspeed's page title + breadcrumbs, widen the narrow text column */
  var intro = document.querySelector(".text-page__intro"); if (intro) intro.style.display = "none";
  var col = mount.closest(".text-page__content");
  if (col) { col.style.maxWidth = "1376px"; col.style.paddingTop = "0"; }
  var t = day - 1, tg = GIFTS[t], tnum = (day < 10 ? "0" : "") + day;
  var qWho = (location.search.match(/[?&]who=(\w+)/) || [])[1] || "";
  var nextG = null; /* no "come back tomorrow" card */
  var html = heroHTML(false) +
    '<div class="crx-gg">' +
    '<section class="crx-gg-sec" id="today"><div class="crx-gg-head"><div><h2 class="d">Today\'s gift</h2></div></div>' +
    '<div class="crx-gg-today"><div data-crx-gg-today-pol></div><div class="crx-gg-today__txt">' +
    '<span class="crx-gg-today__who m">' + esc(tg.who) + '</span><div class="crx-gg-today__name d" data-crx-gg-today-name></div>' +
    '<span class="m" style="font-size:12px;color:var(--steel)">Why it\'s a good gift</span><div class="crx-gg-today__why">' + esc(tg.why) + "</div>" +
    '<div class="crx-gg-price" data-crx-gg-today-price></div><a class="btn btn--red m" data-crx-gg-today-go href="#">' + (tg.card ? "Buy a gift card" : "Shop it") + "</a></div></div></section>" +
    '<section class="crx-gg-find" id="find"><span class="m" style="font-size:12px;color:var(--red)">Gift finder</span><h2 class="d">Find their gift</h2>' +
    '<p class="crx-gg-find__lead">Pick who it\'s for and your budget. We\'ll pull ideas from across the shop.</p>' +
    '<div class="crx-gg-find__row"><span class="crx-gg-find__lab m">Who</span>' + chipsHTML(WHO, "who", qWho) + '</div>' +
    '<div class="crx-gg-find__row"><span class="crx-gg-find__lab m">Budget</span>' + chipsHTML(BUD, "bud", "") + '</div>' +
    '<div class="crx-gg-find__res" data-crx-gg-res></div><div class="crx-gg-find__none" data-crx-gg-none hidden></div><div data-crx-gg-shop></div></section>' +
    '<section class="crx-gg-sec" id="all-gifts"><div class="crx-gg-head"><div><span class="m">All 12 gifts</span><h2 class="d">One opens every morning</h2></div><a class="m" href="/giftcard/">Gift cards →</a></div>' +
    '<div class="crx-gg-grid">' + GIFTS.slice(0, day).map(function (g, i) {
      return '<div class="crx-gg-item" id="gift-' + (i + 1) + '" data-crx-gg-item="' + i + '"><div data-crx-gg-pol></div><span class="crx-gg-item__who m">' + esc(g.who) + '</span><a class="crx-gg-item__name" data-crx-gg-name href="#"></a><div class="crx-gg-item__why">' + esc(g.why) + '</div><div class="crx-gg-price" data-crx-gg-price></div></div>';
    }).join("") +
    (nextG ? '<div class="crx-gg-next"><span class="crx-gg-next__tag m">N° ' + (day + 1 < 10 ? "0" : "") + (day + 1) + " · " + DATES[day] + '</span><div><div class="d">Come back<br>tomorrow<span style="color:var(--red)">.</span></div><div class="crx-gg-next__hint m">Hint · ' + esc(nextG.who) + "</div><p>" + (12 - day) + " more gift" + (12 - day === 1 ? "" : "s") + " to go. A new one opens every morning until Dec 24.</p></div></div>" : "") +
    "</div></section>" +
    '<div class="crx-gg-duo"><a class="crx-gg-duo__dark" href="/giftcard/"><span class="m" style="opacity:.8">Not sure what to get?</span><div class="d">Gift cards</div><span class="crx-gg-duo__go m">Any amount →</span></a>' +
    '</div>' +
    '<div class="crx-gg-info"><div><span class="m">Last minute?</span><b>Order online, pick up in store</b></div>' +
    '<div><span class="m">Returns</span><b>Gifts follow our regular return policy</b><p>Sale items are final sale.</p></div></div>' +
    "</div>";
  mount.innerHTML = html;
  fillTree(mount);

  product(tg).then(function (p) {
    var pol = mount.querySelector("[data-crx-gg-today-pol]");
    pol.innerHTML = polaroid(t, p, { cap: "N° " + tnum + " / 12 · " + esc(p.name), noToday: true });
    mount.querySelector("[data-crx-gg-today-name]").textContent = p.name;
    mount.querySelector("[data-crx-gg-today-price]").innerHTML = priceHTML(p);
    mount.querySelector("[data-crx-gg-today-go]").href = p.url;
  });
  /* gift finder */
  var fWho = qWho || "cyclist", fBud = "";
  function renderFind() {
    var res = mount.querySelector("[data-crx-gg-res]"), none = mount.querySelector("[data-crx-gg-none]");
    Array.prototype.forEach.call(mount.querySelectorAll("[data-who]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-who") === fWho); });
    Array.prototype.forEach.call(mount.querySelectorAll("[data-bud]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-bud") === fBud); });
    var shop = mount.querySelector("[data-crx-gg-shop]");
    if (!fWho && !fBud) { res.innerHTML = ""; none.hidden = true; shop.innerHTML = ""; return; }
    var ask = fWho + "|" + fBud; shop.setAttribute("data-ask", ask);
    shop.innerHTML = '<div class="crx-gg-find__sub m"><span>Ideas from the shop</span></div><div class="crx-gg-shop"></div>';
    shopList(fWho, fBud).then(function (ps) {
      if (shop.getAttribute("data-ask") !== ask) return;
      if (!ps.length) { shop.innerHTML = ""; return; }
      var u = SHOP[fWho || "any"].url + (PRICE[fBud] ? "?sort=popular" + PRICE[fBud] : "");
      shop.querySelector(".crx-gg-find__sub").insertAdjacentHTML("beforeend", '<a href="' + u + '">See more →</a>');
      shop.querySelector(".crx-gg-shop").innerHTML = ps.map(function (p) {
        var pr = p.price || {}, sale = pr.price_old > pr.price;
        return '<a href="/' + String(p.url).replace(/^\/+/, "") + '"><img loading="lazy" alt="" src="' + CDN + p.image + '/300x300x2/x.jpg"><span>' + esc(nice(p.title)) + '</span><b' + (sale ? ' class="crx-gg-shop__sale"' : "") + ">" + money(pr.price) + (sale ? "<s>" + money(pr.price_old) + "</s>" : "") + "</b></a>";
      }).join("");
    });
    var hits = [];
    if (0) GIFTS.forEach(function (g, i) {
      if (fWho && (" " + g.w + " ").indexOf(" " + fWho + " ") < 0) return;
      if (fBud && (" " + g.b + " ").indexOf(" " + fBud + " ") < 0) return;
      hits.push(i);
    });
    none.hidden = true;
    if (!hits.length) none.textContent = "Nothing on the list for that one. A gift card always fits.";
    res.innerHTML = hits.map(function (i) {
      var g = GIFTS[i], n = i + 1, num = (n < 10 ? "0" : "") + n;
      if (i >= day) return '<div class="crx-gg-res crx-gg-res--lock"><span class="crx-gg-res__lock">' + num + '</span><span class="crx-gg-res__n"><small>Opens ' + DATES[i] + "</small>" + esc(g.who) + "</span></div>";
      return '<a class="crx-gg-res" href="#gift-' + n + '" data-crx-gg-r="' + i + '"><img alt="" src=""><span class="crx-gg-res__n"><small>N° ' + num + " · " + esc(g.who.replace(/^For /, "")) + '</small><span data-n></span></span></a>';
    }).join("");
    hits.forEach(function (i) {
      if (i >= day) return;
      product(GIFTS[i]).then(function (p) {
        var a = res.querySelector('[data-crx-gg-r="' + i + '"]'); if (!a) return;
        var im = a.querySelector("img");
        if (p.img) im.src = p.img; else im.remove();
        a.querySelector("[data-n]").textContent = p.name;
      });
    });
  }
  mount.addEventListener("click", function (e) {
    var b = e.target.closest("[data-who],[data-bud]"); if (!b) return;
    if (b.hasAttribute("data-who")) fWho = fWho === b.getAttribute("data-who") ? "" : b.getAttribute("data-who");
    else fBud = fBud === b.getAttribute("data-bud") ? "" : b.getAttribute("data-bud");
    renderFind();
  });
  renderFind();
  if (qWho) setTimeout(function () { var fd = document.getElementById("find"); if (fd) fd.scrollIntoView(); }, 300);

  GIFTS.slice(0, day).forEach(function (g, i) {
    product(g).then(function (p) {
      var it = mount.querySelector('[data-crx-gg-item="' + i + '"]');
      if (!it) return;
      it.querySelector("[data-crx-gg-pol]").innerHTML = polaroid(i, p);
      var nm = it.querySelector("[data-crx-gg-name]"); nm.textContent = p.name; nm.href = p.url;
      it.querySelector("[data-crx-gg-price]").innerHTML = priceHTML(p);
    });
  });
}

/* ───────────────────────────────────────────────────
   11. BIKE QUOTE FORM  (product pages, no checkout)
   Shows on the product page whose link matches `slug`.
   No HTML to paste. The Lightspeed item needs: no variants,
   stock 0, backorders OFF (so there is no Add to cart).

   TO ADD A BIKE: copy a block in CRX_QUOTE_BIKES and change
   slug, name, builds, prices and options.
   price: one number, or one per wheel id if the wheels change the price.
   onlyFor: build ids that get this option (greyed out for the others,
   with offNote saying why).
   buildPhotos: photo file start per build id, for builds that look
   different (framesets). The colour is added to the end.
   live: false = hidden from customers. Preview it on any
   product page by adding ?crxquote=elara to the link.
   ─────────────────────────────────────────────────── */
var CRX_QUOTE_ENDPOINT = "https://script.google.com/macros/s/AKfycbxYitQDkkyMqoFSKfMMdnRd4gHhCgDnM8XnOKbqzaDhqjZIodHEj5W1c_IFpYkHmSiU/exec"; /* Google Apps Script web app link, ends in /exec */

var CRX_QUOTE_BIKES = {
  elara: {
    live: true,
    slug: "factor-elara", /* product link without .html */
    name: "Factor Elara",
    /* Folder with one photo per combination, named build-wheels-colour.jpg,
       e.g. force-46-virescent-blue.jpg. Use "" to keep the normal product photos. */
    photos: "https://reginatrevs.github.io/cyclery-js/elara/",
    photoName: ["build", "wheels", "Colour"],
    /* price[wheels] in CAD, matched to Factor Canada on Dec 17, 2026 */
    builds: [
      { id: "force",  label: "SRAM Force XPLR",       price: { "46": 12199, "64": 12900 } },
      { id: "record", label: "Campagnolo Record 13x", price: { "46": 12900, "64": 13599 } },
      { id: "red",    label: "SRAM Red XPLR",         price: { "46": 14499, "64": 15199 } }
    ],
    buildNote: "All builds include a power meter.",
    wheels: [
      { id: "46", label: "Black Inc 46" },
      { id: "64", label: "Black Inc 64" }
    ],
    /* preselect: first choice starts picked. notSure: adds a "Not sure" button. notFor: build ids that can't have that choice. */
    options: [
      { label: "Colour", choices: ["Virescent Blue", "Matte Carbon"], preselect: true },
      { label: "Frame size", choices: ["49", "52", "54", "56", "58", "61"], notSure: true },
      { label: "Crank length", choices: ["165 mm", "170 mm", { label: "172.5 mm", notFor: ["record"] }], notSure: true },
      { label: "Bar width", choices: ["36 cm", "38 cm", "40 cm"], notSure: true, note: "AB07 bar and stem, all in one piece." },
      { label: "Stem length", choices: ["80 mm", "90 mm", "100 mm", "110 mm", "120 mm", "130 mm"], notSure: true }, /* AB07 is 80 to 130 per Factor launch book. Ask Vince if 140 exists. */
      { label: "Seatpost setback", choices: ["0 mm", "20 mm"], notSure: true }
    ],
    upgrades: [], /* e.g. { label: "AB03 bar and stem with extensions", price: 230 } */
    /* The page below the form. storyLive: false = only shows with ?crxstory=1 in the link.
       Images are in the photos folder + "story/". Geometry from the Factor ELARA product manual. */
    storyLive: true,
    story: {
      hero: {
        img: "hero.jpg", title: "Road speed, gravel ready.",
        text: ["The ELARA brings road race speed to gravel, with an aero frame and fork, stable handling at speed and room for tires up to 57 mm.",
               "At The Cyclery, we bring it all together with a build tailored to you, your riding and your goals."],
        stats: [["57 mm", "tire clearance with 1x"], ["5 to 8%", "less drag than the OSTRO Gravel"],
                ["<1,100 g", "frame weight (size M, unpainted)"], ["1x13", "SRAM XPLR or Campagnolo Record 13x"]]
      },
      colours: { title: "2 colours", text: "Pick your colour and wheels in the form.",
        items: [["Virescent Blue", "colour-virescent-blue.png"], ["Matte Carbon", "colour-matte-carbon.png"]] },
      /* Wheel cards: rows are label + value */
      wheels: { title: "Choose your wheels",
        /* Only facts from Factor's ELARA launch book. 46 details to confirm with Vince. */
        items: [{ name: "Black Inc 46", img: "wheel-46.webp", depth: "46 mm", text: "The shallower of the two wheel options.",
                  rows: [["Price", "Included in the price shown"]] },
                { name: "Black Inc 64", img: "wheel-64.webp", depth: "64 mm", text: "Deep aero rims made for the fastest gravel courses.",
                  rows: [["Tires", "Built around 50 mm, fits up to 57 mm"], ["Inner width", "30 mm"], ["Price", "About C$700 more on any build"]] }] },
      tires: { title: "Room for big tires", text: "Frame clearance", items: [["57 mm", "with 1x"], ["47 mm", "with 2x"]] },
      shop: { title: "Building your Factor at The Cyclery",
        text: "Every Factor we sell is built and set up here at our Ottawa shop. Whether you know exactly what you're after or need a hand deciding, we'll work through the options with you.",
        items: [["Fit and component choices", "Not sure about your frame size, stem length or bar width? We can help narrow down the options."],
                ["Built in our workshop", "Our mechanics assemble, adjust and check your bike before it's ready for pickup."],
                ["After you take it home", "We're here if you need adjustments, servicing or help with a warranty claim."]] },
      /* The first 4 rows are the big numbers above the chart */
      geometry: {
        sizes: ["49", "52", "54", "56", "58", "61"], start: "54",
        rows: [
          ["Stack", 515, 535, 555, 580, 605, 625],
          ["Reach", 382, 390, 399, 407, 417, 427],
          ["Wheelbase", 1001, 1015, 1017, 1035, 1055, 1072],
          ["Chainstay", 420, 420, 420, 423, 425, 425],
          ["Head tube angle", "71.3\u00b0", "71.3\u00b0", "72.2\u00b0", "72.3\u00b0", "72.3\u00b0", "72.5\u00b0"],
          ["Seat tube angle", "75\u00b0", "74.5\u00b0", "74.5\u00b0", "74.5\u00b0", "74\u00b0", "74\u00b0"],
          ["BB drop", 82, 82, 80, 80, 80, 80],
          ["Trail", 61.7, 61, 60.4, 59.8, 59.8, 59.8],
          ["Fork offset", 56, 56, 51, 51, 51, 51],
          ["Seat tube length", 450, 468, 483, 500, 523, 545],
          ["Stock bar x stem", "380x80", "380x90", "400x100", "400x100", "400x110", "400x110"],
          ["Stock crank length", 165, 170, 170, 170, 172.5, 172.5]
        ]
      },
      features: { img: "ride.jpg", title: "Made for fast gravel",
        items: [["Aero frame and fork", "Drawn from the ONE and OSTRO VAM, with 5 to 8% less drag than the OSTRO Gravel."],
                ["AB07 cockpit", "The Black Inc gravel bar and stem in one piece, with the computer mount built in. Sized to you from 36 to 40 cm."],
                ["Storage in the frame", "A downtube storage bag keeps your tube and tools off your back and out of the wind."]] },
      specs: [
        ["Frame", "Carbon: Toray and Nippon Graphite"], ["Frame weight", "Under 1,100 g (size M, unpainted)"],
        ["Bar and stem", "Black Inc AB07, 36 to 40 cm, 80 to 130 mm stem"], ["Seatpost", "0 or 20 mm setback"],
        ["Bottom bracket", "CeramicSpeed T47A"], ["Tire clearance", "57 mm"],
        ["Wheels", "Black Inc 46 or 64, 700c"], ["Drivetrain", "1x or 2x, mechanical or electronic (47 mm tire clearance with 2x)"],
        ["Brakes", "Flat mount disc"], ["Axles", "12 x 100 mm front, 12 x 142 mm rear"],
        ["Derailleur hanger", "UDH"], ["Mounts", "2 bottle cages, top tube bag mounts"],
        ["Included", "Computer mount, downtube storage bag"], ["Warranty", "Factor limited lifetime"]
      ],
      cta: { title: "Have a build in mind?",
        text: "Give us a call, send us an email or stop by the shop. We're always happy to talk bikes.",
        email: "admin@thecyclery.ca", note: "Pick up in store. Shipping or other questions? Add them to the notes in your request." }
    }
  },
  "ostro-vam": {
    live: true,
    slug: "factor-ostro-vam",
    name: "Factor Ostro VAM",
    /* One photo per colour, e.g. ostro-vam/icon-blue.jpg */
    photos: "https://reginatrevs.github.io/cyclery-js/ostro-vam/",
    photoName: ["Colour"],
    photoNote: "Photo shows the colour. Parts vary by build.",
    /* Factor's frameset photos: parts that don't come with it are greyed out */
    buildPhotos: { frame: "story/frameset-", wheels: "story/frameset-wheels-" },
    buildPhotoNote: { frame: "Greyed out parts are not included.",
      wheels: "Greyed out parts are not included. Wheel decals in the photo may not match your pick." },
    /* CAD, matched to Factor Canada on Dec 23, 2026. Same price for every colour. */
    builds: [
      { id: "frame",  label: "Frameset",                   price: 7299 },
      { id: "wheels", label: "Frameset + Black Inc wheels", price: 10799 },
      { id: "ultegra", label: "Shimano Ultegra",            price: 12599 },
      { id: "force",  label: "SRAM Force, power meter",     price: 12899 },
      { id: "dura",   label: "Shimano Dura-Ace",            price: 14899 },
      { id: "red",    label: "SRAM Red, power meter",       price: 15299 }
    ],
    buildNote: "Framesets include the Black Inc aero bar and stem, seatpost and CeramicSpeed bottom bracket. Complete bikes come with Black Inc 48/58 wheels.",
    options: [
      /* Colours as Factor lists them on its OSTRO VAM page, Dec 31, 2026 */
      { label: "Colour", choices: ["Icon Blue", "White Chrome", "Gloss Chrome", "Black", "Arctic Chrome", "Terracotta"], preselect: true },
      { label: "Wheel decals", choices: ["Black", "Silver"], preselect: true, onlyFor: ["wheels", "ultegra", "force", "dura", "red"], note: "Black Inc 48/58 wheels.", offNote: "Wheels aren't part of the frameset." },
      { label: "Frame size", choices: ["45", "49", "52", "54", "56", "58", "61"], notSure: true },
      { label: "Crank length", choices: ["165 mm", "170 mm", "172.5 mm"], notSure: true, onlyFor: ["ultegra", "force", "dura", "red"], offNote: "Cranks come with complete bikes." },
      { label: "Bottom bracket", choices: ["Shimano", "SRAM"], notSure: true, onlyFor: ["frame", "wheels"], note: "Match it to the groupset you'll use.", offNote: "Complete bikes come with the right one." },
      /* Bar, stem and setback sizes not confirmed by Factor yet, confirm with Vince */
      { label: "Bar width", choices: ["36 cm", "38 cm", "40 cm", "42 cm"], notSure: true, note: "Black Inc aero bar and stem, all in one piece." },
      { label: "Stem length", choices: ["80 mm", "90 mm", "100 mm", "110 mm", "120 mm", "130 mm", "140 mm"], notSure: true },
      { label: "Seatpost setback", choices: ["0 mm", "20 mm"], notSure: true }
    ],
    upgrades: [],
    /* Page below the form. Only facts from Factor's site and the 2024 launch book.
       No riding photos yet: hero and features use a plain dark background. */
    storyLive: true,
    story: {
      hero: {
        img: "hero.jpg", dark: true, title: "A race bike for more than race day.",
        text: ["The OSTRO VAM is Factor's aero race bike. Fast on the flats, light on the climbs and with clearance for 32 mm tires, it's equally at home on race day or a long weekend ride."],
        stats: [["7 W", "less power needed than the first OSTRO VAM, at 48 km/h"], ["268 g", "lighter than the first OSTRO VAM, frameset and wheels"],
                ["<6.8 kg", "complete bike weight you can build to"], ["32 mm", "tire clearance, measured"]]
      },
      colours: { title: "6 colours", text: "Pick your colour in the form.",
        items: [["Icon Blue", "colour-icon-blue.png"], ["White Chrome", "colour-white-chrome.png"], ["Gloss Chrome", "colour-gloss-chrome.png"],
                ["Black", "colour-black.png"], ["Arctic Chrome", "colour-arctic-chrome.png"], ["Terracotta", "colour-terracotta.png"]] },
      shop: { title: "Building your Factor at The Cyclery",
        text: "Every Factor we sell is built and set up here at our Ottawa shop. Whether you know exactly what you're after or need a hand deciding, we'll work through the options with you.",
        items: [["Fit and component choices", "Not sure about your frame size, stem length or bar width? We can help narrow down the options."],
                ["Built in our workshop", "Our mechanics assemble, adjust and check your bike before it's ready for pickup."],
                ["After you take it home", "We're here if you need adjustments, servicing or help with a warranty claim."]] },
      /* The first 4 rows are the big numbers above the chart (all in mm). Factor bike builder page. */
      geometry: {
        sizes: ["45", "49", "52", "54", "56", "58", "61"], start: "54",
        rows: [
          ["Stack", 502, 503, 523, 542, 565, 587, 611],
          ["Reach", 360, 370, 376, 384, 392, 401, 409],
          ["Trail", 58, 58, 58, 58, 58.6, 58.6, 58.6],
          ["BB drop", 72, 72, 72, 70, 70, 70, 70],
          ["Head tube angle", "71.1\u00b0", "71.1\u00b0", "72.5\u00b0", "72.5\u00b0", "73.3\u00b0", "73.3\u00b0", "73.3\u00b0"],
          ["Seat tube angle", "75.5\u00b0", "74.5\u00b0", "74\u00b0", "74\u00b0", "73.5\u00b0", "73.5\u00b0", "73.5\u00b0"],
          ["Fork offset", 57, 53, 48, 48, 43, 43, 43]
        ]
      },
      /* Lead line, middle part in bold. 2:21 is Factor's estimate (OSTRO VAM launch book p27). */
      features: { img: "ride.jpg", title: "What makes it fast",
        lead: ["By Factor's estimate, Ottawa's own Michael Woods would have been ", "2:21 faster",
               " on this bike when he won his 2023 Tour de France stage. Here's where that time comes from."],
        items: [["Slim aero seatpost", "Only 15 mm wide, with the clamp tucked behind the seat tube."],
                ["Integrated aero cockpit", "The Black Inc bar and stem in one piece, with drops flared 30 mm."],
                ["Black Inc 48/58 wheels", "48 mm deep up front, 58 mm at the back. Tuned for crosswinds and made for 28 mm tires. 1,270 g a pair."]] },
      specs: [
        ["Frame weight", "900 g"], ["Bar and stem", "Black Inc integrated aero bar and stem, drops flared 30 mm"],
        ["Seatpost", "Factor aero seatpost, 15 mm wide"], ["Bottom bracket", "CeramicSpeed T47A"],
        ["Tire clearance", "32 mm (measured)"], ["Wheels", "Black Inc 48/58, 700c (complete bikes and frameset + wheels)"],
        ["Axles", "12 x 100 mm front, 12 x 142 mm rear"], ["Max rotor", "160 mm front and rear"],
        ["Included", "Black Inc aero bottle cages (down tube and seat tube)"], ["Warranty", "Factor limited lifetime"]
      ],
      cta: { title: "Have a build in mind?",
        text: "Give us a call, send us an email or stop by the shop. We're always happy to talk bikes.",
        email: "admin@thecyclery.ca", note: "Pick up in store. Shipping or other questions? Add them to the notes in your request." }
    },
    details: {
      specs: [
        ["Frame", "Carbon: TeXtreme, Toray and Nippon Graphite pitch-based fibre"],
        ["Frame weight", "900 g"], /* Factor spec. Launch book: 820 g, size 54 painted */
        ["Bar and stem", "Black Inc integrated aero bar and stem, drops flared 30 mm"],
        ["Seatpost", "Factor aero seatpost, 15 mm wide"],
        ["Bottom bracket", "CeramicSpeed T47A"],
        ["Tire clearance", "32 mm (measured)"],
        ["Wheels", "Black Inc 48/58, 700c (complete bikes and frameset + wheels)"],
        ["Included", "Black Inc aero bottle cages (down tube and seat tube)"],
        ["Warranty", "Factor limited lifetime"]
      ],
      groupsets: {
        ultegra: [["Groupset", "Shimano Ultegra Di2 R8100"], ["Gears", "2x12"], ["Chainrings", "52/36T"], ["Cassette", "11-34T"], ["Rotors", "160/140 mm"]],
        force:   [["Groupset", "SRAM Force AXS E1, power meter"], ["Gears", "2x12"], ["Chainrings", "48/35T"], ["Cassette", "10-33T"], ["Rotors", "160 mm"]],
        dura:    [["Groupset", "Shimano Dura-Ace Di2 R9200"], ["Gears", "2x12"], ["Chainrings", "52/36T"], ["Cassette", "11-34T"], ["Rotors", "160/140 mm"]],
        red:     [["Groupset", "SRAM Red AXS, power meter"], ["Gears", "2x12"], ["Chainrings", "48/35T"], ["Cassette", "10-33T"], ["Rotors", "160 mm"]]
      },
      geometry: {
        sizes: ["45", "49", "52", "54", "56", "58", "61"],
        rows: [
          ["Stack", 502, 503, 523, 542, 565, 587, 611],
          ["Reach", 360, 370, 376, 384, 392, 401, 409],
          ["Head tube angle", "71.1\u00b0", "71.1\u00b0", "72.5\u00b0", "72.5\u00b0", "73.3\u00b0", "73.3\u00b0", "73.3\u00b0"],
          ["Seat tube angle", "75.5\u00b0", "74.5\u00b0", "74\u00b0", "74\u00b0", "73.5\u00b0", "73.5\u00b0", "73.5\u00b0"],
          ["BB drop", 72, 72, 72, 70, 70, 70, 70],
          ["Trail", 58, 58, 58, 58, 58.6, 58.6, 58.6],
          ["Fork offset", 57, 53, 48, 48, 43, 43, 43],
        ]
      }
    }
  }
};

function crxInitQuoteForm() {
  var SHOP_EMAIL = "sales@thecyclery.ca", SHOP_PHONE = "(613) 730-2856";
  var slug = location.pathname.split("/").pop().replace(/\.html$/, "");
  var preview = (location.search.match(/[?&]crxquote=([a-z0-9-]+)/) || [])[1];
  var key = Object.keys(CRX_QUOTE_BIKES).filter(function (k) {
    var b = CRX_QUOTE_BIKES[k];
    return preview ? k === preview : b.live && b.slug === slug;
  })[0];
  var priceWrap = document.querySelector(".product__price-wrapper");
  if (!key || !priceWrap) return;

  var bike = CRX_QUOTE_BIKES[key];
  var wheels = bike.wheels || [];
  var column = priceWrap.parentNode.parentNode;
  var cartForm = document.getElementById("product_configure_form");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function money(n) { return "C$" + String(n).replace(/\B(?=(\d{3})+$)/g, ","); }
  function radio(name, value, label, extra, checked) {
    return '<label class="crx-fq__opt"><input type="radio" name="' + name + '" value="' + esc(value) + '"' + (checked ? " checked" : "") + '>' +
      '<span class="crx-fq__box"><span>' + esc(label) + '</span>' + (extra || "") + '</span></label>';
  }
  function group(name, title, note, inner, cls) {
    return '<fieldset class="crx-fq__group" data-group="' + name + '"><legend>' + esc(title) + '</legend>' +
      (note ? '<p class="crx-fq__note">' + esc(note) + '</p>' : "") +
      '<div class="crx-fq__opts ' + (cls || "") + '">' + inner + '</div>' +
      '<p class="crx-fq__off" hidden></p><p class="crx-fq__err" hidden></p></fieldset>';
  }
  function field(name, label, type, auto, required, max) {
    return '<label class="crx-fq__field"><span>' + label + (required ? "" : " (optional)") + '</span>' +
      '<input name="' + name + '" type="' + type + '" autocomplete="' + auto + '" maxlength="' + max + '"' + (required ? " required" : "") + '></label>';
  }

  var html =
    '<div class="crx-fq__pick"><h2 class="crx-fq__title">Choose your build</h2>' +
    '<div class="crx-fq__smallwrap"><img class="crx-fq__photo crx-fq__photo--small" alt="" hidden><p class="crx-fq__smallnote" hidden></p></div>' +
    group("build", "Build", bike.buildNote, bike.builds.map(function (b, i) {
      return radio("build", b.id, b.label, '<b data-build-price="' + b.id + '"></b>', i === 0);
    }).join(""), "crx-fq__opts--rows") +
    (wheels.length ? group("wheels", "Wheels", "Price is for the full bike with these wheels.", wheels.map(function (w, i) {
      return radio("wheels", w.id, w.label, '<b data-wheel-price="' + w.id + '"></b>', i === 0);
    }).join(""), "crx-fq__opts--rows") : "") +
    bike.options.map(function (o, i) {
      return group("o" + i, o.label, o.note, o.choices.map(function (c, n) {
        var label = c.label || c;
        return radio("o" + i, label, label, "", o.preselect && n === 0);
      }).join("") + (o.notSure ? radio("o" + i, "Not sure", "Not sure") : ""));
    }).join("") +
    (bike.upgrades.length ? group("upgrades", "Upgrades", "", bike.upgrades.map(function (u, i) {
      return '<label class="crx-fq__opt"><input type="checkbox" name="u' + i + '"><span class="crx-fq__box"><span>' +
        esc(u.label) + '</span><b>+' + money(u.price) + '</b></span></label>';
    }).join(""), "crx-fq__opts--rows") : "") +
    '<div class="crx-fq__total"><span>Estimated price</span><strong data-total aria-live="polite"></strong>' +
      '<small>CAD, plus tax. Estimate only. Prices and availability may change.</small></div></div>' +
    '<h2 class="crx-fq__title">Where do we send your quote?</h2>' +
    field("name", "Name", "text", "name", true, 100) +
    field("email", "Email", "email", "email", true, 200) +
    field("phone", "Phone", "tel", "tel", false, 40) +
    '<label class="crx-fq__field"><span>Notes (optional)</span><textarea name="notes" rows="4" maxlength="2000"></textarea></label>' +
    '<p class="crx-fq__hp" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></p>' +
    '<button type="submit" class="crx-fq__submit">Request a quote</button>' +
    '<p class="crx-fq__small">No payment required. We\'ll review your request and contact you with next steps.</p>' +
    '<p class="crx-fq__status" role="alert"></p>';

  var form = document.createElement("form");
  form.className = "crx-fq";
  form.noValidate = true;
  form.innerHTML = html;

  var style = document.createElement("style");
  style.textContent =
    '.crx-fq{margin:0 0 32px;color:#111;font-size:16px;line-height:1.45}' +
    '.crx-fq *{box-sizing:border-box}' +
    '.crx-fq [hidden]{display:none!important}' +
    '.crx-fq__title{font-size:22px;font-weight:800;margin:28px 0 16px;line-height:1.2}' +
    '.crx-fq__group{border:0;margin:0 0 22px;padding:0;min-width:0}' +
    '.crx-fq__group legend{font-size:16px;font-weight:700;margin:0 0 8px;padding:0}' +
    '.crx-fq__group--off legend,.crx-fq__group--off .crx-fq__note,.crx-fq__group--off .crx-fq__opts{opacity:.4}' +
    '.crx-fq__group--off .crx-fq__opt{cursor:not-allowed}' +
    '.crx-fq__off{font-size:13px;color:#555;margin:6px 0 0}' +
    '.crx-fq__note{font-size:14px;color:#555;margin:0 0 8px}' +
    '.crx-fq__opts{display:flex;flex-wrap:wrap;gap:8px}' +
    '.crx-fq__opts--rows{flex-direction:column}' +
    '.crx-fq__opt{position:relative;display:block;margin:0;cursor:pointer}' +
    '.crx-fq__opt input{position:absolute!important;inset:0;width:100%!important;height:100%!important;margin:0;opacity:0;cursor:pointer}' +
    '.crx-fq__box{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:48px;min-width:56px;padding:10px 16px;border:1px solid #8a8a8a;background:#fff}' +
    '.crx-fq__opts:not(.crx-fq__opts--rows) .crx-fq__box{justify-content:center}' +
    '.crx-fq__box b{font-weight:700;white-space:nowrap}' +
    '.crx-fq__opt:hover .crx-fq__box{border-color:#111}' +
    '.crx-fq__opt input:checked+.crx-fq__box{border-color:#111;background:#111;color:#fff}' +
    '.crx-fq__opt input:focus-visible+.crx-fq__box{outline:3px solid #A41314;outline-offset:2px}' +
    '.crx-fq__opt input:disabled{cursor:not-allowed}' +
    '.crx-fq__opt input:disabled+.crx-fq__box{border-color:#ccc;background:#f3f3f3;color:#767676;text-decoration:line-through}' +
    '.crx-fq__err{color:#A41314;font-weight:700;font-size:15px;margin:8px 0 0}' +
    '.crx-fq__total{border-top:2px solid #111;border-bottom:1px solid #ccc;padding:16px 0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 16px}' +
    '.crx-fq__total span{font-weight:700}.crx-fq__total strong{font-size:26px;font-weight:800}' +
    '.crx-fq__total small{flex-basis:100%;font-size:14px;color:#555}' +
    '.crx-fq__field{display:block;margin:0 0 16px}' +
    '.crx-fq__field span{display:block;font-weight:700;margin:0 0 6px}' +
    '.crx-fq__field input,.crx-fq__field textarea{display:block;width:100%;min-height:48px;padding:10px 12px;border:1px solid #8a8a8a;border-radius:0;background:#fff;color:#111;font:inherit}' +
    '.crx-fq__field input:focus,.crx-fq__field textarea:focus{outline:3px solid #A41314;outline-offset:1px}' +
    '.crx-fq__hp{position:absolute!important;left:-9999px}' +
    '.crx-fq__submit{display:block;width:100%;min-height:54px;border:0;border-radius:0;background:#A41314;color:#fff;font:inherit;font-size:18px;font-weight:800;cursor:pointer}' +
    '.crx-fq__submit:hover{background:#86090a}.crx-fq__submit:disabled{background:#767676;cursor:wait}' +
    '.crx-fq__small{font-size:14px;color:#555;margin:8px 0 0}' +
    '.crx-fq__status{font-weight:700;color:#A41314;margin:12px 0 0}.crx-fq__status:empty{display:none}' +
    '.crx-fq__done{border:2px solid #111;padding:24px}.crx-fq__done h2{margin-top:0}.crx-fq__done p{margin:0 0 8px}' +
    /* Photo follows the customer: beside the options on desktop, above them on phones */
    /* The theme's overflow:hidden on body stops sticky photos; clip still prevents sideways scroll */
    'html,body{overflow-x:clip!important;overflow-y:visible!important}' +
    '.crx-fq__photo{display:block;width:100%;height:auto;background:#fff}' +
    '.crx-fq__photo[hidden]{display:none}' +
    '.crx-fq__photowrap{position:sticky;top:24px;background:#fff}' +
    '.crx-fq__photonote{font-size:14px;color:#555;margin:8px 0 0}' +
    '@media(max-width:1023px){.crx-fq__photonote{display:none}}' +
    '.crx-fq__smallwrap{position:sticky;top:0;z-index:5;background:#fff;margin:0 0 12px;border-bottom:1px solid #ccc}' +
    '.crx-fq__photo--small{max-height:30vh;object-fit:contain;padding:8px 0}' +
    '.crx-fq__smallnote{font-size:13px;color:#555;margin:0;padding:0 0 8px;text-align:center}' +
    '@media(min-width:1024px){.crx-fq .crx-fq__smallwrap{display:none}}' +
    '@media(max-width:1023px){.crx-fq__photowrap{display:none}}' +
    '.crx-fq-hide{display:none!important}';
  document.head.appendChild(style);

  /* Replace the cart form and the "out of stock" line with the quote form */
  if (cartForm) cartForm.classList.add("crx-fq-hide");
  var stock = column.querySelector(".out-of-stock");
  if (stock) stock.parentNode.removeChild(stock); /* gone, so Google doesn't read "Out of stock" */
  /* Tell Google it can be ordered now and comes later (built to order). Adds no stock. */
  var offer = document.querySelector('[itemprop="offers"]');
  if (offer && !offer.querySelector('[itemprop="availability"]')) {
    var avail = document.createElement("link");
    avail.setAttribute("itemprop", "availability");
    avail.href = "https://schema.org/BackOrder";
    offer.appendChild(avail);
  }
  column.insertBefore(form, cartForm && cartForm.parentNode === column ? cartForm : priceWrap.parentNode.nextSibling);

  /* Photos, sizes and specs under the product (bike.story) */
  var storyEl = crxQuoteStory(bike, form, priceWrap, esc);

  var totalEl = form.querySelector("[data-total]");
  var pagePrice = priceWrap.querySelector(".product__price");
  var statusEl = form.querySelector(".crx-fq__status");
  var button = form.querySelector(".crx-fq__submit");
  var requestId = null;

  /* Photo that matches the picked build, wheels and colour */
  var gallery = document.querySelector(".js-thumbslide");
  var small = form.querySelector(".crx-fq__photo--small"), big = null, wanted = "", photoNote = null, failed = {};
  function showPhoto() {
    if (!bike.photos) return;
    var pickedColour = optionValue("Colour");
    var start = bike.buildPhotos && bike.buildPhotos[picked("build")];
    if (start && failed[start]) start = "";
    var src = start ? bike.photos + start + pickedColour.toLowerCase().replace(/ /g, "-") + ".webp" :
      bike.photos + (bike.photoName || ["Colour"]).map(function (k) {
        return (k === "build" || k === "wheels" ? picked(k) : optionValue(k)).toLowerCase().replace(/ /g, "-");
      }).join("-") + ".jpg";
    if (src === wanted) return;
    wanted = src;
    var img = new Image();
    img.onload = function () {
      if (src !== wanted) return; /* they already picked something else */
      if (!big && gallery) { /* swap out the normal gallery only once a photo has really loaded */
        var wrap = document.createElement("div");
        wrap.className = "crx-fq__photowrap";
        big = document.createElement("img");
        big.className = "crx-fq__photo crx-fq__photo--big";
        wrap.appendChild(big);
        if (bike.photoNote) {
          photoNote = document.createElement("p");
          photoNote.className = "crx-fq__photonote";
          wrap.appendChild(photoNote);
        }
        gallery.parentNode.insertBefore(wrap, gallery);
        gallery.classList.add("crx-fq-hide");
      }
      var buildNote = start && bike.buildPhotoNote && bike.buildPhotoNote[picked("build")] || "";
      if (photoNote) photoNote.textContent = buildNote || bike.photoNote;
      /* Phones: only the build note (greyed out parts), to keep the sticky photo small */
      var smallNote = form.querySelector(".crx-fq__smallnote");
      if (smallNote) { smallNote.textContent = buildNote; smallNote.hidden = !buildNote; }
      [big, small].forEach(function (el) {
        if (!el) return;
        el.src = src; el.hidden = false;
        el.alt = [bike.name, pickedColour, byId(bike.builds, picked("build")).label].concat(wheels.length ? byId(wheels, picked("wheels")).label : []).join(", ");
      });
    };
    /* A missing build photo falls back to the normal colour photo */
    if (start) img.onerror = function () { if (src === wanted) { failed[start] = 1; wanted = ""; showPhoto(); } };
    img.src = src;
  }

  function picked(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked:not(:disabled)');
    return el ? el.value : "";
  }
  function optionValue(label) {
    var i = bike.options.map(function (o) { return o.label; }).indexOf(label);
    return i < 0 ? "" : picked("o" + i);
  }
  function priceOf(b) { return typeof b.price === "number" ? b.price : b.price[picked("wheels")]; }
  function shown(o) { return !o.onlyFor || o.onlyFor.indexOf(picked("build")) > -1; }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function showError(name, msg) {
    var el = form.querySelector('[data-group="' + name + '"] .crx-fq__err');
    el.textContent = msg; el.hidden = !msg;
  }
  function total() {
    var sum = priceOf(byId(bike.builds, picked("build")));
    bike.upgrades.forEach(function (u, i) { if (form.elements["u" + i].checked) sum += u.price; });
    return sum;
  }
  function update() {
    var build = byId(bike.builds, picked("build"));
    bike.builds.forEach(function (b) {
      form.querySelector('[data-build-price="' + b.id + '"]').textContent = money(priceOf(b));
    });
    wheels.forEach(function (w) {
      form.querySelector('[data-wheel-price="' + w.id + '"]').textContent = money(build.price[w.id]);
    });
    /* Hide options this build doesn't have, and switch off choices it can't have */
    bike.options.forEach(function (o, i) {
      var box = form.querySelector('[data-group="o' + i + '"]');
      var off = !shown(o);
      box.disabled = off;
      box.classList.toggle("crx-fq__group--off", off);
      var offEl = box.querySelector(".crx-fq__off");
      offEl.textContent = off ? (o.offNote || "Not part of this build.") : "";
      offEl.hidden = !off;
      if (off) showError("o" + i, "");
      o.choices.forEach(function (c, n) {
        if (!c.notFor) return;
        var input = form.querySelectorAll('input[name="o' + i + '"]')[n];
        var blocked = c.notFor.indexOf(build.id) > -1;
        if (blocked && input.checked) {
          input.checked = false;
          showError("o" + i, c.label + " isn't available with " + build.label + ". Please pick another.");
        }
        input.disabled = blocked;
      });
    });
    totalEl.textContent = money(total());
    if (pagePrice) pagePrice.textContent = money(total());
    showPhoto();
    if (storyEl) { storyEl.setSize(optionValue("Frame size")); storyEl.setColour(optionValue("Colour")); }
  }

  form.addEventListener("change", function (e) {
    requestId = null; /* edited, so it counts as a new request */
    if (/^o\d+$/.test(e.target.name)) showError(e.target.name, "");
    update();
  });
  update();

  function problem() {
    var first = null;
    bike.options.forEach(function (o, i) {
      var missing = shown(o) && !picked("o" + i);
      showError("o" + i, missing ? "Please pick one." : "");
      if (missing && !first) first = { el: form.querySelector('[data-group="o' + i + '"] input:not(:disabled)'), msg: "Please choose: " + o.label + "." };
    });
    if (first) return first;
    if (!form.elements.name.value.trim()) return { el: form.elements.name, msg: "Please add your name." };
    var mail = form.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return { el: form.elements.email, msg: "Please add an email like name@example.com." };
    return null;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (button.disabled) return;
    statusEl.textContent = "";
    var p = problem();
    if (p) {
      statusEl.textContent = p.msg;
      p.el.focus({ preventScroll: true });
      (p.el.closest(".crx-fq__group") || p.el).scrollIntoView({ block: "center" });
      return;
    }

    var options = { "Build": byId(bike.builds, picked("build")).label };
    if (wheels.length) options["Wheels"] = byId(wheels, picked("wheels")).label;
    bike.options.forEach(function (o, i) { if (shown(o)) options[o.label] = picked("o" + i); });
    if (bike.upgrades.length) options["Upgrades"] = bike.upgrades.filter(function (u, i) { return form.elements["u" + i].checked; })
      .map(function (u) { return u.label; }).join(", ") || "None";

    /* Same id on a retry, so the sheet never gets the request twice */
    requestId = requestId || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
    var data = {
      id: requestId, bike: bike.name, options: options, estimate: total(), page: location.origin + location.pathname,
      name: form.elements.name.value.trim(), email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(), notes: form.elements.notes.value.trim(),
      website: form.elements.website.value
    };

    button.disabled = true;
    button.textContent = "Sending\u2026";
    var stop = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 30000);

    (CRX_QUOTE_ENDPOINT
      /* A plain string body avoids a CORS preflight, which Apps Script can't answer */
      ? fetch(CRX_QUOTE_ENDPOINT, { method: "POST", body: JSON.stringify(data), signal: stop ? stop.signal : undefined })
      : Promise.reject(new Error("CRX_QUOTE_ENDPOINT is empty"))
    ).then(function (r) { return r.json(); }).then(function (res) {
      if (!res.ok) throw new Error(res.error || "not saved");
      var done = document.createElement("div");
      done.className = "crx-fq crx-fq__done";
      done.tabIndex = -1;
      done.innerHTML = '<h2 class="crx-fq__title">Thanks, we got your request.</h2><p>' + esc(bike.name) + ", " + esc(options.Build) +
        ", estimated at " + money(data.estimate) + ' plus tax.</p><p>We\'ll get in touch with your quote. Questions? Call ' + SHOP_PHONE + '.</p>';
      form.parentNode.replaceChild(done, form);
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: "center" });
    }).catch(function (err) {
      if (window.console) console.error("Quote form:", err);
      statusEl.textContent = "That didn't send. Please try again, or contact us at " + SHOP_EMAIL + " or " + SHOP_PHONE + ". Your choices are still here.";
      button.disabled = false;
      button.textContent = "Request a quote";
    }).then(function () { clearTimeout(timer); });
  });
}

/* The page under the bike: photos, wheels, sizes, specs. Built from bike.story.
   Adds the "Specs, sizes and geometry" link under the price and a Back to top button. */
function crxQuoteStory(bike, form, priceWrap, esc) {
  var st = bike.story;
  if (!st || !(bike.storyLive || /[?&]crxstory=1/.test(location.search))) return null;
  var host = document.querySelector("section.js-product");
  if (!host) return null;
  var base = bike.photos + "story/";
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function img(file, alt, cls) {
    return '<img class="' + (cls || "") + '" src="' + esc(base + file) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">';
  }
  function boxes(items, cls) {
    return '<div class="crx-st__boxes crx-st-rv ' + cls + '">' + items.map(function (b) {
      return '<div class="crx-st__box"><h3>' + esc(b[0]) + '</h3><p>' + esc(b[1]) + '</p></div>';
    }).join("") + '</div>';
  }
  function paras(list) { return list.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(""); }

  var g = st.geometry, cur = Math.max(0, g.sizes.indexOf(g.start));
  var html =
    /* Hero on the riding photo */
    '<section class="crx-st__hero' + (st.hero.dark ? ' crx-st__hero--dark' : '') + '" id="crx-details">' + (st.hero.img ? img(st.hero.img, "", "crx-st__bg") + '<div class="crx-st__shade"></div>' : "") +
      '<div class="crx-st__in"><div class="crx-st__intro crx-st-rv"><h2>' + esc(st.hero.title) + '</h2><div>' + paras(st.hero.text) + '</div></div>' +
      '<div class="crx-st__stats crx-st-rv">' + st.hero.stats.map(function (s) {
        return '<div><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></div>';
      }).join("") + '</div></div></section>' +
    /* Colours, wheels, tires */
    '<section class="crx-st__beige"><div class="crx-st__in">' +
      '<h2>' + esc(st.colours.title) + '</h2><p class="crx-st__sub">' + esc(st.colours.text) + '</p>' +
      '<div class="crx-st__colour crx-st-rv"><div class="crx-st__track">' + st.colours.items.map(function (c, i) {
        return '<figure class="crx-st__slide' + (i ? '' : ' crx-st__shown') + '">' + img(c[1], bike.name + " in " + c[0]) + '</figure>';
      }).join("") + '</div><div class="crx-st__names" role="group" aria-label="Colour">' + st.colours.items.map(function (c, i) {
        return '<button type="button" data-colour="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(c[0]) + '</button>';
      }).join("") + '</div></div>' +
      (st.wheels ? '<h3 class="crx-st__h3">' + esc(st.wheels.title) + '</h3>' +
      '<div class="crx-st__cards' + (st.wheels.items.length === 1 ? ' crx-st__cards--one' : '') + '">' + st.wheels.items.map(function (w) {
        return '<div class="crx-st__wheel crx-st-rv"><div class="crx-st__tile">' + img(w.img, w.name + " wheel") + '</div>' +
          '<div class="crx-st__body"><div class="crx-st__top"><h4>' + esc(w.name) + '</h4><div class="crx-st__depth"><strong>' + esc(w.depth) + '</strong><span>rim depth</span></div></div>' +
          '<p>' + esc(w.text) + '</p><dl>' + w.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join("") + '</dl></div></div>';
      }).join("") + '</div>' : "") +
      (st.tires ? '<div class="crx-st__tires crx-st-rv"><div><strong>' + esc(st.tires.title) + '</strong><span>' + esc(st.tires.text) + '</span></div>' +
        st.tires.items.map(function (t) { return '<div><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join("") + '</div>' : "") +
    '</div></section>' +
    /* One big number */
    (st.moment ? '<section class="crx-st__moment"><div class="crx-st__in crx-st__momin crx-st-rv"><strong>' + esc(st.moment.big) + '</strong><div><h2>' + esc(st.moment.title) + '</h2><p>' + esc(st.moment.text) + '</p><small>' + esc(st.moment.note) + '</small></div></div></section>' : "") +
    /* Close-up photos */
    (st.gallery ?     '<section class="crx-st__plain crx-st__plain--top"><div class="crx-st__in"><h2>' + esc(st.gallery.title) + '</h2>' +
      '<div class="crx-st__gallery">' + st.gallery.items.map(function (p) {
        return '<figure>' + img(p[0], p[1]) + '<figcaption><strong>' + esc(p[1]) + '</strong><span>' + esc(p[2]) + '</span></figcaption></figure>';
      }).join("") + '</div></div></section>' : "") +
    /* The shop */
    '<section class="crx-st__plain"><div class="crx-st__in"><h2>' + esc(st.shop.title) + '</h2><p class="crx-st__lead">' + esc(st.shop.text) + '</p>' +
      boxes(st.shop.items, "crx-st__boxes--beige") + '</div></section>' +
    /* Sizes */
    '<section class="crx-st__dark"><div class="crx-st__in"><h2>Find your size</h2>' +
      '<p class="crx-st__sub">Explore the geometry for each frame size. If you\'re between sizes or unsure, let us know in your request.</p>' +
      '<div class="crx-st__sizes" role="group" aria-label="Frame size">' + g.sizes.map(function (z, i) {
        return '<button type="button" data-size="' + i + '" aria-pressed="' + (i === cur) + '">' + esc(z) + '</button>';
      }).join("") + '</div>' +
      '<div class="crx-st__keys crx-st-rv" aria-live="polite">' + g.rows.slice(0, 4).map(function (r) {
        return '<div><span>' + esc(r[0]) + ' (mm)</span><strong></strong></div>';
      }).join("") + '</div>' +
      '<div class="crx-st__scroll"><table class="crx-st__geo"><thead><tr><th scope="col">Full geometry</th>' +
        g.sizes.map(function (z) { return '<th scope="col">' + esc(z) + '</th>'; }).join("") + '</tr></thead><tbody>' +
        g.rows.map(function (r) {
          return '<tr><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1).map(function (v) { return '<td>' + esc(v) + '</td>'; }).join("") + '</tr>';
        }).join("") + '</tbody></table></div>' +
      '<p class="crx-st__fine">All measurements in mm.' + (g.rows.some(function (r) { return /^Stock /.test(r[0]); }) ? ' Stock bar, stem and crank are where we start, and we can change them in your build.' : '') + '<span class="crx-st__phone"> Tap a size and the chart slides to it, or swipe to compare.</span></p>' +
    '</div></section>' +
    /* Features on the riding photo */
    '<section class="crx-st__photo' + (st.features.img ? '' : ' crx-st__photo--plain') + '">' + (st.features.img ? img(st.features.img, "", "crx-st__bg") + '<div class="crx-st__shade"></div>' : "") +
      '<div class="crx-st__in"><h2>' + esc(st.features.title) + '</h2>' +
      (st.features.lead ? '<p class="crx-st__flead crx-st-rv">' + esc(st.features.lead[0]) + '<b>' + esc(st.features.lead[1]) + '</b>' + esc(st.features.lead[2]) + '</p>' : "") +
      boxes(st.features.items, "crx-st__boxes--glass") + '</div></section>' +
    /* Specs */
    '<section class="crx-st__plain crx-st__plain--specs"><div class="crx-st__in"><h2>Specs</h2><dl class="crx-st__specs crx-st-rv">' + st.specs.map(function (r) {
        return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
      }).join("") + '</dl></div></section>' +
    /* Red band */
    '<section class="crx-st__red"><div class="crx-st__in crx-st__redin"><div><h2>' + esc(st.cta.title) + '</h2><p>' + esc(st.cta.text) + '</p>' +
      '<p class="crx-st__contact"><a href="mailto:' + esc(st.cta.email) + '">' + esc(st.cta.email) + '</a> \u00b7 (613) 730-2856 \u00b7 1115 Bank Street, Ottawa</p>' +
      '<p class="crx-st__fine2">' + esc(st.cta.note) + '</p></div>' +
      '<a class="crx-st__btn" href="#" data-to-form>Request a quote</a></div></section>';

  var F = "'Barlow Condensed',Arial,sans-serif";
  var css =
    '.crx-st{font-family:Barlow,Arial,sans-serif;color:#141414;font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}' +
    '.crx-st *{box-sizing:border-box}' +
    '.crx-st section{position:relative;padding:56px 20px;margin:0}' +
    '.crx-st__in{position:relative;max-width:1184px;margin:0 auto}' +
    '.crx-st h2,.crx-st h3,.crx-st h4{font-family:' + F + ';font-weight:700;line-height:1;margin:0;letter-spacing:0;text-transform:none;color:inherit}' +
    '.crx-st h2{font-size:40px;margin:0 0 16px}' +
    '.crx-st p{margin:0}' +
    '.crx-st figure{margin:0}' +
    '.crx-st img{display:block;max-width:100%;height:auto;border-radius:0}' +
    '.crx-st__bg{position:absolute!important;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;pointer-events:none}' +
    '.crx-st__shade{position:absolute;inset:0}' +
    '.crx-st__sub{font-size:17px;color:#4a4a4a;margin:0 0 28px!important}' +
    '.crx-st__h3{font-size:26px!important;margin:48px 0 16px!important}' +
    /* Hero */
    '.crx-st .crx-st__hero{background:#141414;color:#fff;overflow:hidden}' +
    '.crx-st__hero .crx-st__bg{object-position:62% center}' +
    '.crx-st__hero .crx-st__shade{background:linear-gradient(180deg,rgba(20,20,20,.82) 0%,rgba(20,20,20,.6) 45%,rgba(20,20,20,.88) 100%)}' +
    '.crx-st__intro{display:grid;gap:20px;margin-bottom:36px}' +
    '.crx-st__intro h2{font-size:54px;line-height:.95;margin:0}' +
    '.crx-st__intro p{font-size:18px;line-height:1.6;color:#e4ded5;margin:0 0 14px}' +
    '.crx-st__stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
    '.crx-st__stats div{background:#141414;padding:20px 16px}' +
    '.crx-st__stats strong{display:block;font-family:' + F + ';font-size:40px;font-weight:700;line-height:1;color:#fff}' +
    '.crx-st__stats span{display:block;margin-top:8px;font-size:14px;line-height:1.4;color:#bdb6ab}' +
    /* Beige */
    '.crx-st .crx-st__beige{background:#fff;padding-bottom:24px}' +
    '.crx-st__two{display:grid;gap:24px}' +
    '.crx-st__track{position:relative;display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;width:100vw;margin-left:calc(50% - 50vw);padding:0 calc(50vw - min(300px,39vw)) 8px;box-sizing:border-box;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
    '.crx-st__track::-webkit-scrollbar{display:none}' +
    '.crx-st__slide{flex:0 0 min(600px,78vw);margin:0;scroll-snap-align:center}' +
    '.crx-st__slide img{width:100%;opacity:.35;transition:opacity .4s ease}' +
    '.crx-st__slide.crx-st__shown img{opacity:1}' +
    '.crx-st__names{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 28px;margin-top:12px}' +
    '.crx-st__names button{min-height:44px;padding:8px 2px;border:0;border-bottom:3px solid transparent;border-radius:0;background:none;color:#6b645b;font-family:' + F + ';font-size:24px;font-weight:600;cursor:pointer}' +
    '.crx-st__names button:hover{color:#141414}' +
    '@media(max-width:767px){.crx-st__names{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;gap:0 22px;margin:12px -20px 0;padding:0 20px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.crx-st__names::-webkit-scrollbar{display:none}.crx-st__names button{flex:none;white-space:nowrap;font-size:22px}}' +
    '.crx-st__names button[aria-pressed=true]{color:#141414;font-weight:700;border-bottom-color:#141414}' +
    '.crx-st__cards{display:grid;gap:16px}' +
    '.crx-st__wheel{border:1px solid #e3ddd3;background:#fff;display:flex;flex-direction:column}' +
    '.crx-st__tile{background:#f4f2ee;display:flex;align-items:center;justify-content:center;padding:24px 16px}' +
    '.crx-st__tile img{height:170px!important;width:auto!important;filter:drop-shadow(0 12px 12px rgba(0,0,0,.18));transition:transform .6s cubic-bezier(.2,.8,.2,1),filter .6s}' +
    '@media(hover:hover){.crx-st__wheel:hover .crx-st__tile img{transform:translateY(-8px) rotate(-8deg);filter:drop-shadow(0 22px 20px rgba(0,0,0,.28))}}' +
    '.crx-st__body{padding:20px}' +
    '.crx-st__top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:8px}' +
    '.crx-st__wheel h4{font-size:26px;margin:0}' +
    '.crx-st__depth{text-align:right;flex:none}' +
    '.crx-st__depth strong{display:block;font-family:' + F + ';font-size:26px;font-weight:700;line-height:1}' +
    '.crx-st__depth span{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#6b645b;margin-top:2px}' +
    '.crx-st__wheel p{font-size:16px;margin:0 0 16px}' +
    '.crx-st__wheel dl{margin:0;border-top:1px solid #e3ddd3}' +
    '.crx-st__wheel dl div{display:grid;grid-template-columns:88px minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid #eee8df;font-size:15px}' +
    '.crx-st__wheel dl div:last-child{border-bottom:0;padding-bottom:0}' +
    '.crx-st__wheel dt{color:#6b645b;margin:0;font-weight:400}.crx-st__wheel dd{margin:0;font-weight:600}' +
    '.crx-st__wheel p,.crx-st__note p{color:#3a3a3a}' +
    '.crx-st__small{font-size:15px;color:#4a4a4a;margin-top:14px!important}' +
    '.crx-st__tires{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);border:1px solid #e3ddd3;margin-top:16px}' +
    '.crx-st__tires>div{padding:16px 20px}' +
    '.crx-st__tires>div+div{border-top:1px solid #e3ddd3}' +
    '.crx-st__tires>div:first-child{grid-column:1/-1}' +
    '.crx-st__tires>div+div+div{border-left:1px solid #e3ddd3}' +
    '.crx-st__tires strong{display:block;font-family:' + F + ';font-size:22px;font-weight:700;line-height:1.1}' +
    '.crx-st__tires b{display:block;font-family:' + F + ';font-size:30px;font-weight:700;line-height:1}' +
    '.crx-st__tires span{display:block;margin-top:4px;font-size:13px;color:#6b645b}' +
    /* Plain sections */
    '.crx-st .crx-st__plain{background:#fff}' +
    '.crx-st .crx-st__plain--top{padding-bottom:0}' +
    '.crx-st__gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}' +
    '.crx-st__gallery img{width:100%;aspect-ratio:1/1;object-fit:cover}' +
    '.crx-st__gallery figure:first-child{grid-column:1/-1}.crx-st__gallery figure:first-child img{aspect-ratio:4/3}' +
    '.crx-st__gallery figcaption{padding-top:10px}' +
    '.crx-st__gallery strong{display:block;font-family:' + F + ';font-size:20px;line-height:1.1}' +
    '.crx-st__gallery span{display:block;margin-top:4px;font-size:15px;line-height:1.4;color:#4a4a4a}' +
    '.crx-st__gallery figure:first-child strong{font-size:24px}' +
    '.crx-st__lead{font-size:17px;line-height:1.6;color:#3a3a3a;margin:0 0 24px!important;max-width:720px}' +
    '.crx-st__boxes{display:grid;gap:12px}' +
    '.crx-st__box{padding:24px 20px}' +
    '.crx-st__box h3{font-size:26px;line-height:1.05;margin:0 0 10px}' +
    '.crx-st__boxes--beige .crx-st__box{background:#f4f4f4}.crx-st__boxes--beige p{color:#3a3a3a}' +
    /* Sizes */
    '.crx-st .crx-st__dark{background:#141414;color:#fff}' +
    '.crx-st__dark .crx-st__sub{color:#bdb6ab}' +
    '.crx-st__sizes{display:flex;justify-content:space-between;margin-bottom:24px;border-bottom:1px solid #333}' +
    '.crx-st__sizes button{min-width:44px;min-height:48px;padding:10px 0;margin:0 0 -1px;border:0;border-bottom:3px solid transparent;border-radius:0;background:transparent;color:#d9d3ca;font-family:' + F + ';font-size:23px;font-weight:700;line-height:1;cursor:pointer;box-shadow:none}' +
    '.crx-st__sizes button:hover{color:#fff;border-bottom-color:#8f897f}' +
    '.crx-st__sizes button[aria-pressed=true]{color:#fff;border-bottom-color:#fff}' +
    '.crx-st button:focus-visible,.crx-st a:focus-visible{outline:3px solid #A41314;outline-offset:2px}' +
    '.crx-st__keys{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:28px}' +
    '.crx-st__keys div{background:#222;padding:16px}' +
    '.crx-st__keys span{display:block;font-size:13px;color:#bdb6ab}' +
    '.crx-st__keys strong{display:block;margin-top:4px;font-family:' + F + ';font-size:36px;font-weight:700;line-height:1}' +
    '.crx-st__scroll{overflow-x:auto;margin:0 -20px;padding:0 20px}' +
    '.crx-st__geo{width:560px;border-collapse:collapse;font-size:14px;text-align:center;color:#e4ded5;background:transparent;margin:0}' +
    '.crx-st__geo th,.crx-st__geo td{padding:9px 6px;border:0;border-bottom:1px solid #2c2c2c;background:transparent;color:inherit;white-space:nowrap}' +
    '.crx-st__geo thead th{border-bottom:1px solid #555;color:#bdb6ab;font-weight:700}' +
    '.crx-st__geo th:first-child{position:sticky;left:0;z-index:1;background:#141414;box-shadow:-20px 0 0 #141414;text-align:left;padding-left:0;color:#bdb6ab;font-weight:500}' +
    '.crx-st__geo thead th:first-child{color:#fff;font-weight:700}' +
    '.crx-st__geo .crx-st__on{background:#241415;color:#fff;font-weight:700}' +
    '.crx-st__geo thead .crx-st__on{border-bottom:2px solid #fff}' +
    '.crx-st__fine{margin-top:12px!important;font-size:14px;color:#8f897f}' +
    /* Features photo */
    '.crx-st .crx-st__photo{background:#141414;color:#fff;overflow:hidden}' +
    '.crx-st__photo .crx-st__bg{object-position:48% 40%}' +
    '.crx-st__photo .crx-st__shade{background:linear-gradient(180deg,rgba(20,20,20,.5) 0%,rgba(20,20,20,.72) 35%,rgba(20,20,20,.9) 100%)}' +
    '.crx-st__photo h2{margin:200px 0 24px}.crx-st__photo--plain h2{margin-top:0!important}.crx-st .crx-st__photo--plain{background:#fff;color:#141414}.crx-st__photo--plain .crx-st__boxes--glass .crx-st__box{background:#f4f2ee;-webkit-backdrop-filter:none;backdrop-filter:none}.crx-st__photo--plain .crx-st__boxes--glass p{color:#3a3a3a}.crx-st__cards--one{max-width:580px}' +
    '.crx-st__boxes--glass .crx-st__box{background:rgba(20,20,20,.78);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    '.crx-st__boxes--glass h3{font-size:28px}.crx-st__boxes--glass p{color:#e6e1d8}' +
    /* Specs */
    '.crx-st .crx-st__plain--specs{padding-top:48px}' +
    '.crx-st__plain--specs h2{font-size:36px}' +
    '.crx-st__specs{margin:0;font-size:16px}' +
    '.crx-st__specs div{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:12px;padding:11px 0;border-bottom:1px solid #e2dbd0}' +
    '.crx-st__specs dt{color:#5a5a5a;font-weight:400;margin:0}.crx-st__specs dd{margin:0;font-weight:500}' +
    /* Red band */
    '.crx-st__flead{font-size:18px;line-height:1.55;color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.7);max-width:640px;margin:-8px 0 24px!important}.crx-st__flead b{color:#fff}' +
    '.crx-st .crx-st__moment{background:#141414;color:#fff;padding-top:40px;padding-bottom:40px}' +
    '.crx-st__momin{display:grid;gap:12px}' +
    '.crx-st__momin>strong{font-family:' + F + ';font-size:76px;font-weight:700;line-height:.9;color:#A41314;letter-spacing:-.01em}' +
    '.crx-st__momin h2{font-size:26px!important;margin:0 0 8px!important}' +
    '.crx-st__momin p{font-size:16px;line-height:1.55;color:#e4ded5;max-width:560px}' +
    '.crx-st__momin small{display:block;margin-top:12px;font-size:13px;color:#8f897f}' +
    '.crx-st .crx-st__red{background:#A41314;color:#fff}' +
    '.crx-st__redin{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:28px}' +
    '.crx-st__redin>div{max-width:700px}' +
    '.crx-st__red h2{margin-bottom:10px}.crx-st__red p{font-size:18px;line-height:1.45;margin:0 0 16px}' +
    '.crx-st__red .crx-st__contact{font-size:16px;margin:0 0 2px}.crx-st__red .crx-st__contact a{color:#fff;font-weight:700;text-decoration:underline}' +
    '.crx-st__red .crx-st__fine2{font-size:15px;line-height:1.4;color:#f6dede;margin:0}' +
    '.crx-st__btn{display:block;width:100%;text-align:center;background:#fff;color:#A41314!important;font-size:18px;font-weight:700;padding:16px 32px;text-decoration:none!important}' +
    '.crx-st__btn:hover{background:#f6dede}' +
    /* Link under the price, Back to top */
    '.crx-st-jump{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin:0 0 8px;font-size:16px;font-weight:700;color:#141414!important;text-decoration:underline;text-underline-offset:4px}' +
    '.crx-st-jump:focus-visible,.crx-st-top:focus-visible{outline:3px solid #A41314;outline-offset:2px}' +
    '.crx-st-top{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:60px;height:60px;padding:0;border:0;border-radius:0;background:#141414;color:#fff;font-family:' + F + ';font-size:15px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;box-shadow:0 0 0 1px rgba(255,255,255,.45),0 6px 18px rgba(0,0,0,.25);transition:opacity .2s,visibility .2s}' +
    '.crx-st-top span{font-size:22px;line-height:1}' +
    '.crx-st-stock{margin:8px 0 0!important}' +
    '.crx-st-top:hover{background:#A41314}' +
    '.crx-st-top[data-off]{opacity:0;visibility:hidden}' +
    '@media(min-width:768px){' +
      '.crx-st section{padding:88px 48px}' +
      '.crx-st h2{font-size:56px;margin-bottom:16px}' +
      '.crx-st__phone{display:none}' +
      '.crx-st__h3{font-size:30px!important}' +
      '.crx-st .crx-st__hero{padding:88px 48px 72px}' +
      '.crx-st__hero .crx-st__bg{object-position:70% center}' +
      '.crx-st__hero .crx-st__shade{background:linear-gradient(90deg,rgba(20,20,20,.94) 0%,rgba(20,20,20,.8) 38%,rgba(20,20,20,.25) 75%,rgba(20,20,20,.45) 100%)}' +
      '.crx-st__hero--dark .crx-st__shade{background:linear-gradient(90deg,rgba(20,20,20,.93) 0%,rgba(20,20,20,.84) 50%,rgba(20,20,20,.72) 100%)!important}' +
      '.crx-st__intro{grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:56px;align-items:end;margin-bottom:64px}' +
      '.crx-st__intro h2{font-size:72px}' +
      '.crx-st__stats{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}' +
      '.crx-st__stats div{background:#141414;padding:28px 24px}' +
      '.crx-st__stats strong{font-size:48px}.crx-st__stats span{font-size:15px;margin-top:10px}' +
      '.crx-st .crx-st__beige{padding:80px 48px 24px}' +
      '.crx-st__tires{grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1fr);margin-top:20px;border-top:1px solid #e3ddd3}.crx-st__tires>div{border-top:0;padding:20px 28px}.crx-st__tires>div:first-child{grid-column:auto}.crx-st__tires>div+div{border-left:1px solid #e3ddd3}' +
      '.crx-st__cards{grid-template-columns:1fr 1fr;gap:20px}.crx-st__body{padding:24px 28px 28px}.crx-st__tile{padding:32px 16px}.crx-st__tile img{height:210px!important}' +
      '.crx-st__two{grid-template-columns:1fr 1fr}' +
      '.crx-st__names button{font-size:28px}' +
      '.crx-st__gallery{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}' +
      '.crx-st__gallery figure:first-child{grid-column:auto}' +
      '.crx-st__gallery img,.crx-st__gallery figure:first-child img{aspect-ratio:5/4}' +
      '.crx-st__gallery strong,.crx-st__gallery figure:first-child strong{font-size:26px}.crx-st__gallery span{font-size:16px}' +
      '.crx-st__lead{font-size:19px;margin-bottom:40px!important}' +
      '.crx-st__boxes{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}' +
      '.crx-st__box{padding:36px 30px}.crx-st__box h3{font-size:30px}' +
      '.crx-st .crx-st__dark{padding:80px 48px}' +
      '.crx-st__sizes{justify-content:flex-start;flex-wrap:wrap;gap:4px 28px;margin-bottom:32px}' +
      '.crx-st__sizes button{font-size:26px;padding:10px 2px}' +
      '.crx-st__keys{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:32px}' +
      '.crx-st__keys div{padding:24px}.crx-st__keys span{font-size:14px}.crx-st__keys strong{font-size:44px;margin-top:6px}' +
      '.crx-st__scroll{margin:0;padding:0}' +
      '.crx-st__geo{width:100%;font-size:15px}' +
      '.crx-st .crx-st__photo{padding:96px 48px}' +
      '.crx-st__photo .crx-st__shade{background:linear-gradient(180deg,rgba(20,20,20,.5) 0%,rgba(20,20,20,.7) 45%,rgba(20,20,20,.88) 100%)}' +
      '.crx-st__photo h2{margin:240px 0 32px}' +
      '.crx-st__boxes--glass .crx-st__box{padding:32px 30px}' +
      '.crx-st .crx-st__plain--specs{padding:72px 48px 88px}' +
      '.crx-st__plain--specs h2{font-size:40px}' +
      '.crx-st__specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:56px}' +
      '.crx-st .crx-st__red{padding:80px 48px}' +
      '.crx-st .crx-st__moment{padding-top:56px;padding-bottom:56px}.crx-st__momin{grid-template-columns:auto minmax(0,1fr);gap:36px;align-items:center}.crx-st__momin>strong{font-size:120px}.crx-st__momin h2{font-size:30px!important}' +
      '.crx-st__btn{display:inline-block;width:auto}' +
      '.crx-st-top{right:32px;bottom:32px}' +
    '}' +
    '@media(min-width:1100px){.crx-st__intro h2{font-size:88px}.crx-st__stats strong{font-size:56px}}' +
    '.crx-st-rv{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}' +
    '.crx-st-rv.crx-st-in{opacity:1;transform:none}' +
    '@media(prefers-reduced-motion:reduce){.crx-st__tile img,.crx-st-top,.crx-st__slide img{transition:none}.crx-st-rv{opacity:1;transform:none;transition:none}}';

  if (!document.querySelector('link[href*="family=Barlow"]')) {
    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&display=swap";
    document.head.appendChild(font);
  }
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var el = document.createElement("div");
  el.className = "crx-st";
  el.innerHTML = html;
  host.parentNode.insertBefore(el, host.nextSibling);

  /* Link under the price */
  var jump = document.createElement("a");
  jump.className = "crx-st-jump";
  jump.href = "#crx-details";
  jump.innerHTML = 'Specs, sizes and geometry <span aria-hidden="true">\u2193</span>';
  priceWrap.parentNode.insertBefore(jump, priceWrap.nextSibling);

  /* Colour photos slide sideways; the name buttons and a swipe move them */
  var formColour = null;
  var track = el.querySelector(".crx-st__track"), slides = el.querySelectorAll(".crx-st__slide"),
      colourBtns = el.querySelectorAll(".crx-st__names button");
  var colourNow = 0, auto = !calm && slides.length > 1, inView = false, hovering = false, moving = null;
  function mark(i) {
    [].forEach.call(slides, function (f, n) { f.classList.toggle("crx-st__shown", n === i); });
    [].forEach.call(colourBtns, function (b, n) { b.setAttribute("aria-pressed", n === i); });
    /* Phones: slide the name row so the current colour sits in the middle */
    var row = colourBtns[0] && colourBtns[0].parentNode, b = colourBtns[i];
    if (row && b && row.scrollWidth > row.clientWidth) {
      var left = row.scrollLeft + b.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - b.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: calm ? "auto" : "smooth" });
    }
  }
  function showColour(i) {
    colourNow = i;
    mark(i);
    var f = slides[i];
    if (!f) return;
    clearTimeout(moving);
    moving = setTimeout(function () { moving = null; }, 800);
    track.scrollTo({ left: f.offsetLeft - (track.clientWidth - f.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
  }
  function stopAuto() { auto = false; }
  /* When the customer swipes or scrolls the photos, follow the one in the middle */
  var touched = 0;
  track.addEventListener("scroll", function () {
    if (moving) return;
    if (Date.now() - touched < 1500) stopAuto(); /* the customer swiped or scrolled sideways */
    var mid = track.scrollLeft + track.clientWidth / 2, best = 0, d = 1e9;
    [].forEach.call(slides, function (f, n) {
      var x = Math.abs(f.offsetLeft + f.offsetWidth / 2 - mid);
      if (x < d) { d = x; best = n; }
    });
    if (best !== colourNow) { colourNow = best; mark(best); }
  }, { passive: true });
  ["pointerdown", "touchstart"].forEach(function (ev) { track.addEventListener(ev, function () { touched = Date.now(); }, { passive: true }); });
  /* Scrolling the page past the photos doesn't count, only a sideways trackpad swipe */
  track.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) touched = Date.now(); }, { passive: true });
  /* Colours change on their own every few seconds until the customer picks one */
  var colourBox = el.querySelector(".crx-st__colour");
  setInterval(function () {
    if (auto && inView && !hovering && !document.hidden) showColour((colourNow + 1) % slides.length);
  }, 3500);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (l) { inView = l[0].isIntersecting; }, { threshold: 0.4 }).observe(colourBox);
  } else inView = true;
  /* Pause while the mouse is on the photo in the middle or on the names */
  el.addEventListener("mouseover", function (e) {
    var f = e.target.closest(".crx-st__slide, .crx-st__names");
    hovering = !!f && (f.classList.contains("crx-st__names") || f.classList.contains("crx-st__shown"));
  });
  colourBox.addEventListener("mouseleave", function () { hovering = false; });
  el.querySelector(".crx-st__names").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) { stopAuto(); showColour(+b.getAttribute("data-colour")); }
  });
  /* Start centred on the first colour */
  requestAnimationFrame(function () { var f = slides[0]; if (f) track.scrollLeft = f.offsetLeft - (track.clientWidth - f.offsetWidth) / 2; });

  /* Sections fade up as they come into view */
  var parts = el.querySelectorAll(".crx-st-rv");
  if (calm || !("IntersectionObserver" in window)) {
    [].forEach.call(parts, function (p) { p.classList.add("crx-st-in"); });
  } else {
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("crx-st-in"); seen.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    [].forEach.call(parts, function (p) { seen.observe(p); });
  }

  /* Size picker */
  var sizeBtns = el.querySelectorAll(".crx-st__sizes button");
  var keys = el.querySelectorAll(".crx-st__keys strong");
  var table = el.querySelector(".crx-st__geo"), scroller = el.querySelector(".crx-st__scroll");
  function show(i, slide) {
    cur = i;
    [].forEach.call(sizeBtns, function (b, n) { b.setAttribute("aria-pressed", n === i); });
    [].forEach.call(keys, function (k, n) { k.textContent = g.rows[n][i + 1]; });
    [].forEach.call(table.rows, function (tr) {
      [].forEach.call(tr.cells, function (c, n) { c.classList.toggle("crx-st__on", n === i + 1); });
    });
    if (slide && scroller.scrollWidth > scroller.clientWidth) {
      var cell = table.rows[0].cells[i + 1], label = table.rows[0].cells[0];
      scroller.scrollTo({ left: Math.max(0, cell.offsetLeft - label.offsetWidth - 8), behavior: calm ? "auto" : "smooth" });
    }
  }
  el.querySelector(".crx-st__sizes").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) show(+b.getAttribute("data-size"), true);
  });
  show(cur, false);

  /* Buttons that go back to the form */
  function toForm(e) {
    e.preventDefault();
    var f = document.querySelector(".crx-fq");
    if (f) f.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  }
  [].forEach.call(el.querySelectorAll("[data-to-form]"), function (a) { a.addEventListener("click", toForm); });

  /* Back to top: shows once the customer is past the form */
  var top = document.createElement("button");
  top.type = "button";
  top.className = "crx-st-top";
  top.setAttribute("aria-label", "Back to top");
  top.setAttribute("data-off", "");
  top.innerHTML = '<span aria-hidden="true">\u2191</span>Top';
  top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    var h1 = document.querySelector("h1");
    if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  });
  document.body.appendChild(top);
  var ticking = false;
  function place() {
    ticking = false;
    var past = host.getBoundingClientRect().bottom < 0;
    if (past) top.removeAttribute("data-off"); else top.setAttribute("data-off", "");
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(place); } }, { passive: true });
  place();

  /* Under Frame size in the form: what that size comes with */
  var stockRows = g.rows.filter(function (r) { return /^Stock /.test(r[0]); });
  var stockNote = null;
  var sizeLegend = [].filter.call(form.querySelectorAll(".crx-fq__group legend"), function (l) { return l.textContent === "Frame size"; })[0];
  if (stockRows.length && sizeLegend) {
    stockNote = document.createElement("p");
    stockNote.className = "crx-fq__note crx-st-stock";
    stockNote.setAttribute("aria-live", "polite");
    sizeLegend.parentNode.appendChild(stockNote);
  }
  function stockText(v) {
    if (!stockNote) return;
    var i = g.sizes.indexOf(v);
    if (i < 0) { stockNote.textContent = ""; stockNote.hidden = true; return; }
    var bs = String(stockRows[0][i + 1]).split("x"), crank = stockRows[1] ? stockRows[1][i + 1] : "";
    stockNote.textContent = "Size " + v + " usually comes with a " + (bs[0] / 10) + " cm bar, " + bs[1] + " mm stem" +
      (crank ? " and " + crank + " mm cranks" : "") + ". You can pick something else below.";
    stockNote.hidden = false;
  }
  stockText("");

  return {
    setSize: function (v) {
      var i = g.sizes.indexOf(v);
      if (i > -1 && i !== cur) show(i, false);
      stockText(v);
    },
    setColour: function (v) {
      /* First call is the form's starting colour; a later change means the customer picked one */
      if (formColour !== null && v !== formColour) {
        var i = st.colours.items.map(function (c) { return c[0]; }).indexOf(v);
        if (i > -1) { stopAuto(); colourNow = i; showColour(i); }
      }
      formColour = v;
    }
  };
}

/* ───────────────────────────────────────────────────
   11. HOLIDAY HOURS (shows Dec 21 to Jan 1, then hides itself)
   Homepage: a band under the gift finder (or under the hero after Dec 24).
   Gift guide page: above "Last minute? / Returns".
   After Dec 24 the top message bar shows the next holiday hours.
   Edit HOURS below if anything changes.
   ─────────────────────────────────────────────────── */
function crxInitHolidayHours() {
  var START = Date.parse("2026-12-21T00:00:00-05:00");
  var END = Date.parse("2027-01-02T00:00:00-05:00");
  var HOURS = [
    { mon: "Dec", d: "24", wd: "Thu", t: "10 to 2" },
    { mon: "Dec", d: "25", wd: "Fri", t: "Closed" },
    { mon: "Dec", d: "26", wd: "Sat", t: "Closed" },
    { mon: "Dec", d: "31", wd: "Thu", t: "10 to 4" },
    { mon: "Jan", d: "1", wd: "Fri", t: "Closed" }
  ];
  var now = Date.now();
  if (now < START || now >= END) return;
  /* a day drops off once it's over */
  var left = HOURS.filter(function (h) {
    var y = h.mon === "Jan" ? "2027-01-" : "2026-12-";
    return now < Date.parse(y + ("0" + h.d).slice(-2) + "T00:00:00-05:00") + 864e5;
  });
  if (!left.length) return;

  if (!document.getElementById("crx-hh-css")) {
    var st = document.createElement("style"); st.id = "crx-hh-css";
    st.textContent = [
      ".crx-hh{grid-column:1/-1;background:#000;color:#fff!important;text-decoration:none!important;padding:32px 28px;display:flex;align-items:center;justify-content:space-between;gap:24px 40px;flex-wrap:wrap}",
      ".crx-hh__txt{display:flex;flex-direction:column;align-items:flex-start;gap:10px;text-align:left}",
      ".crx-hh__tag{background:#fff;color:#000;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:4px 8px}",
      ".crx-hh__head{font-size:clamp(26px,3.2vw,40px);font-weight:900;font-style:italic;line-height:1;max-width:14ch}",
      ".crx-hh__cal{display:flex;gap:12px;flex-wrap:wrap}",
      ".crx-hh__go{font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-bottom:2px solid #E4FF3A;padding-bottom:2px}",
      ".crx-hh--page{margin:24px 0 32px;flex-direction:column;align-items:flex-start;padding:28px 24px}.crx-hh--page .crx-hh__cal{width:100%}",
      ".crx-hh__day{width:96px;background:#fff;color:#111;text-align:center;display:flex;flex-direction:column}",
      ".crx-hh__mon{background:#A8141C;color:#fff;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:5px 0}",
      ".crx-hh__d{font-size:40px;font-weight:900;line-height:1;padding:10px 0 2px}",
      ".crx-hh__wd{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#666}",
      ".crx-hh__t{font-size:13px;font-weight:700;padding:8px 4px 10px}",
      ".crx-hh__day--closed{background:#2A2A2A;color:#9A9A9A}.crx-hh__day--closed .crx-hh__mon{background:#444}.crx-hh__day--closed .crx-hh__wd{color:#777}",
      "@media(max-width:820px){.crx-hh{padding:22px 16px;flex-direction:column;align-items:flex-start}.crx-hh__cal{gap:6px;width:100%;flex-wrap:nowrap}.crx-hh__day{flex:1;width:auto;min-width:0}.crx-hh__d{font-size:26px;padding:7px 0 1px}.crx-hh__mon,.crx-hh__wd{font-size:9px}.crx-hh__t{font-size:11px;padding:6px 2px 8px}}"
    ].join("");
    document.head.appendChild(st);
  }

  /* homepage: a third, full width tile under the storage + nordic tiles (not clickable) */
  function cal() {
    return '<div class="crx-hh__cal">' + left.map(function (h) {
      return '<div class="crx-hh__day' + (h.t === "Closed" ? " crx-hh__day--closed" : "") + '"><span class="crx-hh__mon">' + h.mon + '</span><span class="crx-hh__d">' + h.d +
        '</span><span class="crx-hh__wd">' + h.wd + '</span><span class="crx-hh__t">' + h.t + "</span></div>";
    }).join("") + "</div>";
  }
  var grid = document.querySelector(".crx-lrfs__grid");
  if (grid && !grid.querySelector(".crx-hh")) {
    grid.insertAdjacentHTML("beforeend",
      '<a class="crx-hh" href="/service/about/#holiday-hours"><div class="crx-hh__txt"><span class="crx-hh__tag">Holiday hours</span><span class="crx-hh__head">Plan your last minute visit.</span>' +
      '<span class="crx-hh__go">All our hours →</span></div>' + cal() + "</a>");
  }

  /* About us page: holiday hours right under the regular hours */
  if (/^\/service\/about\/?$/.test(location.pathname) && !document.getElementById("holiday-hours")) {
    var lists = document.querySelectorAll(".text-page__content ul"), after = null;
    Array.prototype.forEach.call(lists, function (u) { if (!after && /saturday|sunday/i.test(u.textContent)) after = u; });
    var html = '<div id="holiday-hours" class="crx-hh crx-hh--page"><div class="crx-hh__txt"><span class="crx-hh__tag">Holiday hours 2026</span>' +
      '<span class="crx-hh__head">Plan your last minute visit.</span></div>' + cal() + "</div>";
    if (after) after.insertAdjacentHTML("afterend", html);
    else { var tc = document.querySelector(".text-page__content .text-component"); if (tc) tc.insertAdjacentHTML("afterbegin", html); }
    if (location.hash === "#holiday-hours") setTimeout(function () { var e = document.getElementById("holiday-hours"); if (e) e.scrollIntoView({ block: "center" }); }, 200);
  }

  /* top bar: once the gift guide is over, show the next holiday hours */
  if (!window.crxGGOn) {
    var bar = document.querySelector(".main-header__top-section");
    var msg = bar && bar.querySelector(".main-header__nav-grid > div");
    if (msg && !msg.getAttribute("data-crx-hh")) {
      msg.setAttribute("data-crx-hh", "1");
      msg.textContent = "HOLIDAY HOURS · " + left.slice(0, 2).map(function (h) { return (h.mon + " " + h.d + " " + h.t).toUpperCase(); }).join(" · ");
    }
  }
}

/* ───────────────────────────────────────────────────
   12. BOXING DAY SALE (online only)
   Dec 24:      countdown banner at the top of the homepage (above the gift guide)
   Dec 25–27:   sale banner (Dec 27 = extended, "one more day") replaces the homepage hero + shop tiles + 4 picks a day
   Page:        eCom page /service/boxing-day/ with <div class="crx-bx-mount"></div>
   After Dec 27 everything switches off and the page sends people to the homepage.
   Preview any time: ?crxbx=count  or  ?crxbx=sale  (add &crxbxday=26 for day 2 picks, &crxbxday=27 for the extended day)
   ─────────────────────────────────────────────────── */
function crxInitBoxingDay() {
  var COUNT_FROM = Date.parse("2026-12-24T00:00:00-05:00");
  var SALE_FROM = Date.parse("2026-12-25T00:00:00-05:00");
  var SALE_TO = Date.parse("2026-12-28T00:00:00-05:00");   /* extended one more day: ends Sun Dec 27 11:59 pm */
  var EXT_FROM = Date.parse("2026-12-27T00:00:00-05:00");
  var CODE = "BOXING20";
  var PAGE = "/service/boxing-day/";
  var CDN = "https://cdn.shoplightspeed.com/shops/635245/files/";
  var IMG = "https://reginatrevs.github.io/cyclery-js/gg/";
  var NEON = "#EEFF5A";

  /* products that rotate inside the O of BOXING (cut-out PNGs in the gg folder) */
  var O_PICS = [["smax.png", "Salomon S/Max Carbon skate boot"], ["podium.png", "Daehlie Podium down jacket"], ["srace.png", "Salomon S/Race skate boot"], ["challenge.png", "Daehlie Challenge jacket"]];

  /* homepage picks: 4 on Dec 25, 4 on Dec 26 (Evan's picks + clothing and a bag) */
  var PICKS = {
    25: [
      { slug: "salomon-ski-s-lab-equipe-skate", note: "Uni Warm" },
      { slug: "fischer-speedmax-7-skate-boa-boot" },
      { slug: "kv-tempesta-pole" },
      { slug: "daehlie-mens-podium-down-jacket" }
    ],
    26: [
      { slug: "salomon-ski-s-lab-equipe-skate", note: "Uni Cold" },
      { slug: "24-fischer-speedmax-3d-classic" },
      { slug: "copy-of-rossignol-hero-ski-bag-2-3-pairs-190-220cm" },
      { slug: "daehlie-womens-power-jacket" }
    ]
  };

  /* sale page sections: where the products come from */
  var HARD = { chips: [["Skis", "/ski/skis/"], ["Boots", "/ski/boots/"], ["Bindings", "/ski/bindings/"], ["Poles", "/ski/poles/"]], src: ["/ski/skis/", "/ski/boots/", "/ski/bindings/", "/ski/poles/"], n: 12 };
  var CLOTH = {
    chips: [["Men's jackets", "/clothing/mens-clothing/skiing/jackets-and-vests/"], ["Women's jackets", "/clothing/womens-clothing/skiing/jackets-and-vests/"], ["Men's tops & bottoms", "/clothing/mens-clothing/skiing/"], ["Women's tops & bottoms", "/clothing/womens-clothing/skiing/"], ["Base layers", "/clothing/mens-clothing/skiing/base-layers/"]],
    src: ["/clothing/mens-clothing/skiing/jackets-and-vests/", "/clothing/womens-clothing/skiing/jackets-and-vests/", "/clothing/mens-clothing/skiing/bottoms/", "/clothing/womens-clothing/skiing/tops/", "/clothing/mens-clothing/skiing/base-layers/", "/clothing/womens-clothing/skiing/base-layers/"], n: 8
  };

  var qs = location.search;
  var prev = (qs.match(/[?&]crxbx=(count|sale)/) || [])[1];
  var now = Date.now();
  var mode = prev || (now >= SALE_FROM && now < SALE_TO ? "sale" : now >= COUNT_FROM && now < SALE_FROM ? "count" : "");
  var path = location.pathname;
  var isHome = path === "/" || path === "";
  var mount = document.querySelector(".crx-bx-mount");
  if (!mode) {
    if (mount && now >= SALE_TO) location.replace("/");
    return;
  }
  if (mode === "count" && mount && !prev) { location.replace("/"); return; }
  document.body.className += " crx-bx-on" + (mode === "sale" ? " crx-bx-sale" : "");
  var day = +((qs.match(/[?&]crxbxday=(\d+)/) || [])[1]) || (now >= EXT_FROM ? 27 : now >= Date.parse("2026-12-26T00:00:00-05:00") ? 26 : 25);
  var extra = mode === "sale" && (day >= 26 || (!/crxbxday=/.test(qs) && now >= Date.parse("2026-12-26T00:00:00-05:00")));   /* "one more day" look */
  if (day === 27) day = 26;
  if (!PICKS[day]) day = 25;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function money(v) { var s = (Math.round(v * 100) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); return "$" + s.replace(/\.00$/, ""); }
  function nice(t) {
    t = String(t || "").replace(/^'?\d{2},\s*/, "").trim();
    var m = t.match(/^([A-Za-z][A-Za-z '&+\/]+?)\s*,\s*(.*)$/);
    if (!m) return { b: "", n: t.replace(/,\s*$/, "") };
    var b = m[1].trim(); b = b === b.toUpperCase() ? b.charAt(0) + b.slice(1).toLowerCase() : b;
    if (/^kv\+?$/i.test(b)) b = "KV+";
    return { b: b, n: m[2].replace(/,\s*$/, "").replace(/^Ski,\s*/i, "") };
  }
  function getJSON(u) { return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "format=json", { credentials: "same-origin" }).then(function (r) { return r.json(); }); }
  function list(p) { return p ? (Array.isArray(p) ? p : Object.keys(p).map(function (k) { return p[k]; })) : []; }

  /* ── styles ── */
  if (!document.getElementById("crx-bx-font")) {
    var f = document.createElement("link"); f.id = "crx-bx-font"; f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@1,500;1,800&display=swap";
    document.head.appendChild(f);
  }
  var FI = "font-family:'Inter Tight','Helvetica Neue',Arial,sans-serif;font-style:italic;";
  var css = [
    ".crx-bx{box-sizing:border-box}.crx-bx *{box-sizing:border-box}",
    ".crx-bx-hero{width:100vw;margin-left:calc(50% - 50vw);background:#DADADA url(" + IMG + "boxing-bg.jpg) center/cover no-repeat;padding:56px max(20px,calc(50vw - 720px))}",
    ".crx-bx-box{background:#000;color:#fff;max-width:1440px;margin:0 auto;padding:56px clamp(20px,4vw,64px) 40px;display:flex;flex-direction:column;align-items:center;text-align:center}",
    ".crx-bx-k{" + FI + "font-weight:800;letter-spacing:-.03em;font-size:clamp(18px,2.6vw,40px);color:" + NEON + "}",
    ".crx-bx-h{margin:14px 0 0;" + FI + "font-weight:800;letter-spacing:-.04em;line-height:.86;font-size:clamp(56px,10.2vw,160px);color:#fff}",
    ".crx-bx-h>span{white-space:nowrap}",
    ".crx-bx-endrow{display:flex;align-items:baseline;justify-content:center;gap:18px;margin:26px 0 0!important;" + FI + "font-weight:800;color:#fff}",
    ".crx-bx-endrow span{font-size:clamp(20px,2.2vw,34px);letter-spacing:-.02em}",
    ".crx-bx-endrow b{font-size:clamp(44px,5.6vw,88px);letter-spacing:-.03em;line-height:1;color:" + NEON + ";font-variant-numeric:tabular-nums}",
    "@media(max-width:820px){.crx-bx-endrow{gap:10px;margin-top:18px!important}}",
    ".crx-bx-x{display:inline-block;background:" + NEON + ";color:#000;" + FI + "font-weight:800;letter-spacing:-.02em;font-size:clamp(16px,1.9vw,28px);padding:8px 16px;margin:0 0 18px!important;transform:rotate(-2deg);line-height:1.1}",
    ".crx-bx-hero .crx-bx-k,.crx-bx-hero .crx-bx-foot span{margin:0!important;line-height:1.2!important}",
    ".crx-bx-hero h1.crx-bx-h{margin:14px 0 0!important;padding:0!important;line-height:.86!important;font-size:clamp(56px,10.2vw,160px)!important;max-width:none!important}",
    ".crx-bx-hero br{display:block;content:'';margin:0}",
    ".crx-bx-hero .crx-bx-row{margin:44px 0 0!important}.crx-bx-hero .crx-bx-foot{margin:18px 0 0!important}",
    ".crx-bx-hero img{margin:0!important;max-width:none}",
    ".crx-bx-o{display:inline-block;position:relative;width:.9em;height:.8em;vertical-align:-.05em;margin:0 -.03em 0 -.02em}",
    ".crx-bx-o img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 14px rgba(255,255,255,.28));opacity:0;animation:crxbxo 10s ease-in-out infinite}",
    ".crx-bx-o img:nth-child(1){opacity:1;animation-name:crxbxo0}.crx-bx-o img:nth-child(2){animation-delay:2.5s}.crx-bx-o img:nth-child(3){animation-delay:5s}.crx-bx-o img:nth-child(4){animation-delay:7.5s}",
    "@keyframes crxbxo{0%{opacity:0;transform:scale(.9)}8%{opacity:1;transform:scale(1)}25%{opacity:1;transform:scale(1.03)}33%{opacity:0;transform:scale(1.08)}100%{opacity:0;transform:scale(.9)}}",
    "@keyframes crxbxo0{0%{opacity:1;transform:scale(1)}25%{opacity:1;transform:scale(1.03)}33%{opacity:0;transform:scale(1.08)}92%{opacity:0;transform:scale(.9)}100%{opacity:1;transform:scale(1)}}",
    "@media (prefers-reduced-motion:reduce){.crx-bx-o img{animation:none}}",
    ".crx-bx-row{margin-top:44px;width:100%;display:grid;grid-template-columns:1fr 1fr;gap:28px}",
    ".crx-bx-pp{margin:0 0 24px;background:#000;color:#fff;padding:16px 18px;display:grid;grid-template-columns:auto 1fr auto;gap:6px 14px;align-items:center}",
    ".crx-bx-pp__t{background:" + NEON + ";color:#000;" + FI + "font-weight:800;font-size:18px;padding:6px 10px;grid-row:span 2}",
    ".crx-bx-pp__p{" + FI + "font-weight:800;font-size:22px;color:" + NEON + "}.crx-bx-pp__p del{color:#9A9A9A;font-weight:500;font-size:15px;margin-left:8px}",
    ".crx-bx-pp__n{font-size:13px;line-height:1.35;color:#DADADA}",
    ".crx-bx-pp__c{grid-row:span 2;border:2px dashed " + NEON + ";background:transparent;color:" + NEON + ";" + FI + "font-weight:800;font-size:15px;padding:10px 12px;cursor:pointer;white-space:nowrap}",
    ".crx-bx-pp__c:focus-visible{outline:3px solid #fff;outline-offset:2px}",
    ".crx-bx-ct{margin:0 0 14px;background:#000;color:#fff;padding:12px 14px;font-size:13px;line-height:1.4}.crx-bx-ct b{color:" + NEON + "}",
    ".crx-bx-ct button{margin-top:8px;border:2px dashed " + NEON + ";background:transparent;color:" + NEON + ";font-weight:800;font-size:13px;padding:6px 10px;cursor:pointer}",
    "@media(max-width:600px){.crx-bx-pp{grid-template-columns:auto 1fr;align-items:center}.crx-bx-pp__t{grid-row:auto;justify-self:start}.crx-bx-pp__n{grid-column:1 / -1}.crx-bx-pp__c{grid-row:auto;grid-column:1 / -1}}",
    ".crx-bx-row--one{grid-template-columns:minmax(0,640px);justify-content:center}",
    ".crx-bx-hero .crx-bx-foot{justify-content:center;gap:8px 48px}",
    "body.crx-bx-sale .crx-bf-homedc .crx-bf-badge{background:#000!important;color:" + NEON + "!important}",
    ".crx-bx-code{display:flex;border:2px dashed " + NEON + ";min-height:76px}",
    ".crx-bx-code b{flex:1;display:flex;align-items:center;justify-content:center;" + FI + "font-weight:800;letter-spacing:-.02em;font-size:clamp(26px,2.6vw,40px);color:#fff}",
    ".crx-bx-copy{width:38%;background:transparent;border:0;border-left:2px dashed " + NEON + ";" + FI + "font-weight:800;font-size:clamp(22px,2.3vw,36px);color:" + NEON + ";cursor:pointer;padding:0 12px}",
    ".crx-bx-copy:focus-visible,.crx-bx-shop:focus-visible{outline:3px solid #fff;outline-offset:3px}",
    ".crx-bx-shop{display:flex;align-items:center;justify-content:center;min-height:76px;background:#fff;color:#000!important;text-decoration:none!important;" + FI + "font-weight:800;letter-spacing:-.03em;font-size:clamp(24px,2.5vw,40px)}",
    ".crx-bx-shop:hover{background:" + NEON + "}",
    ".crx-bx-cd{grid-column:1/-1;border:2px dashed " + NEON + ";min-height:76px;display:flex;align-items:center;justify-content:center;gap:clamp(10px,2vw,28px);flex-wrap:wrap;padding:10px}",
    ".crx-bx-cd>span{" + FI + "font-weight:800;color:" + NEON + "}",
    ".crx-bx-cd__l{font-size:clamp(20px,2.3vw,36px);letter-spacing:-.03em;margin-right:8px}",
    ".crx-bx-cd__s{font-size:clamp(28px,3.4vw,52px)}",
    ".crx-bx-cd__u{display:flex;align-items:baseline;gap:8px}",
    ".crx-bx-cd__u b{" + FI + "font-weight:800;color:#fff;font-size:clamp(34px,4vw,60px);font-variant-numeric:tabular-nums;letter-spacing:-.02em}",
    ".crx-bx-cd__u i{" + FI + "font-weight:800;color:" + NEON + ";font-size:clamp(13px,1.4vw,20px)}",
    ".crx-bx-foot{width:100%;display:flex;justify-content:space-between;gap:8px 24px;flex-wrap:wrap;margin-top:18px;font-family:'Inter Tight','Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:clamp(13px,1.4vw,22px);color:#fff;text-transform:uppercase;text-align:left}",
    /* tiles + picks + page sections */
    ".crx-bx-wrap{max-width:1440px;margin:0 auto;padding:0 32px}",
    ".crx-bx-tiles{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding-top:48px}",
    ".crx-bx-tile{position:relative;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:28px;min-height:260px;padding:28px;background:" + NEON + ";overflow:hidden;text-decoration:none!important;color:#000!important}",
    ".crx-bx-tile:hover{background:#000;color:" + NEON + "!important}",
    ".crx-bx-tile i{font-style:normal;background:#000;color:" + NEON + ";" + FI + "font-weight:800;font-size:16px;padding:6px 10px}",
    ".crx-bx-tile:hover i{background:" + NEON + ";color:#000}",
    ".crx-bx-tile span{display:flex;flex-direction:column;gap:12px;align-items:flex-start}",
    ".crx-bx-tile b{" + FI + "font-weight:800;letter-spacing:-.04em;font-size:clamp(40px,4.6vw,72px);line-height:.92;text-transform:uppercase}",
    ".crx-bx-tile em{font-style:normal;font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-bottom:2px solid currentColor;padding-bottom:3px}",
    ".crx-bx-sec{padding-top:72px}",
    ".crx-bx-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;border-bottom:2px solid #111;padding-bottom:14px;margin-bottom:24px}",
    ".crx-bx-head h2{margin:0;" + FI + "font-weight:800;letter-spacing:-.04em;font-size:clamp(34px,4vw,56px);line-height:.95;text-transform:uppercase;color:#111}",
    ".crx-bx-head a{font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#111!important;border-bottom:2px solid #111;padding-bottom:3px;text-decoration:none!important;white-space:nowrap}",
    ".crx-bx-chips{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 24px}",
    ".crx-bx-chips a{border:1.5px solid #111;padding:10px 16px;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important;color:#111!important}",
    ".crx-bx-chips a:hover{background:#111;color:#fff!important}",
    ".crx-bx-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}",
    ".crx-bx-grid .prod-card{position:relative;margin:0}",
    ".crx-bx-badge{background:#000!important;color:" + NEON + "!important;" + FI + "font-weight:800!important;font-size:15px!important;letter-spacing:-.01em!important;padding:6px 10px!important;text-transform:none!important}",
    ".crx-bx-grid .prod-card__price{color:#A41314!important;font-weight:800!important}",
    "body.crx-bx-on .crx-bf-homedc .crx-hpr__kicker{background:#000!important;color:#fff!important}",
    "body.crx-bx-sale .crx-lrfs__header,body.crx-bx-sale .crx-lrfs__grid>.crx-lrfs__tile{display:none!important}",
    ".crx-bx-w{display:block;margin-top:4px;font-size:12px;color:#6B6B6B}",
    ".crx-bx-note{margin-top:40px;background:#000;color:#fff;padding:32px;display:flex;align-items:center;justify-content:space-between;gap:20px 32px;flex-wrap:wrap}",
    ".crx-bx-note b{" + FI + "font-weight:800;letter-spacing:-.03em;font-size:clamp(24px,2.6vw,36px);text-transform:uppercase}",
    ".crx-bx-note span{font-size:15px;color:#CFCFCF;max-width:520px}",
    ".crx-bx-fine{margin:32px 0 0;font-size:13px;color:#6B6B6B;line-height:1.6}",
    "@media(max-width:820px){.crx-bx-hero{padding:20px 12px}.crx-bx-box{padding:30px 16px 22px}.crx-bx-row{grid-template-columns:1fr;gap:10px;margin-top:24px}.crx-bx-copy{width:34%;font-size:16px}.crx-bx-code{min-height:50px}.crx-bx-code b{font-size:21px}.crx-bx-shop{min-height:50px;font-size:19px}.crx-bx-hero .crx-bx-row{margin-top:24px!important}",
    ".crx-bx-foot{justify-content:center;text-align:center}.crx-bx-cd{gap:6px 10px;padding:12px 8px}.crx-bx-cd__l{flex-basis:100%;margin:0;font-size:20px}.crx-bx-cd__u b{font-size:34px}.crx-bx-cd__s{font-size:28px}.crx-bx-badge{font-size:12px!important;padding:5px 7px!important}.crx-bx-tiles{grid-template-columns:1fr;padding-top:28px}.crx-bx-wrap{padding:0 16px}.crx-bx-tiles{gap:12px}.crx-bx-tile{min-height:170px;padding:20px}.crx-bx-tile b{font-size:38px}.crx-bx-tile em{font-size:12px}.crx-bx-note{margin-top:24px;padding:22px 18px}",
    ".crx-bx-grid{grid-template-columns:1fr 1fr;gap:12px}.crx-bx-grid--row{display:grid;grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:68%;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:0 16px;scrollbar-width:none}.crx-bx-grid--row::-webkit-scrollbar{display:none}.crx-bx-grid--row .prod-card{scroll-snap-align:start}.crx-bx-sec{padding-top:48px}.crx-bx-head{flex-direction:column;align-items:flex-start}}"
  ].join("");
  if (!document.getElementById("crx-bx-css")) { var st = document.createElement("style"); st.id = "crx-bx-css"; st.textContent = css; document.head.appendChild(st); }

  /* ── banner ── */
  function banner(m, onHome) {
    var o = O_PICS.map(function (p) { return '<img src="' + IMG + p[0] + '" alt="' + esc(p[1]) + '">'; }).join("");
    var row = m === "sale"
      ? '<div class="crx-bx-row' + (onHome ? "" : " crx-bx-row--one") + '"><div class="crx-bx-code"><b>' + CODE + '</b><button type="button" class="crx-bx-copy" data-crx-bx-copy>COPY</button></div>' +
        (onHome ? '<a class="crx-bx-shop" href="' + PAGE + '">SHOP THE SALE</a>' : "") + "</div>"
      : '<div class="crx-bx-row"><div class="crx-bx-cd" role="timer" aria-live="off"><span class="crx-bx-cd__l">STARTS IN</span>' +
        '<span class="crx-bx-cd__u"><b data-crx-bx-h>00</b><i>HRS</i></span><span class="crx-bx-cd__s">:</span>' +
        '<span class="crx-bx-cd__u"><b data-crx-bx-m>00</b><i>MIN</i></span><span class="crx-bx-cd__s">:</span>' +
        '<span class="crx-bx-cd__u"><b data-crx-bx-s>00</b><i>SEC</i></span></div></div>';
    var left = m === "sale" ? "<span>Copy code &amp; apply at checkout</span>" : "";
    return '<section class="crx-bx crx-bx-hero" data-crx-bx-hero="' + m + '"><div class="crx-bx-box">' +
      (m === "sale" && extra ? '<span class="crx-bx-x">EXTENDED · ONE MORE DAY</span>' : "") +
      '<span class="crx-bx-k">SKI HARDGOODS AND SKI CLOTHING</span>' +
      '<h1 class="crx-bx-h"><span>B<span class="crx-bx-o">' + o + "</span>XING SALE</span><br>20% OFF</h1>" +
      row + (m === "sale" && extra ? '<div class="crx-bx-endrow"><span>ENDS IN</span><b data-crx-bx-end>00:00:00</b></div>' : "") + '<div class="crx-bx-foot"' + (left ? "" : ' style="justify-content:center"') + ">" + left + "<span>" + (m === "sale" && extra ? "Ends Sun Dec 27, 11:59 pm ET" : "Dec 25 to 27") + " &nbsp;|&nbsp; Online only</span></div></div></section>";
  }
  function copyCode(btn) {
    var label = btn.textContent, done = function () { btn.textContent = "COPIED"; setTimeout(function () { btn.textContent = label; }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(CODE).then(done, done);
    else { var t = document.createElement("textarea"); t.value = CODE; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); done(); }
  }
  function wire(root, onHome) {
    var btn = root.querySelector("[data-crx-bx-copy]");
    if (btn) btn.addEventListener("click", function () { copyCode(btn); });
    var end = root.querySelector("[data-crx-bx-end]");
    if (end) {
      var p2 = function (n) { return (n < 10 ? "0" : "") + n; };
      var endTick = function () {
        var l = Math.max(0, Math.floor((SALE_TO - Date.now()) / 1000));
        end.textContent = p2(Math.floor(l / 3600)) + ":" + p2(Math.floor(l / 60) % 60) + ":" + p2(l % 60);
        if (!l) { clearInterval(endTimer); end.parentNode.innerHTML = "<span>SALE HAS ENDED</span>"; }
      };
      var endTimer = setInterval(endTick, 1000); endTick();
    }
    var h = root.querySelector("[data-crx-bx-h]");
    if (!h) return;
    var m = root.querySelector("[data-crx-bx-m]"), s = root.querySelector("[data-crx-bx-s]");
    var target = prev === "count" ? Date.now() + 9 * 3600e3 + 42 * 60e3 + 17e3 : SALE_FROM;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      var left = Math.max(0, Math.floor((target - Date.now()) / 1000));
      h.textContent = pad(Math.floor(left / 3600)); m.textContent = pad(Math.floor(left / 60) % 60); s.textContent = pad(left % 60);
      if (left <= 0) {             /* midnight: swap to the sale banner in place, never reload */
        clearInterval(timer);
        var neu = document.createElement("div"); neu.innerHTML = banner("sale", onHome);
        var sec = neu.firstChild; root.parentNode.replaceChild(sec, root); wire(sec, onHome);
        window.crxBXMode = mode = "sale"; setBar("sale"); document.body.className += " crx-bx-sale";
      }
    }
    var timer = setInterval(tick, 1000); tick();
  }

  /* ── product cards ── */
  function card(p, note) {
    var pr = p.price || {}, price = +pr.price || 0, old = +pr.price_old || 0;
    var was = old > price ? old : price, pct = Math.round((1 - price * 0.8 / was) * 100);
    var img = p.image && (p.image.id || p.image);
    var url = "/" + String(p.url || "").replace(/^\/+/, "").replace(/^https?:\/\/[^/]+\//, "");
    if (!/\.html$/.test(url)) url += ".html";
    var title = String(p.title || p.fulltitle || "").replace(/^'?\d{2},\s*/, "") + (note ? " · " + note : "");
    var src = img ? CDN + img + "/300x400x1/image.jpg" : "", src2 = img ? CDN + img + "/600x800x1/image.jpg" : "";
    return '<div class="prod-card"><span class="prod-card__badge crx-bx-badge">−' + pct + "%</span>" +
      '<div class="prod-card__img-wrapper"><a href="' + esc(url) + '" class="prod-card__img-link" aria-label="' + esc(title) + '">' +
      '<figure class="media-wrapper media-wrapper--3:4 bg-contrast-lower">' +
      (src ? '<img src="' + src + '" srcset="' + src + " 300w, " + src2 + ' 600w" sizes="(min-width: 400px) 300px, 150px" alt="' + esc(title) + '" loading="lazy">' : "") +
      "</figure></a></div>" +
      '<div class="padding-sm text-center"><h3 class="text-base margin-bottom-xs"><a href="' + esc(url) + '" class="product-card__title">' + esc(title) + "</a></h3>" +
      '<div class="margin-bottom-xs"><ins class="prod-card__price">' + cad(price * 0.8) + '</ins> <del class="prod-card__old-price">' + cad(was) + "</del>" +
      '<span class="crx-bx-w">with code ' + CODE + (mode === "count" ? " from Dec 25" : "") + "</span></div></div></div>";
  }
  function fillPicks(grid) {
    Promise.all(PICKS[day].map(function (k) {
      return getJSON("/" + k.slug + ".html").then(function (d) { var p = d.product; if (!p) return ""; p.url = k.slug + ".html"; return card(p, k.note); }).catch(function () { return ""; });
    })).then(function (h) { grid.innerHTML = h.join(""); });
  }
  function cad(v) { return "C$" + (Math.round(v * 100) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  var NOIMG = /^(58993200|58994769|58994771|58994776|58995352)$/;   /* "No image available" placeholders */
  var cache = {};
  function fillFrom(grid, conf) {
    Promise.all(conf.src.map(function (u) {
      if (!cache[u]) cache[u] = getJSON(u + "?sort=popular&limit=40").then(function (d) { return list(d.collection && d.collection.products); }).catch(function () { return []; });
      return cache[u];
    })).then(function (lists) {
      var out = [], seen = {}, i = 0, more = true;
      while (out.length < conf.n && more) {           /* take turns from each category */
        more = false;
        lists.forEach(function (l) {
          var p = l[i]; if (!p) return; more = true;
          if (out.length >= conf.n || seen[p.id] || !p.available || !p.image || NOIMG.test(String(p.image.id || p.image)) || !(p.price && p.price.price >= 60)) return;
          seen[p.id] = 1; out.push(p);
        });
        i++;
      }
      grid.innerHTML = out.map(function (p) { return card(p); }).join("");
    });
  }
  function head(title, id, link, linkTxt) {
    return '<div class="crx-bx-head" id="' + id + '"><h2>' + title + '</h2><a href="' + link + '">' + linkTxt + "</a></div>";
  }
  function chips(c) { return '<div class="crx-bx-chips">' + c.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + "</a>"; }).join("") + "</div>"; }

  /* ── top bar ── */
  window.crxBXMode = mode;
  function setBar(m) {
    var g = document.querySelector(".main-header__top-section .main-header__nav-grid > div");
    if (!g) return;
    g.style.cursor = "default"; g.removeAttribute("role"); g.removeAttribute("tabindex");
    g.innerHTML = m === "sale"
      ? '<a href="' + PAGE + '" style="color:inherit;text-decoration:none">' + (extra ? "BOXING DAY EXTENDED · ONE MORE DAY" : "BOXING DAY · NOW ON TO DEC 27") + ' · 20% OFF SKI GEAR &amp; SKI CLOTHING · CODE ' + CODE + " →</a>"
      : "BOXING DAY SALE STARTS AT MIDNIGHT · 20% OFF SKI GEAR &amp; SKI CLOTHING · ONLINE ONLY";   /* no link until Dec 25 */
  }
  var bar = document.querySelector(".main-header__top-section");
  var msg = bar && bar.querySelector(".main-header__nav-grid > div");
  if (msg) {
    bar.style.background = "#000"; bar.style.color = NEON;
    setBar(mode);  }

  /* ── category pages for ski hardgoods + ski clothing: % tag and price after the code ── */
  if (mode === "sale" && /^\/(ski\/(skis|boots|bindings|poles)|clothing\/(mens|womens)-clothing\/skiing)(\/|$)/.test(path)) {
    var num = function (el) { return el ? parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0 : 0; };
    Array.prototype.forEach.call(document.querySelectorAll(".prod-card"), function (c) {
      var ins = c.querySelector(".prod-card__price"), del = c.querySelector(".prod-card__old-price");
      if (!ins || c.getAttribute("data-crx-bx")) return;
      var price = num(ins), was = Math.max(num(del), price);
      if (!price) return;
      c.setAttribute("data-crx-bx", "1");
      var pct = Math.round((1 - price * 0.8 / was) * 100);
      var b = c.querySelector(".prod-card__badge");
      if (!b) { b = document.createElement("span"); b.className = "prod-card__badge"; c.insertBefore(b, c.firstChild); }
      b.className += " crx-bx-badge"; b.textContent = "−" + pct + "%";
      ins.textContent = cad(price * 0.8); ins.style.cssText = "color:#A41314;font-weight:800";
      if (!del) { del = document.createElement("del"); del.className = "prod-card__old-price"; ins.parentNode.insertBefore(del, ins.nextSibling); ins.parentNode.insertBefore(document.createTextNode(" "), del); }
      del.textContent = cad(was);
      var w = document.createElement("span"); w.className = "crx-bx-w"; w.textContent = "with code " + CODE; del.parentNode.appendChild(w);
    });
  }

  /* ── product page, cart and cart drawer: remind people the code exists (display only, never touches checkout) ── */
  var ELIG = /^(ski\/(skis|boots|bindings|poles)|clothing\/(mens|womens)-clothing\/skiing)(\/|$)/;
  function eligible(p) {
    var c = p && p.categories, list = [];
    if (c) for (var k in c) list.push(String((c[k] && c[k].url) || c[k]).replace(/^https?:\/\/[^/]+\//, "").replace(/^\/+/, ""));
    return list.some(function (u) { return ELIG.test(u); });
  }
  if (mode === "sale") {
    var priceBox = document.querySelector(".product__price-wrapper");
    if (priceBox && /\.html$/.test(path)) {
      getJSON(location.pathname).then(function (d) {
        var p = d && d.product;
        if (!p || !eligible(p) || document.querySelector(".crx-bx-pp")) return;
        var price = +(p.price && p.price.price) || 0, old = +(p.price && p.price.price_old) || 0, was = old > price ? old : price;
        if (!price) return;
        var box = document.createElement("div"); box.className = "crx-bx-pp";
        box.innerHTML = '<span class="crx-bx-pp__t">−' + Math.round((1 - price * 0.8 / was) * 100) + "%</span>" +
          '<span class="crx-bx-pp__p">' + cad(price * 0.8) + " <del>" + cad(was) + "</del></span>" +
          '<button type="button" class="crx-bx-pp__c">COPY ' + CODE + "</button>" +
          '<span class="crx-bx-pp__n">Boxing Day price with code <b>' + CODE + "</b>. Enter it in your cart or at checkout. Online only, " + "until Sun Dec 27 at 11:59 pm ET" + ".</span>";
        priceBox.parentNode.insertBefore(box, priceBox.nextSibling);
        box.querySelector("button").addEventListener("click", function () { copyCode(this); });
      }).catch(function () {});
    }
    /* cart: only when something in it is ski hardgoods or ski clothing */
    var links = {};
    Array.prototype.forEach.call(document.querySelectorAll(".dr-cart__product a[href$='.html'], .gui-cart a[href$='.html']"), function (a) {
      links[a.getAttribute("href").replace(/^https?:\/\/[^/]+/, "").replace(/^\/?/, "/")] = 1;
    });
    var urls = Object.keys(links).slice(0, 12);
    if (urls.length) Promise.all(urls.map(function (u) { return getJSON(u).catch(function () { return null; }); })).then(function (all) {
      if (!all.some(function (d) { return d && eligible(d.product); })) return;
      var note = 'Ski gear in your cart is <b>20% off</b> with code <b>' + CODE + '</b>. Enter it in the discount code box or at checkout.';
      var form = document.getElementById("gui-form-discount");
      if (form && !document.querySelector(".crx-bx-ct--page")) {
        var c = document.createElement("div"); c.className = "crx-bx-ct crx-bx-ct--page";
        c.innerHTML = note + '<br><button type="button">FILL IN ' + CODE + "</button>";
        form.parentNode.insertBefore(c, form);
        c.querySelector("button").addEventListener("click", function () {
          var inp = document.getElementById("gui-form-code");
          if (inp) { inp.value = CODE; inp.focus(); }
          this.textContent = "NOW TAP APPLY";
        });
      }
      var dr = document.querySelector(".dr-cart .drawer__body a[href$='/checkout/']");
      if (dr && !document.querySelector(".crx-bx-ct--drawer")) {
        var n = document.createElement("div"); n.className = "crx-bx-ct crx-bx-ct--drawer";
        n.innerHTML = note + '<br><button type="button">COPY ' + CODE + "</button>";
        dr.parentNode.insertBefore(n, dr);
        n.querySelector("button").addEventListener("click", function () { copyCode(this); });
      }
    });
  }

  /* ── storage + nordic tiles: the ski tile shows the discount ── */
  Array.prototype.forEach.call(document.querySelectorAll(".crx-lrfs__tile"), function (t) {
    if (!/\/ski\//.test(t.getAttribute("href") || "")) return;
    var tg = t.querySelector(".crx-lrfs__tag"), ct = t.querySelector(".crx-lrfs__cta");
    if (tg) tg.textContent = mode === "sale" ? (extra ? "Extended · 20% off" : "Boxing Day · 20% off") : "20% off from Dec 25";
    if (ct && mode === "sale") { ct.textContent = "Shop the sale →"; t.setAttribute("href", PAGE + "#ski-hardgoods"); }
  });

  /* ── homepage ── */
  if (isHome && !document.querySelector("[data-crx-bx-hero]")) {
    var gg = document.querySelector(".crx-gg-hero"), winter = document.querySelector(".crx-bf-hero--winter");
    var anchor = gg || winter;
    if (!anchor) return;
    anchor.insertAdjacentHTML("beforebegin", banner(mode, true));
    var hero = document.querySelector("[data-crx-bx-hero]");
    wire(hero, true);
    if (winter) winter.style.display = "none";   /* the Boxing Day banner is the homepage hero from Dec 24 */
    if (gg) gg.style.display = "none";
    if (mode === "count") {                       /* door crashers stay on top, right under the banner */
      var dcc = document.querySelector(".crx-bf-homedc");
      if (dcc) hero.parentNode.insertBefore(dcc, hero.nextSibling);
    }
    if (mode === "sale") {
      hero.insertAdjacentHTML("afterend",
        '<div class="crx-bx crx-bx-wrap"><div class="crx-bx-tiles">' +
        '<a class="crx-bx-tile" href="' + PAGE + '#ski-hardgoods"><i>20% OFF</i><span><b>Ski hardgoods</b><em>Skis, boots, bindings, poles →</em></span></a>' +
        '<a class="crx-bx-tile" href="' + PAGE + '#ski-clothing"><i>20% OFF</i><span><b>Ski clothing</b><em>Jackets, tops, bottoms, base layers →</em></span></a>' +
        '</div><section class="crx-bx-sec">' + head("Best of Boxing Day", "bx-picks", PAGE, "See the sale →") + '<div class="crx-bx-grid crx-bx-grid--row" data-crx-bx-picks></div></section></div>');
      fillPicks(document.querySelector("[data-crx-bx-picks]"));
      /* door crashers stay, just under the picks */
      var dc = document.querySelector(".crx-bf-homedc"), wrap = document.querySelector("[data-crx-bx-picks]").closest(".crx-bx");
      if (dc && wrap) wrap.parentNode.insertBefore(dc, wrap.nextSibling);
    }
    return;
  }

  /* ── Boxing Day page ── */
  if (!mount) return;
  var intro = document.querySelector(".text-page__intro"); if (intro) intro.style.display = "none";
  var col = mount.closest(".text-page__content"); if (col) { col.style.maxWidth = "1376px"; col.style.paddingTop = "0"; }
  mount.innerHTML = banner(mode, false) +
    '<div class="crx-bx">' + '<div class="crx-bx-note"><div style="display:flex;flex-direction:column;gap:8px"><b>We\'re closed Dec 25 to 27</b><span>This sale is online only. We\'ll ship your order, or you can pick it up when we reopen on Mon Dec 28.</span></div></div>' + '<p class="crx-bx-fine">Code ' + CODE + " is valid online from Fri Dec 25 at 12:00 am to Sun Dec 27 at 11:59 pm, on ski hardgoods (skis, boots, bindings, poles) and ski clothing, including items already on sale. It isn't applied automatically: enter it at checkout. One code per order. Not valid on gift cards, service or in store.</p>" + '<section class="crx-bx-sec">' + head("Ski hardgoods", "ski-hardgoods", "/ski/", "Shop all ski →") + chips(HARD.chips) + '<div class="crx-bx-grid" data-crx-bx-hard></div></section>' +
    '<section class="crx-bx-sec">' + head("Ski clothing", "ski-clothing", "/clothing/mens-clothing/skiing/", "Shop all ski clothing →") + chips(CLOTH.chips) + '<div class="crx-bx-grid" data-crx-bx-cloth></div></section></div>';
  wire(mount.querySelector("[data-crx-bx-hero]"), false);
  fillFrom(mount.querySelector("[data-crx-bx-hard]"), HARD);
  fillFrom(mount.querySelector("[data-crx-bx-cloth]"), CLOTH);
  if (location.hash) setTimeout(function () { var e = document.getElementById(location.hash.slice(1)); if (e) e.scrollIntoView(); }, 600);
}
