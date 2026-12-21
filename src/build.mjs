// node src/build.mjs → public/index.html + vendor/font kopyaları
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { site, linkler, muzikler, yapimlar, kareler, klipler, dersler, satilik, hakkinda } from "./data.mjs";

const KOK = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUB = join(KOK, "public");
const NM = join(KOK, "node_modules");

// ---------- kopyalar ----------
const kopya = [
  ["gsap/dist/gsap.min.js", "vendor/gsap.min.js"],
  ["gsap/dist/ScrollTrigger.min.js", "vendor/ScrollTrigger.min.js"],
  ["gsap/dist/Flip.min.js", "vendor/Flip.min.js"],
  ["gsap/dist/SplitText.min.js", "vendor/SplitText.min.js"],
  ["lenis/dist/lenis.min.js", "vendor/lenis.min.js"],
  ["@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2", "fonts/archivo-latin.woff2"],
  ["@fontsource-variable/archivo/files/archivo-latin-ext-standard-normal.woff2", "fonts/archivo-latin-ext.woff2"],
  ["@fontsource-variable/instrument-sans/files/instrument-sans-latin-standard-normal.woff2", "fonts/instrument-latin.woff2"],
  ["@fontsource-variable/instrument-sans/files/instrument-sans-latin-ext-standard-normal.woff2", "fonts/instrument-latin-ext.woff2"],
];
for (const [a, b] of kopya) {
  mkdirSync(dirname(join(PUB, b)), { recursive: true });
  copyFileSync(join(NM, a), join(PUB, b));
}
mkdirSync(join(PUB, "css"), { recursive: true });
mkdirSync(join(PUB, "js"), { recursive: true });
const surum = (f) => createHash("sha1").update(readFileSync(join(KOK, f))).digest("hex").slice(0, 8);
copyFileSync(join(KOK, "src/style.css"), join(PUB, "css/site.css"));
copyFileSync(join(KOK, "src/site.js"), join(PUB, "js/site.js"));
copyFileSync(join(KOK, "src/tema.js"), join(PUB, "js/tema.js"));

// ---------- yardımcılar ----------
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ikon = (ad, sinif = "ikon") => `<svg class="${sinif}" aria-hidden="true"><use href="#i-${ad}"/></svg>`;

// ---- kategori sayfaları ----
const sayfaSira = ["muzikleri", "yapim", "klipler", "dersler", "satilik", "sosyal"];
const sayfaAd = { ana: "Ana Sayfa", muzikleri: "Müzikleri", yapim: "Yapımında Yer Aldıkları", klipler: "Klipler", dersler: "Dersler", satilik: "Satılık Aletler", hakkimda: "Hakkımda", sosyal: "Sosyal Medya" };
const kategoriler = [
  { id: "muzikleri", img: "klip/lacin-1", alt: () => `${muzikler.length} yayın · kendi sesiyle` },
  { id: "yapim", img: "kapak/sayfa-39", alt: () => "Söz, beste, beat" },
  { id: "klipler", img: "klip/ozlemek-2", alt: () => "Klipler ve kareler" },
  { id: "dersler", img: "klip/kalp-4", alt: () => "Canlı ve online" },
  { id: "satilik", img: "klip/kalp-3", alt: () => "Denenmiş enstrümanlar" },
  { id: "hakkimda", img: "kapak/yonca", alt: () => "Hikâye ve zaman çizgisi" },
  { id: "sosyal", img: "klip/yaktim-2", alt: () => "Instagram ve YouTube" },
];
const sonraki = (id) => {
  const i = sayfaSira.indexOf(id);
  const s = sayfaSira[i + 1];
  const hedef = s || "ana";
  return `<a class="sonraki" href="#${hedef}" data-imlec="Git">
    <span class="sonraki__etiket">${s ? "Sıradaki bölüm" : "Başa dön"}</span>
    <span class="sonraki__ad">${esc(sayfaAd[hedef])}</span>
    <span class="sonraki__ok">${ikon("ok")}</span>
  </a>`;
};
const turAd = { album: "Albüm", ep: "EP", single: "Single" };
const dis = 'target="_blank" rel="noopener noreferrer"';

// Kapak + içinden çıkan plak
function plak({ href, kapak, alt, imlec = "Dinle", buyuk = false, kaynak = "Spotify" }) {
  return `<a class="plak${buyuk ? " plak--buyuk" : ""}" href="${esc(href)}" ${dis} data-imlec="${esc(imlec)}" aria-label="${esc(alt)} — ${esc(kaynak)}'da aç">
      <span class="plak__kol">
        <span class="plak__disk" aria-hidden="true">
          <span class="plak__yiv"></span>
          <img class="plak__etiket" src="${esc(kapak)}" alt="" loading="lazy" decoding="async">
          <span class="plak__delik"></span>
        </span>
        <img class="plak__kapak" src="${esc(kapak)}" alt="${esc(alt)} kapağı" loading="lazy" decoding="async" width="640" height="640">
        <span class="plak__rozet">${ikon(kaynak === "YouTube" ? "youtube" : "spotify")}<span>${esc(kaynak)}</span></span>
      </span>
    </a>`;
}

const sonYil = Math.max(...muzikler.map((m) => m.yil));
const muzikKart = (m) => `
  <article class="kart-muzik" data-tur="${m.tur}" data-enst="${m.enst ? 1 : 0}" data-flip-id="m-${esc(m.kapak)}">
    ${plak({ href: m.link, kapak: `img/kapak/${m.kapak}.webp`, alt: m.ad })}
    <div class="kart-muzik__bilgi">
      <h3>${esc(m.ad)}${m.alt ? ` <span class="ince">· ${esc(m.alt)}</span>` : ""}</h3>
      <p>${turAd[m.tur]} · ${m.yil}${m.parca.length > 1 ? ` · ${m.parca.length} parça` : ""}${m.ile ? ` · ${esc(m.ile)} ile` : ""}</p>
      ${m.yil === sonYil ? '<span class="etiket-yeni">Yeni</span>' : ""}
    </div>
  </article>`;

const yapimKart = (y) => {
  const spotify = !!y.spotify;
  return `
  <article class="kart-yapim">
    ${plak({ href: y.link, kapak: `img/${y.kapak}.webp`, alt: `${y.sanatci} — ${y.eser}`, imlec: spotify ? "Dinle" : "İzle", kaynak: spotify ? "Spotify" : "YouTube" })}
    <div class="kart-yapim__bilgi">
      <p class="kart-yapim__sanatci">${esc(y.sanatci)}</p>
      <h3>${esc(y.eser)}</h3>
      <ul class="roller">${y.rol.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      ${y.not ? `<p class="kart-yapim__not">${esc(y.not)}</p>` : ""}
      ${y.yil ? `<span class="kart-yapim__yil">${y.yil}</span>` : ""}
    </div>
  </article>`;
};

const dersKart = (d, i) => `
  <article class="kart-ders">
    <span class="kart-ders__no" aria-hidden="true">${ikon(d.ikon, "ikon ikon--buyuk")}</span>
    <h3>${esc(d.ad)}</h3>
    <p>${esc(d.metin)}</p>
    <div class="kart-ders__alt"><span class="seviye">${esc(d.seviye)}</span>
      <a class="ok-link" href="${linkler.dm}" ${dis} data-imlec="Yaz">Ders için yaz ${ikon("ok")}</a></div>
  </article>`;

const dersPanel = (anahtar, d) => `
  <div class="ders-panel" id="${anahtar === "canli" ? "canli-dersler" : "online-dersler"}" role="tabpanel" aria-labelledby="sekme-${anahtar}" data-panel="${anahtar}" ${anahtar === "online" ? "hidden" : ""}>
    <p class="ders-panel__ozet">${esc(d.ozet)}</p>
    ${anahtar === "canli"
      ? `<div class="ders-bilgi"><span class="ders-bilgi__ikon">${ikon("konum")}</span><span><small>Ders adresi</small><b>${esc(d.adres)}</b></span></div>`
      : `<div class="ders-bilgi"><span class="ders-bilgi__ikon">${ikon("telefon")}</span><span><small>İletişim</small><b>${esc(linkler.telefon)}</b></span>
        <span class="ders-bilgi__dugmeler"><a class="dugme dugme--kirmizi miknatis" href="${linkler.tel}">${ikon("telefon")}Ara</a><a class="dugme dugme--cizgi miknatis" href="${linkler.whatsapp}" ${dis}>${ikon("whatsapp")}WhatsApp'tan yaz</a></span></div>`}
    <div class="ders-izgara">${d.liste.map(dersKart).join("")}</div>
  </div>`;

const isimHarf = (s) => esc(s);

// ---------- SVG sprite ----------
const sprite = `<svg class="sprite" width="0" height="0" aria-hidden="true">
<symbol id="i-konum" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></g></symbol>
<symbol id="i-telefon" viewBox="0 0 24 24"><path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-whatsapp" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4.2 19.8l1.1-3.9A8.2 8.2 0 1 1 8.4 19l-4.2.8Z"/><path d="M9.2 8.6c.2 2.6 2.3 4.9 5.1 5.4l1-1.2-1.7-.9-.8.7a4 4 0 0 1-2-2l.7-.8-.8-1.8-1.5.6Z" stroke-width="1.4"/></g></symbol>
<symbol id="i-ok" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></symbol>
<symbol id="i-gunes" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></g></symbol>
<symbol id="i-ay" viewBox="0 0 24 24"><path d="M20 14.2A8 8 0 1 1 9.8 4a6.4 6.4 0 0 0 10.2 10.2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-kapat" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-asagi" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-spotify" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7 9.4c3.4-1 7.3-.7 10.2.9M7.6 12.4c2.8-.8 5.9-.5 8.3.8M8.2 15.2c2.2-.6 4.5-.4 6.4.6" fill="none" stroke="var(--zemin)" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="i-youtube" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="5" fill="currentColor"/><path d="M10 9v6l5-3z" fill="var(--zemin)"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></symbol>
<symbol id="i-apple" viewBox="0 0 24 24"><path d="M9 18V6.5l10-2v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="15.5" r="2.5" fill="currentColor"/></symbol>
<symbol id="i-piyano" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="7" width="26" height="18" rx="4"/><path d="M9.5 7v18M16 7v18M22.5 7v18"/></g><g fill="currentColor"><rect x="7.4" y="7" width="4" height="10" rx="1.4"/><rect x="13.9" y="7" width="4" height="10" rx="1.4"/><rect x="20.4" y="7" width="4" height="10" rx="1.4"/></g></symbol>
<symbol id="i-mikrofon" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="11" y="3" width="10" height="16" rx="5"/><path d="M7 15a9 9 0 0 0 18 0M16 24v5M11 29h10"/></g></symbol>
<symbol id="i-gitar" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 13.5 27 5M24.5 3.5l4 4"/><path d="M14.5 11.5c1.6-1.6 4.4-1.1 5 1 .4 1.4-.6 2.5-.1 3.7.6 1.6-.4 3.8-2.4 4.2-1.3.3-2 1.4-2.1 2.7-.4 3.5-4.9 5.4-8.1 2.2s-1.3-7.7 2.2-8.1c1.3-.1 2.4-.8 2.7-2.1.4-1.4.3-2.9 2.8-3.4Z"/><circle cx="12.5" cy="19.5" r="2"/></g></symbol>
<symbol id="i-hang" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="16" cy="17" rx="13" ry="8"/><ellipse cx="16" cy="14.5" rx="3.4" ry="2"/><ellipse cx="8.6" cy="16" rx="2.2" ry="1.3"/><ellipse cx="23.4" cy="16" rx="2.2" ry="1.3"/><ellipse cx="11" cy="20" rx="2.2" ry="1.3"/><ellipse cx="21" cy="20" rx="2.2" ry="1.3"/></g></symbol>
<symbol id="i-nota" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 24V7l14-3v17"/><path d="M12 12l14-3"/></g><ellipse cx="8.5" cy="24" rx="3.6" ry="2.8" fill="currentColor"/><ellipse cx="22.5" cy="21" rx="3.6" ry="2.8" fill="currentColor"/></symbol>
<symbol id="i-dalga" viewBox="0 0 32 32"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 14v4M9 10v12M14 6v20M19 11v10M24 8v16M28 14v4"/></g></symbol>
<symbol id="i-kulak" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 13a7 7 0 1 1 14 0c0 4-4 5-4 9a4 4 0 0 1-7.4 2"/><path d="M13 13a3 3 0 0 1 6 0c0 2-2 2.5-2 4"/></g></symbol>
<symbol id="i-kulaklik" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20v-4a11 11 0 0 1 22 0v4"/><rect x="4" y="18" width="6" height="9" rx="3"/><rect x="22" y="18" width="6" height="9" rx="3"/></g></symbol>
<symbol id="i-kalimba" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 6h18l2 20a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/><circle cx="16" cy="21" r="3"/><path d="M10 6v8M13 6v10M16 6v11M19 6v10M22 6v8"/></g></symbol>
<symbol id="i-ney" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 27 26 5"/><path d="M4.5 28.5 7 26M25 4l2.5 2.5"/></g><g fill="currentColor"><circle cx="12.5" cy="19.8" r="1.2"/><circle cx="15.5" cy="16.5" r="1.2"/><circle cx="18.5" cy="13.2" r="1.2"/></g></symbol>
</svg>`;

// ---------- sayfa ----------
const filtreler = [
  ["hepsi", "Tümü", muzikler.length],
  ["album", "Albümler", muzikler.filter((m) => m.tur === "album").length],
  ["ep", "EP", muzikler.filter((m) => m.tur === "ep").length],
  ["single", "Single", muzikler.filter((m) => m.tur === "single").length],
  ["enst", "Enstrümantal", muzikler.filter((m) => m.enst).length],
];

const seridAdlar = [...new Set(muzikler.map((m) => m.ad))];

const html = `<!doctype html>
<html lang="tr" data-tema="koyu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.ad)} — ${esc(site.unvan)}</title>
<meta name="description" content="${esc(site.aciklama)}">
<meta name="theme-color" content="#0b0b0c">
<link rel="canonical" href="${site.url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.ad)}">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${site.url}">
<meta property="og:title" content="${esc(site.ad)} — ${esc(site.unvan)}">
<meta property="og:description" content="Şarkıları, yapımında yer aldığı eserler, klipler, canlı ve online dersler. Bydin Sound ve Akustik Evim'in kurucusu.">
<meta property="og:image" content="${site.url}img/paylasim.jpg?v=${surum("public/img/paylasim.jpg")}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Aydın Baş — Laçın kapağı ve plak, kırmızı-siyah">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(site.ad)} — ${esc(site.unvan)}">
<meta name="twitter:description" content="Şarkılar, klipler, canlı ve online dersler.">
<meta name="twitter:image" content="${site.url}img/paylasim.jpg?v=${surum("public/img/paylasim.jpg")}">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/instrument-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="img/kapak/lacin.webp" as="image">
<link rel="stylesheet" href="css/site.css?v=${surum("src/style.css")}">
<script src="js/tema.js?v=${surum("src/tema.js")}"></script>
<script src="vendor/gsap.min.js" defer></script>
<script src="vendor/ScrollTrigger.min.js" defer></script>
<script src="vendor/Flip.min.js" defer></script>
<script src="vendor/SplitText.min.js" defer></script>
<script src="vendor/lenis.min.js" defer></script>
<script src="js/site.js?v=${surum("src/site.js")}" defer></script>
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: site.ad,
  description: site.aciklama,
  genre: ["Türkçe pop", "Akustik", "Enstrümantal"],
  sameAs: [linkler.spotify, linkler.youtube, linkler.instagram, linkler.apple],
})}</script>
</head>
<body>
${sprite}
<a class="atla" href="#icerik">İçeriğe geç</a>

<!-- Açılış: perde + plak -->
<div class="acilis" aria-hidden="true">
  <div class="perde perde--sol"></div>
  <div class="perde perde--sag"></div>
  <div class="acilis__orta">
    <div class="acilis__plak"><span class="acilis__etiket">AB</span></div>
    <p class="acilis__sayac"><span>0</span>%</p>
  </div>
</div>

<div class="imlec" aria-hidden="true"><span class="imlec__nokta"></span><span class="imlec__halka"><span class="imlec__yazi"></span></span></div>
<div class="desen" aria-hidden="true"></div>
<div class="gren" aria-hidden="true"></div>

<header class="ust">
  <nav class="menu" aria-label="Ana menü">
    <a class="menu__logo" href="#ana" aria-label="Aydın Baş — başa dön">
      <span class="menu__plak" aria-hidden="true"></span><span class="menu__ad">Aydın Baş</span>
    </a>
    <ul class="menu__liste">
      <li><a href="#muzikleri" data-bolum="muzikleri">Müzikleri</a></li>
      <li><a href="#yapim" data-bolum="yapim">Yapımında Yer Aldıkları</a></li>
      <li><a href="#klipler" data-bolum="klipler">Klipler</a></li>
      <li><a href="#dersler" data-bolum="dersler">Dersler</a></li>
      <li><a href="#satilik" data-bolum="satilik">Satılık Aletler</a></li>
      <li><a href="#hakkimda" data-bolum="hakkimda">Hakkımda</a></li>
    </ul>
    <span class="menu__isaret" aria-hidden="true"></span>
    <button class="tema-dugme" type="button" aria-label="Açık temaya geç" data-imlec="">
      ${ikon("gunes", "ikon tema-dugme__gunes")}${ikon("ay", "ikon tema-dugme__ay")}
    </button>
    <button class="menu__ac" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobil-menu">${ikon("menu")}</button>
  </nav>
</header>

<div class="mobil-menu" id="mobil-menu" hidden>
  <div class="mobil-menu__isik" aria-hidden="true"><span></span><span></span><span></span></div>
  <ul>
    <li><a href="#ana">Ana Sayfa</a></li>
    <li><a href="#muzikleri">Müzikleri</a></li>
    <li><a href="#yapim">Yapımında Yer Aldıkları</a></li>
    <li><a href="#klipler">Klipler</a></li>
    <li><a href="#dersler">Dersler</a></li>
    <li><a href="#satilik">Satılık Aletler</a></li>
    <li><a href="#hakkimda">Hakkımda</a></li>
    <li><a href="#sosyal">Sosyal Medya</a></li>
  </ul>
  <p class="mobil-menu__alt"><a href="${linkler.instagram}" ${dis}>Instagram</a><a href="${linkler.youtube}" ${dis}>YouTube</a><a href="${linkler.spotify}" ${dis}>Spotify</a></p>
  <button class="mobil-menu__kapat" type="button" aria-label="Menüyü kapat">${ikon("kapat")}</button>
</div>

<main id="icerik">

<div class="sayfa sayfa--ana" data-sayfa="ana">
<!-- ============ GİRİŞ ============ -->
<section class="giris" id="ana" aria-label="Giriş">
  <div class="giris__fon" aria-hidden="true">
    <img src="img/klip/lacin-2.webp" alt="" class="giris__fonresim">
  </div>
  <div class="giris__icerik">
    <p class="giris__ust"><span class="canli-nokta"></span>Yeni: <a href="${muzikler[0].link}" ${dis} data-imlec="Dinle">${esc(muzikler[0].ad)}</a> Spotify'da</p>
    <h1 class="giris__baslik"><span class="satir">Aydın</span><span class="satir satir--kirmizi">Baş</span></h1>
    <p class="giris__alt">Şarkı söylüyor, piyano ve hang drum çalıyor, başkalarının şarkılarına söz ve beat yazıyor. Bydin Sound ve Akustik Evim'in kurucusu; kendine “music designer” diyor.</p>
    <div class="giris__dugmeler">
      <a class="dugme dugme--kirmizi miknatis" href="#muzikleri">${ikon("play")}Şarkıları keşfet</a>
      <a class="dugme dugme--cizgi miknatis" href="#klipler">Klipleri izle</a>
    </div>
    <div class="eq" aria-hidden="true">${Array.from({ length: 28 }, () => "<span></span>").join("")}</div>
  </div>
  <div class="giris__sahne">
    <div class="giris__kart" data-egim>
      <div class="giris__disk" aria-hidden="true"><span class="plak__yiv"></span><img class="plak__etiket" src="img/kapak/lacin.webp" alt=""><span class="plak__delik"></span></div>
      <a class="giris__kapak" href="${muzikler.find((m) => m.ad === "Laçın").link}" ${dis} data-imlec="Dinle">
        <img src="img/kapak/lacin.webp" alt="Laçın kapağı — kırmızı perde önünde mikrofon başında Aydın Baş" width="640" height="640">
      </a>
      <p class="giris__kapak-yazi">Laçın · 2024</p>
    </div>
  </div>
  <a class="giris__asagi" href="#kategoriler" aria-label="Bölümlere in"><span></span></a>
</section>

<div class="serit" aria-hidden="true">
  <div class="serit__ic">${[...seridAdlar, ...seridAdlar].map((a) => `<span>${esc(a)}</span><i></i>`).join("")}</div>
</div>


<!-- ============ HAKKIMDA ============ -->
<section class="bolum" id="hakkimda" aria-labelledby="b-hakkimda">
  <div class="hakkinda">
    <div class="hakkinda__resim">
      <img src="img/kapak/yonca.webp" alt="Aydın Baş portresi, siyah beyaz" loading="lazy" width="640" height="640">
      <span class="hakkinda__damga">Seydişehir · 1987</span>
    </div>
    <div class="hakkinda__metin">
      <h2 class="baslik" id="b-hakkimda" data-bol>Hakkımda</h2>
      ${hakkinda.paragraflar.map((p) => `<p>${esc(p)}</p>`).join("")}
    </div>
  </div>
  <div class="sayilar">
    ${hakkinda.sayilar.map((s) => `<div class="sayi"><b><span data-sayac="${s.deger}">0</span>${esc(s.ek)}</b><span>${esc(s.etiket)}</span></div>`).join("")}
  </div>
  <ol class="zaman">
    <span class="zaman__cizgi" aria-hidden="true"><span></span></span>
    ${hakkinda.zaman.map((z) => `<li><b>${z.yil}</b><p>${esc(z.metin)}</p></li>`).join("")}
  </ol>
</section>

<!-- ============ KATEGORİLER ============ -->
<section class="bolum kategoriler" id="kategoriler" aria-labelledby="b-kat">
  <div class="bolum__bas">
    <div>
      <h2 class="baslik" id="b-kat" data-bol>Bölümler</h2>
      <p class="bolum__ozet">Şarkılar, yapımlar, klipler, dersler… Birini seç, sahne değişsin.</p>
    </div>
  </div>
  <ul class="kat-izgara">
    ${kategoriler.map((k, i) => `<li><a class="kat kat--${k.id}" href="#${k.id}" data-imlec="Git">
      <span class="kat__resim"><img src="img/${k.img}.webp" alt="" loading="lazy" decoding="async"></span>
      <span class="kat__no">${String(i + 1).padStart(2, "0")}</span>
      <span class="kat__yazi"><span class="kat__ad">${esc(sayfaAd[k.id])}</span><span class="kat__alt">${esc(k.alt())}</span></span>
      <span class="kat__ok">${ikon("ok")}</span>
    </a></li>`).join("")}
  </ul>
</section>
</div>

<!-- ============ MÜZİKLERİ ============ -->
<section class="bolum" id="muzikleri" data-sayfa="muzikleri" aria-labelledby="b-muzik">
  <div class="bolum__bas">
    <div>
      <h2 class="baslik" id="b-muzik" data-bol>Müzikleri</h2>
      <p class="bolum__ozet">Kendi adıyla çıkan ${muzikler.length} yayın. Kapağın üzerine gel, plak kılıfından çıksın; tıkla, Spotify'da çalsın.</p>
    </div>
    <div class="filtre" role="group" aria-label="Yayın türü">
      ${filtreler.map(([k, ad, n], i) => `<button type="button" class="filtre__dugme${i === 0 ? " aktif" : ""}" data-filtre="${k}" aria-pressed="${i === 0}">${ad}<sup>${n}</sup></button>`).join("")}
      <span class="filtre__isaret" aria-hidden="true"></span>
    </div>
  </div>
  <div class="muzik-izgara">${muzikler.map(muzikKart).join("")}</div>
  <div class="spotify-cerceve">
    <iframe title="Aydın Baş — Spotify'da en çok dinlenenler" data-src="https://open.spotify.com/embed/artist/3QEAbhuAmO1qJut3lAHkgK?utm_source=generator&theme=0" width="100%" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
  </div>
  ${sonraki("muzikleri")}
</section>

<!-- ============ KLİPLER ============ -->
<section class="bolum bolum--klip" id="klipler" data-sayfa="klipler" aria-labelledby="b-klip">
  <div class="bolum__bas">
    <div>
      <h2 class="baslik" id="b-klip" data-bol>Klipler</h2>
      <p class="bolum__ozet">Kırmızı perde, mor sis, spot ışıkları. Kliplerinden kareler; sürükle ya da oklarla gez.</p>
    </div>
    <div class="kare-oklar">
      <button type="button" class="kare-ok kare-ok--geri" data-yon="-1" aria-label="Önceki kareler">${ikon("ok")}</button>
      <button type="button" class="kare-ok" data-yon="1" aria-label="Sonraki kareler">${ikon("ok")}</button>
    </div>
  </div>
  <div class="kare-pin" data-lenis-prevent-horizontal tabindex="0" aria-label="Klip kareleri, yatay kaydırılır">
    <div class="kare-serit">
      ${kareler.map((k, i) => `<figure class="kare${i % 3 === 1 ? " kare--dik" : ""}">
        <button type="button" class="kare__dugme" data-yt="${k.yt}" data-imlec="İzle" aria-label="${esc(k.sarki)} klibini izle">
          <span class="kare__ic"><img src="img/klip/${k.src}.webp" alt="${esc(k.sarki)} klibinden bir kare" loading="lazy" decoding="async"></span>
        </button>
        <figcaption><b>${esc(k.sarki)}</b><span>${k.yil}</span></figcaption>
      </figure>`).join("")}
    </div>
  </div>
  <div class="klip-izgara">
    ${klipler.map((k) => `<button type="button" class="klip" data-yt="${k.yt}" data-imlec="İzle">
      <span class="klip__resim"><img src="img/yt/${k.yt}.webp" alt="" loading="lazy" decoding="async"><span class="klip__oynat">${ikon("play")}</span><span class="klip__sure">${k.sure}</span></span>
      <span class="klip__ad">${esc(k.ad)}</span><span class="klip__yil">${k.yil}</span>
    </button>`).join("")}
  </div>
  ${sonraki("klipler")}
</section>

<!-- ============ YAPIMINDA YER ALDIKLARI ============ -->
<section class="bolum bolum--ters" id="yapim" data-sayfa="yapim" aria-labelledby="b-yapim">
  <div class="ters-panel">
    <div class="bolum__bas">
      <div>
        <h2 class="baslik" id="b-yapim" data-bol>Yapımında Yer Aldıkları</h2>
        <p class="bolum__ozet">Başka seslere yazdığı sözler, besteler ve beat'ler. Künyeler klip açıklamalarından.</p>
      </div>
      <div class="rol-ozet" aria-label="Rol dağılımı">
        <span><b>${yapimlar.filter((y) => y.rol.includes("Söz")).length}</b> eserde söz</span>
        <span><b>${yapimlar.filter((y) => y.rol.some((r) => /Düzenleme|Aranje|Beat/.test(r))).length}</b> eserde beat / düzenleme</span>
      </div>
    </div>
    <div class="yapim-izgara">${yapimlar.map(yapimKart).join("")}</div>
  </div>
  ${sonraki("yapim")}
</section>

<!-- ============ DERSLER ============ -->
<section class="bolum" id="dersler" data-sayfa="dersler" aria-labelledby="b-ders">
  <div class="ders-giris">
    <div class="ders-giris__resim"><img src="img/klip/kalp-4.webp" alt="Aydın Baş stüdyoda klavye başında" loading="lazy"></div>
    <div>
      <h2 class="baslik" id="b-ders" data-bol>Dersler</h2>
      <p class="bolum__ozet">Akustik Evim'de birebir enstrüman, şan ve prodüksiyon dersleri. İster stüdyoya gel, ister ekranın başından katıl.</p>
      <div class="sekmeler" role="tablist" aria-label="Ders türü">
        <button type="button" role="tab" id="sekme-canli" class="sekme aktif" aria-selected="true" aria-controls="canli-dersler" data-sekme="canli">Canlı Dersler</button>
        <button type="button" role="tab" id="sekme-online" class="sekme" aria-selected="false" aria-controls="online-dersler" data-sekme="online" tabindex="-1">Online Dersler</button>
        <span class="sekmeler__isaret" aria-hidden="true"></span>
      </div>
    </div>
  </div>
  ${dersPanel("canli", dersler.canli)}
  ${dersPanel("online", dersler.online)}
  ${sonraki("dersler")}
</section>

<!-- ============ SATILIK ============ -->
<section class="bolum" id="satilik" data-sayfa="satilik" aria-labelledby="b-satilik">
  <div class="bolum__bas">
    <div>
      <h2 class="baslik" id="b-satilik" data-bol>Satılık Aletler</h2>
      <p class="bolum__ozet">Stüdyodan ve derslerden çıkan, denenmiş ve ayarı yapılmış enstrümanlar. Güncel ilan, fotoğraf ve fiyat için yazman yeterli.</p>
    </div>
    <a class="dugme dugme--cizgi miknatis" href="${linkler.dm}" ${dis}>${ikon("instagram")}Stok sor</a>
  </div>
  <div class="satilik-izgara">
    ${satilik.map((s) => `<article class="kart-alet" data-egim-kucuk>
      <span class="kart-alet__ikon">${ikon(s.ikon, "ikon ikon--dev")}</span>
      <h3>${esc(s.ad)}</h3>
      <p>${esc(s.metin)}</p>
      <a class="ok-link" href="${linkler.dm}" ${dis} data-imlec="Sor">Fiyat ve durum sor ${ikon("ok")}</a>
    </article>`).join("")}
  </div>
  ${sonraki("satilik")}
</section>


<!-- ============ SOSYAL ============ -->
<section class="bolum bolum--ters" id="sosyal" data-sayfa="sosyal" aria-labelledby="b-sosyal">
  <div class="ters-panel ters-panel--sosyal">
    <h2 class="baslik" id="b-sosyal" data-bol>Sosyal Medyalarım</h2>
    <div class="sosyal">
      <a class="sosyal__kart sosyal__kart--ig" href="${linkler.instagram}" ${dis} data-imlec="Takip et">
        <img src="img/klip/kalp-1.webp" alt="" loading="lazy">
        <span class="sosyal__ust">${ikon("instagram", "ikon ikon--buyuk")}<span>Instagram</span></span>
        <span class="sosyal__ad">@bydinbas</span>
        <span class="sosyal__alt">29,3 B takipçi · sahne arkası, stüdyo, yeni şarkılar</span>
        <span class="sosyal__ok">${ikon("ok")}</span>
      </a>
      <a class="sosyal__kart sosyal__kart--yt" href="${linkler.youtube}" ${dis} data-imlec="Abone ol">
        <img src="img/klip/yaktim-1.webp" alt="" loading="lazy">
        <span class="sosyal__ust">${ikon("youtube", "ikon ikon--buyuk")}<span>YouTube</span></span>
        <span class="sosyal__ad">Aydın Baş</span>
        <span class="sosyal__alt">90+ video · klipler, canlı kayıtlar, 1 saatlik hang drum</span>
        <span class="sosyal__ok">${ikon("ok")}</span>
      </a>
    </div>
    <ul class="sosyal__diger">
      <li><a href="${linkler.spotify}" ${dis}>${ikon("spotify")}Spotify</a></li>
      <li><a href="${linkler.apple}" ${dis}>${ikon("apple")}Apple Music</a></li>
      <li><a href="${linkler.akustikEvim}" ${dis}>${ikon("instagram")}Akustik Evim</a></li>
    </ul>
  </div>
  ${sonraki("sosyal")}
</section>

</main>

<div class="gecis" aria-hidden="true">
  <div class="gecis__perde gecis__perde--koyu"></div>
  <div class="gecis__perde gecis__perde--kirmizi"></div>
  <div class="gecis__orta"><span class="gecis__plak"></span><span class="gecis__ad"></span></div>
</div>

<footer class="alt">
  <p class="alt__dev" aria-label="Aydın Baş">${[..."AYDIN BAŞ"].map((h) => (h === " " ? '<span class="bosluk"> </span>' : `<span>${isimHarf(h)}</span>`)).join("")}</p>
  <div class="alt__satir">
    <span>© ${new Date().getFullYear()} Aydın Baş · Bydin Sound</span>
    <a href="${linkler.whatsapp}" ${dis}>İş birliği ve dersler için yaz</a>
    <a href="#ana" class="alt__yukari" data-yukari>Başa dön ${ikon("ok")}</a>
  </div>
</footer>

<button class="ilerleme" type="button" aria-label="Başa dön">
  <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" class="ilerleme__iz"/><circle cx="24" cy="24" r="21" class="ilerleme__dolu"/></svg>
  <span class="ilerleme__plak"></span>
</button>

<dialog class="izleyici" aria-label="Klip">
  <div class="izleyici__kutu"><div class="izleyici__oran"></div></div>
  <button class="izleyici__kapat" type="button" aria-label="Kapat">${ikon("kapat")}</button>
</dialog>

</body>
</html>
`;

writeFileSync(join(PUB, "index.html"), html);

// favicon: küçük kırmızı etiketli plak
writeFileSync(
  join(PUB, "img/favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0b0b0c"/><circle cx="32" cy="32" r="22" fill="none" stroke="#2a2a2e" stroke-width="2"/><circle cx="32" cy="32" r="12" fill="#e0101e"/><circle cx="32" cy="32" r="2.6" fill="#0b0b0c"/></svg>`
);
console.log("public/index.html yazıldı ·", muzikler.length, "yayın ·", yapimlar.length, "yapım");
