/* Aydın Baş — etkileşim ve animasyonlar (GSAP + ScrollTrigger + Flip + SplitText + Lenis) */
(function () {
  "use strict";
  var d = document.documentElement;
  var az = d.classList.contains("az-hareket");
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var ince = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Kütüphaneler yüklenemezse içerik gizli kalmasın
  if (!window.gsap) { d.classList.remove("js"); d.classList.add("hazir"); return; }
  var gsap = window.gsap;
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText);
  gsap.defaults({ ease: "expo.out", duration: 1 });

  /* ---------------- yumuşak kaydırma ---------------- */
  var lenis = null;
  if (!az && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function git(hedef, hemen) {
    if (!hedef) return;
    if (lenis) lenis.scrollTo(hedef, { offset: -96, duration: hemen ? 0 : 1.5, immediate: !!hemen, force: true, easing: function (x) { return 1 - Math.pow(1 - x, 4); } });
    else hedef.scrollIntoView({ behavior: az || hemen ? "auto" : "smooth" });
  }

  /* ---------------- başlangıç durumları (boyamadan önce) ---------------- */
  var bolBasliklar = $$("[data-bol]");
  var girisHarfler = [];
  if (!az) {
    gsap.set(".menu", { xPercent: -115, opacity: 0 });
    gsap.set(".menu__logo, .menu__liste > li, .tema-dugme, .menu__ac", { x: -28, opacity: 0 });
    $$(".giris__baslik .satir").forEach(function (s) {
      var sp = new SplitText(s, { type: "chars", charsClass: "harf", mask: "chars" });
      girisHarfler = girisHarfler.concat(sp.chars);
    });
    gsap.set(".giris__baslik .satir", { opacity: 1 });
    gsap.set(girisHarfler, { yPercent: 115, rotate: 10 });
    gsap.set(".giris__ust, .giris__alt, .giris__dugmeler, .eq", { y: 26, opacity: 0 });
    gsap.set(".giris__kart", { opacity: 0, scale: 0.82, rotationY: -22, transformPerspective: 1200 });
    bolBasliklar.forEach(function (b) {
      var sp = new SplitText(b, { type: "lines", linesClass: "satir-bol", mask: "lines" });
      b._satirlar = sp.lines;
      gsap.set(b, { opacity: 1 });
    });
  }
  d.classList.add("hazir");

  /* ---------------- açılış: perde + plak ---------------- */
  var acilis = $(".acilis");
  var acilisVar = !az && acilis && getComputedStyle(acilis).display !== "none";

  function girisAnimasyonu() {
    if (az) return;
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(".menu", { xPercent: 0, opacity: 1, duration: 1.2 }, 0)
      .to(".menu__logo, .menu__liste > li, .tema-dugme, .menu__ac", { x: 0, opacity: 1, duration: 0.9, stagger: 0.055 }, 0.25)
      .to(girisHarfler, { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.045 }, 0.1)
      .to(".giris__kart", { opacity: 1, scale: 1, rotationY: 0, duration: 1.6 }, 0.2)
      .add(function () { $(".giris").classList.add("disk-cikti"); }, 0.7)
      .to(".giris__ust, .giris__alt, .giris__dugmeler, .eq", { y: 0, opacity: 1, duration: 1, stagger: 0.09 }, 0.45)
      .add(function () { menuIsaretGuncelle(); }, 0.9);
    return tl;
  }

  if (acilisVar) {
    if (lenis) lenis.stop();
    var sayac = $(".acilis__sayac span");
    var o = { v: 0 };
    var atla = false;
    var tl = gsap.timeline({
      onComplete: function () {
        acilis.style.display = "none";
        if (lenis) lenis.start();
        try { sessionStorage.setItem("acilis", "1"); } catch (e) {}
      },
    });
    tl.from(".acilis__orta", { scale: 0.6, opacity: 0, duration: 0.8 })
      .to(o, { v: 100, duration: 1.3, ease: "power2.inOut", onUpdate: function () { sayac.textContent = Math.round(o.v); } }, 0.1)
      .to(".acilis__orta", { scale: 0.4, opacity: 0, duration: 0.55, ease: "power3.in" }, ">-0.05")
      .to(".perde--sol", { xPercent: -104, duration: 1.3, ease: "expo.inOut" }, ">-0.15")
      .to(".perde--sag", { xPercent: 104, duration: 1.3, ease: "expo.inOut" }, "<")
      .add(girisAnimasyonu(), "<0.35")
      .add(function () { sahneKur(gorunen); }, "<");
    acilis.addEventListener("click", function () { if (!atla) { atla = true; tl.timeScale(4); } });
  } else {
    girisAnimasyonu();
  }

  /* ---------------- kategori sayfaları: #bölüm → kendi sayfası, perdeli geçiş ---------------- */
  var SAYFALAR = ["ana", "muzikleri", "yapim", "klipler", "dersler", "satilik", "sosyal"];
  var SAYFA_AD = { ana: "Aydın Baş", muzikleri: "Müzikleri", yapim: "Yapımında Yer Aldıkları", klipler: "Klipler", dersler: "Dersler", satilik: "Satılık Aletler", hakkimda: "Hakkımda", sosyal: "Sosyal Medya" };
  var ilkBaslik = document.title;
  function sayfaBul(hash) {
    var h = (hash || "").replace(/^#/, "");
    if (!h || h === "ana") return "ana";
    if (h === "canli-dersler" || h === "online-dersler") return "dersler";
    if (SAYFALAR.indexOf(h) > -1) return h;
    var el = document.getElementById(h);
    var s = el && el.closest("[data-sayfa]");
    return s ? s.getAttribute("data-sayfa") : "ana";
  }
  var gorunen = sayfaBul(location.hash);
  d.setAttribute("data-gorunum", gorunen);

  function basaDon(hemen) {
    if (lenis) lenis.scrollTo(0, { duration: hemen ? 0 : 1.5, immediate: !!hemen, force: true });
    else window.scrollTo({ top: 0, behavior: az || hemen ? "auto" : "smooth" });
  }

  var gecis = $(".gecis");
  var gecisAd = $(".gecis__ad");
  var gecisTl = null;

  function sayfaGoster(ad, hash) {
    d.setAttribute("data-gorunum", ad);
    gorunen = ad;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    ust.classList.remove("gizli");
    if (hash === "#online-dersler") sekmeSec("online", true);
    else if (hash === "#canli-dersler") sekmeSec("canli", true);
    menuAktif(ad);
    document.title = ad === "ana" ? ilkBaslik : SAYFA_AD[ad] + " — Aydın Baş";
    ScrollTrigger.refresh();
    filtreIsaret(); sekmeIsaret(); kareYenile();
    // sayfa içi bir yere işaret ediyorsa (ör. #kategoriler) oraya in
    var alt = hash && hash.length > 1 && SAYFALAR.indexOf(hash.slice(1)) < 0 && !/dersler$/.test(hash) ? $(hash) : null;
    if (alt) git(alt, true);
    // ekran okuyucu ve klavye için odak yeni sayfanın başlığına
    var kok = $('[data-sayfa="' + ad + '"]');
    var bas = kok && $("h1, h2", kok);
    if (bas) { bas.setAttribute("tabindex", "-1"); bas.focus({ preventScroll: true }); }
  }

  function sayfaGec(ad, hash) {
    if (gecisTl) gecisTl.progress(1);
    if (az || !gecis) { sahneSok(); sayfaGoster(ad, hash); sahneKur(ad); return; }
    gecisAd.innerHTML = "";
    SAYFA_AD[ad].split(" ").forEach(function (k, i) {
      var sp = document.createElement("span");
      sp.textContent = (i ? "\u00a0" : "") + k;
      gecisAd.appendChild(sp);
    });
    var kelimeler = $$("span", gecisAd);
    if (lenis) lenis.stop();
    gecis.classList.add("aktif");
    gecisTl = gsap.timeline({ defaults: { ease: "expo.inOut" }, onComplete: function () { gecis.classList.remove("aktif"); gsap.set(gecis, { visibility: "hidden" }); if (lenis) lenis.start(); gecisTl = null; } });
    gecisTl.set(gecis, { visibility: "visible" })
      .fromTo(".gecis__perde--koyu", { clipPath: "inset(100% 0% 0% 0% round 60vw 60vw 0vw 0vw)" }, { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)", duration: 0.62 }, 0)
      .fromTo(".gecis__perde--kirmizi", { clipPath: "inset(100% 0% 0% 0% round 60vw 60vw 0vw 0vw)" }, { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)", duration: 0.62 }, 0.08)
      .fromTo(".gecis__plak", { opacity: 0, scale: 0.4, rotate: -120 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: "back.out(1.6)" }, 0.34)
      .fromTo(kelimeler, { yPercent: 110 }, { yPercent: 0, duration: 0.6, stagger: 0.06, ease: "expo.out" }, 0.4)
      .add(function () { sahneSok(); sayfaGoster(ad, hash); }, 0.78)
      .add(function () { sahneKur(ad); }, 1.0)
      .to(kelimeler, { yPercent: -110, duration: 0.42, stagger: 0.04, ease: "power3.in" }, 0.98)
      .to(".gecis__plak", { opacity: 0, scale: 0.6, duration: 0.4, ease: "power3.in" }, 1.0)
      .to(".gecis__perde--kirmizi", { clipPath: "inset(0% 0% 100% 0% round 0vw 0vw 60vw 60vw)", duration: 0.7 }, 1.12)
      .to(".gecis__perde--koyu", { clipPath: "inset(0% 0% 100% 0% round 0vw 0vw 60vw 60vw)", duration: 0.7 }, 1.2);
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    if (id === "#") return;
    e.preventDefault();
    mobilKapat();
    acilirKapat();
    if (a.hasAttribute("data-yukari")) { basaDon(); return; }
    var ad = sayfaBul(id);
    if (ad === gorunen) {
      if (a.dataset.sekme) sekmeSec(a.dataset.sekme);
      var hedef = SAYFALAR.indexOf(id.slice(1)) > -1 || a.dataset.sekme ? null : $(id);
      if (hedef) git(hedef); else basaDon();
      history.replaceState(null, "", ad === "ana" && !hedef ? location.pathname + location.search : id);
      return;
    }
    history.pushState(null, "", ad === "ana" && id === "#ana" ? location.pathname + location.search : id);
    sayfaGec(ad, id);
  });
  window.addEventListener("popstate", function () {
    var ad = sayfaBul(location.hash);
    if (ad !== gorunen) sayfaGec(ad, location.hash);
  });

  /* ---------------- menü: gizle/göster, aktif bölüm işareti ---------------- */
  var ust = $(".ust");
  var menu = $(".menu");
  var isaret = $(".menu__isaret");
  var aktifLink = null;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: function (self) {
      var y = self.scroll();
      var acik = $(".acilir.acik");
      if (self.direction === 1 && y > 320 && !acik) ust.classList.add("gizli");
      else if (self.direction === -1) ust.classList.remove("gizli");
      if (y < 100) ust.classList.remove("gizli");
    },
  });
  function menuIsaretGuncelle() {
    if (!aktifLink || !isaret || getComputedStyle(isaret).display === "none") { if (isaret) isaret.style.opacity = 0; return; }
    var m = menu.getBoundingClientRect();
    var r = aktifLink.getBoundingClientRect();
    isaret.style.translate = (r.left - m.left + r.width / 2 - 3) + "px 0";
    isaret.style.opacity = 1;
  }
  // Menüde açık olan kategori işaretlenir (kaydırmaya göre değil, sayfaya göre)
  function menuAktif(ad) {
    $$(".menu .aktif").forEach(function (x) { x.classList.remove("aktif"); });
    aktifLink = $('.menu [data-bolum="' + ad + '"]');
    if (aktifLink) aktifLink.classList.add("aktif");
    $$('.menu a[href^="#"], .mobil-menu ul a').forEach(function (a) {
      var h = a.getAttribute("href");
      if (sayfaBul(h) === ad && !(ad === "ana" && h !== "#ana")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    menuIsaretGuncelle();
  }
  menuAktif(gorunen);
  window.addEventListener("resize", function () { menuIsaretGuncelle(); filtreIsaret(); sekmeIsaret(); });

  /* ---------------- Dersler açılır menüsü ---------------- */
  var acilir = $(".acilir");
  var acilirDugme = $(".acilir__dugme");
  var acilirZaman;
  function acilirAc() { clearTimeout(acilirZaman); acilir.classList.add("acik"); acilirDugme.setAttribute("aria-expanded", "true"); }
  function acilirKapat() { clearTimeout(acilirZaman); if (!acilir) return; acilir.classList.remove("acik"); acilirDugme.setAttribute("aria-expanded", "false"); }
  if (acilir) {
    acilirDugme.addEventListener("click", function () { acilir.classList.contains("acik") ? acilirKapat() : acilirAc(); });
    if (ince) {
      acilir.addEventListener("mouseenter", acilirAc);
      acilir.addEventListener("mouseleave", function () { acilirZaman = setTimeout(acilirKapat, 180); });
    }
    document.addEventListener("click", function (e) { if (!acilir.contains(e.target)) acilirKapat(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { acilirKapat(); mobilKapat(); } });
  }

  /* ---------------- mobil menü ---------------- */
  var mobil = $(".mobil-menu");
  var mobilDugme = $(".menu__ac");
  function mobilAc() {
    mobil.hidden = false;
    mobilDugme.setAttribute("aria-expanded", "true");
    if (lenis) lenis.stop();
    if (!az) {
      gsap.fromTo(mobil, { clipPath: "inset(0 100% 0 0 round 0 40px 40px 0)" }, { clipPath: "inset(0 0% 0 0 round 0 0px 0px 0)", duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo($$("li", mobil), { x: -70, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.05, duration: 0.9, delay: 0.25 });
    }
    $("a", mobil).focus();
  }
  function mobilKapat() {
    if (!mobil || mobil.hidden) return;
    mobilDugme.setAttribute("aria-expanded", "false");
    if (lenis) lenis.start();
    if (az) { mobil.hidden = true; return; }
    gsap.to(mobil, { clipPath: "inset(0 0 0 100% round 40px 0 0 40px)", duration: 0.6, ease: "expo.inOut", onComplete: function () { mobil.hidden = true; } });
  }
  if (mobilDugme) {
    mobilDugme.addEventListener("click", mobilAc);
    $(".mobil-menu__kapat").addEventListener("click", mobilKapat);
  }

  /* ---------------- tema: dairesel geçiş ---------------- */
  var temaDugme = $(".tema-dugme");
  var metaRenk = $('meta[name="theme-color"]');
  function temaEtiket() {
    var acik = d.getAttribute("data-tema") === "acik";
    temaDugme.setAttribute("aria-label", acik ? "Koyu temaya geç" : "Açık temaya geç");
    metaRenk.setAttribute("content", acik ? "#f6f3ee" : "#0b0b0c");
  }
  temaEtiket();
  temaDugme.addEventListener("click", function (e) {
    var yeni = d.getAttribute("data-tema") === "acik" ? "koyu" : "acik";
    var uygula = function () {
      d.setAttribute("data-tema", yeni);
      temaEtiket();
    };
    if (!document.startViewTransition || az) { uygula(); return; }
    var r = temaDugme.getBoundingClientRect();
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var yaricap = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    d.classList.add("tema-gecis");
    var vt = document.startViewTransition(uygula);
    vt.ready.then(function () {
      d.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + yaricap + "px at " + x + "px " + y + "px)"] },
        { duration: 900, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
    vt.finished.then(function () { d.classList.remove("tema-gecis"); });
  });

  /* ---------------- özel imleç ---------------- */
  if (ince && !az) {
    var imlec = $(".imlec");
    var nokta = $(".imlec__nokta"), halka = $(".imlec__halka"), yazi = $(".imlec__yazi");
    var nx = gsap.quickTo(nokta, "x", { duration: 0.12, ease: "power3" }), ny = gsap.quickTo(nokta, "y", { duration: 0.12, ease: "power3" });
    var hx = gsap.quickTo(halka, "x", { duration: 0.5, ease: "power3" }), hy = gsap.quickTo(halka, "y", { duration: 0.5, ease: "power3" });
    window.addEventListener("pointermove", function (e) { nx(e.clientX); ny(e.clientY); hx(e.clientX); hy(e.clientY); }, { passive: true });
    document.addEventListener("pointerover", function (e) {
      var t = e.target.closest("[data-imlec], a, button");
      imlec.classList.remove("etiketli", "uzerinde");
      if (!t) return;
      var etiket = t.getAttribute("data-imlec");
      if (etiket) { yazi.textContent = etiket; imlec.classList.add("etiketli"); }
      else imlec.classList.add("uzerinde");
    });
    document.addEventListener("pointerleave", function () { gsap.to([nokta, halka], { opacity: 0, duration: 0.2 }); });
    document.addEventListener("pointerenter", function () { gsap.to([nokta, halka], { opacity: 1, duration: 0.2 }); });
  }

  /* ---------------- mıknatıslı düğmeler ---------------- */
  if (ince && !az) {
    $$(".miknatis").forEach(function (el) {
      var mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" }), my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.32);
        my((e.clientY - r.top - r.height / 2) * 0.42);
      });
      el.addEventListener("pointerleave", function () { gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, .35)" }); });
    });
  }

  /* ---------------- giriş: 3B eğim + kaydırma paralaksı ---------------- */
  if (!az) {
    var kart = $("[data-egim]");
    if (kart && ince) {
      var rx = gsap.quickTo(kart, "rotationX", { duration: 0.9, ease: "power3" }), ry = gsap.quickTo(kart, "rotationY", { duration: 0.9, ease: "power3" });
      $(".giris").addEventListener("pointermove", function (e) {
        var px = e.clientX / innerWidth - 0.5, py = e.clientY / innerHeight - 0.5;
        ry(px * 18); rx(-py * 14);
      });
      $(".giris").addEventListener("pointerleave", function () { rx(0); ry(0); });
    }
  }

  /* ---------------- şarkı şeridi: kaydırma hızına göre hızlanır, yön değiştirir ---------------- */
  if (!az) {
    var serit = gsap.to(".serit__ic", { xPercent: -50, repeat: -1, ease: "none", duration: 60 });
    var yon = 1;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: function (self) {
        yon = self.direction;
        var hiz = Math.min(Math.abs(self.getVelocity()) / 250, 6);
        gsap.to(serit, { timeScale: yon * (1 + hiz), duration: 0.25, overwrite: true, onComplete: function () { gsap.to(serit, { timeScale: yon, duration: 1.2 }); } });
      },
    });
  }

  /* ---------------- klip kareleri: kendi içinde yatay kayan şerit (sayfayı kilitlemez) ---------------- */
  var pin = $(".kare-pin");
  var kareYenile = function () {};
  if (pin) {
    var oklar = $$(".kare-ok");
    var okDurum = function () {
      var son = pin.scrollWidth - pin.clientWidth - 4;
      oklar.forEach(function (o) { o.disabled = o.dataset.yon === "-1" ? pin.scrollLeft <= 4 : pin.scrollLeft >= son; });
    };
    var kareGenislik = function () { var k = $(".kare", pin); return k ? k.getBoundingClientRect().width + 24 : 400; };
    oklar.forEach(function (o) {
      o.addEventListener("click", function () { pin.scrollBy({ left: +o.dataset.yon * kareGenislik(), behavior: az ? "auto" : "smooth" }); });
    });
    pin.addEventListener("scroll", okDurum, { passive: true });
    window.addEventListener("resize", okDurum);
    okDurum();

    // Fareyle sürükleyerek gezme (dokunmatikte tarayıcının kendi kaydırması çalışır)
    var surukle = null;
    pin.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      surukle = { x: e.clientX, sol: pin.scrollLeft, hareket: false, hiz: 0, sonX: e.clientX };
    });
    window.addEventListener("pointermove", function (e) {
      if (!surukle) return;
      var dx = e.clientX - surukle.x;
      if (!surukle.hareket && Math.abs(dx) > 6) { surukle.hareket = true; pin.classList.add("surukleniyor"); }
      if (surukle.hareket) {
        surukle.hiz = e.clientX - surukle.sonX; surukle.sonX = e.clientX;
        pin.scrollLeft = surukle.sol - dx;
      }
    });
    window.addEventListener("pointerup", function () {
      if (!surukle) return;
      var s = surukle; surukle = null;
      if (!s.hareket) return;
      if (az) { pin.classList.remove("surukleniyor"); return; }
      gsap.to(pin, { scrollLeft: pin.scrollLeft - s.hiz * 14, duration: 0.9, ease: "power3.out", onComplete: function () { pin.classList.remove("surukleniyor"); } });
    });

    kareYenile = function () { okDurum(); if (paralaks) paralaks(); };
    var paralaks = null;
    if (!az) {
      // Kare görüntülerinde yatay kaydırmaya bağlı hafif paralaks
      paralaks = function () {
        var g = innerWidth;
        $$(".kare__ic img", pin).forEach(function (img) {
          var r = img.parentNode.getBoundingClientRect();
          var p = (r.left + r.width / 2) / g - 0.5;
          img.style.transform = "translateX(" + (-p * 7).toFixed(2) + "%)";
        });
      };
      pin.addEventListener("scroll", function () { requestAnimationFrame(paralaks); }, { passive: true });
      paralaks();
    }
  }

  /* ---------------- filtre (GSAP Flip) ---------------- */
  var filtre = $(".filtre");
  var filtreIsaretEl = $(".filtre__isaret");
  function filtreIsaret() {
    if (!filtre) return;
    var a = $(".filtre__dugme.aktif", filtre);
    var f = filtre.getBoundingClientRect(), r = a.getBoundingClientRect();
    filtreIsaretEl.style.width = r.width + "px";
    filtreIsaretEl.style.height = r.height + "px";
    filtreIsaretEl.style.translate = (r.left - f.left - 1) + "px " + (r.top - f.top - 1) + "px";
  }
  if (filtre) {
    filtreIsaret();
    document.fonts && document.fonts.ready.then(filtreIsaret);
    var kartlar = $$(".kart-muzik");
    $$(".filtre__dugme", filtre).forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.classList.contains("aktif")) return;
        $$(".filtre__dugme", filtre).forEach(function (x) { x.classList.remove("aktif"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("aktif"); b.setAttribute("aria-pressed", "true");
        filtreIsaret();
        var f = b.dataset.filtre;
        var durum = Flip.getState(kartlar);
        kartlar.forEach(function (k) {
          var goster = f === "hepsi" || (f === "enst" ? k.dataset.enst === "1" : k.dataset.tur === f);
          k.classList.toggle("gizli", !goster);
          if (goster) gsap.set(k, { opacity: 1, y: 0, scale: 1 });
        });
        if (az) { ScrollTrigger.refresh(); return; }
        Flip.from(durum, {
          duration: 0.8, ease: "power3.inOut", scale: true, absolute: true, stagger: 0.02,
          onEnter: function (el) { return gsap.fromTo(el, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.25 }); },
          onLeave: function (el) { return gsap.to(el, { opacity: 0, scale: 0.7, duration: 0.4 }); },
          onComplete: function () { ScrollTrigger.refresh(); },
        });
      });
    });
  }

  /* ---------------- ders sekmeleri ---------------- */
  var sekmeIsaretEl = $(".sekmeler__isaret");
  function sekmeIsaret() {
    var a = $(".sekme.aktif");
    if (!a || !sekmeIsaretEl) return;
    sekmeIsaretEl.style.width = a.offsetWidth + "px";
    sekmeIsaretEl.style.translate = a.offsetLeft + "px 0";
  }
  function sekmeSec(ad, sessiz) {
    var yeni = $('.ders-panel[data-panel="' + ad + '"]');
    var eski = $(".ders-panel:not([hidden])");
    $$(".sekme").forEach(function (s) {
      var bu = s.dataset.sekme === ad;
      s.classList.toggle("aktif", bu);
      s.setAttribute("aria-selected", bu ? "true" : "false");
      s.tabIndex = bu ? 0 : -1;
    });
    sekmeIsaret();
    if (!yeni || yeni === eski) return;
    var goster = function () {
      if (eski) eski.hidden = true;
      yeni.hidden = false;
      var k = $$(".kart-ders", yeni);
      if (az) { gsap.set(k, { opacity: 1, y: 0, scale: 1 }); }
      else gsap.fromTo(k, { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.9, overwrite: true, clearProps: "opacity,transform,translate,rotate,scale" });
      gsap.fromTo($(".ders-panel__ozet", yeni), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: az ? 0 : 0.8 });
      ScrollTrigger.refresh();
    };
    if (eski && !az && !sessiz) gsap.to($$(".kart-ders", eski), { opacity: 0, y: -20, stagger: 0.03, duration: 0.3, ease: "power2.in", onComplete: goster });
    else goster();
  }
  $$(".sekme").forEach(function (s) {
    s.addEventListener("click", function () { sekmeSec(s.dataset.sekme); });
    s.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var diger = $('.sekme:not([data-sekme="' + s.dataset.sekme + '"])');
      sekmeSec(diger.dataset.sekme); diger.focus();
    });
  });
  sekmeIsaret();
  document.fonts && document.fonts.ready.then(sekmeIsaret);
  if (location.hash === "#online-dersler") sekmeSec("online", true);

  /* ---------------- satılık kartları: hafif eğim ---------------- */
  if (ince && !az) {
    $$("[data-egim-kucuk]").forEach(function (k) {
      var rx = gsap.quickTo(k, "rotationX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(k, "rotationY", { duration: 0.6, ease: "power3" });
      gsap.set(k, { transformPerspective: 900 });
      k.addEventListener("pointermove", function (e) {
        var r = k.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
      });
      k.addEventListener("pointerleave", function () { rx(0); ry(0); });
    });
  }

  /* ---------------- alt bilgi: dev isim harf harf ---------------- */
  if (!az) {
    gsap.from(".alt__dev span", { yPercent: 100, opacity: 0, rotate: 8, stagger: 0.05, duration: 1.2, clearProps: "opacity,transform,translate,rotate,scale", scrollTrigger: { trigger: ".alt", start: "top 85%" } });
  }

  /* ---------------- ilerleme halkası / başa dön ---------------- */
  var ilerleme = $(".ilerleme");
  var dolu = $(".ilerleme__dolu");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: function (self) {
      dolu.style.strokeDashoffset = 132 * (1 - self.progress);
      ilerleme.classList.toggle("gorunur", self.scroll() > 700);
    },
  });
  ilerleme.addEventListener("click", function () { basaDon(); });

  /* ---------------- Spotify: görünür olunca yükle ---------------- */
  var sf = $(".spotify-cerceve iframe");
  if (sf && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (g) {
      if (g[0].isIntersecting) { sf.src = sf.dataset.src; io.disconnect(); }
    }, { rootMargin: "600px" });
    io.observe(sf);
  } else if (sf) sf.src = sf.dataset.src;

  /* ---------------- klip izleyici ---------------- */
  var izleyici = $(".izleyici");
  var oran = $(".izleyici__oran");
  function klipAc(id) {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&modestbranding=1";
    f.title = "Aydın Baş — klip";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    oran.replaceChildren(f);
    izleyici.showModal();
    if (lenis) lenis.stop();
  }
  function klipKapat() { izleyici.close(); }
  izleyici.addEventListener("close", function () { oran.replaceChildren(); if (lenis) lenis.start(); });
  izleyici.addEventListener("click", function (e) { if (e.target === izleyici) klipKapat(); });
  $(".izleyici__kapat").addEventListener("click", klipKapat);
  $$("[data-yt]").forEach(function (b) { b.addEventListener("click", function () { klipAc(b.dataset.yt); }); });

  /* ---------------- sahne: açılan sayfanın animasyonları (her girişte yeniden kurulur) ---------------- */
  var sahne = null;
  function sahneSok() { if (sahne) { sahne.revert(); sahne = null; } }
  function topluBelir(kok, secici, ek) {
    var el = $$(secici, kok).filter(function (x) { return !x.closest("[hidden]"); });
    if (!el.length) return;
    gsap.set(el, Object.assign({ opacity: 0, y: 50, scale: 0.96 }, ek || {}));
    ScrollTrigger.batch(el, {
      start: "top 92%", once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 1, stagger: 0.07, overwrite: true, clearProps: "opacity,transform,translate,rotate,scale" }); },
    });
  }
  function sahneKur(ad) {
    sahneSok();
    var kok = $('[data-sayfa="' + ad + '"]');
    if (!kok) return;
    // sayaçlar: hareket azaltılmışsa doğrudan son değer
    $$("[data-sayac]", kok).forEach(function (s) { s.textContent = az ? s.dataset.sayac : "0"; });
    if (az) return;
    sahne = gsap.context(function () {
      if (ad === "ana") {
        var gTetik = { trigger: ".giris", start: "top top", end: "bottom top", scrub: true };
        gsap.to(".giris__fonresim", { yPercent: 14, scale: 1.08, ease: "none", scrollTrigger: gTetik });
        gsap.to(".giris__icerik", { y: -90, opacity: 0.15, ease: "none", scrollTrigger: gTetik });
        gsap.to(".giris__sahne", { y: -150, rotate: -5, ease: "none", scrollTrigger: gTetik });
        topluBelir(kok, ".kat-izgara li", { y: 70 });
      }

      // bölüm başlıkları satır satır yükselir, özet ardından gelir
      $$("[data-bol]", kok).forEach(function (b) {
        if (!b._satirlar) return;
        gsap.fromTo(b._satirlar, { yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.1, scrollTrigger: { trigger: b, start: "top 88%" } });
        var ozet = b.parentElement && $(".bolum__ozet", b.parentElement);
        if (ozet) gsap.from(ozet, { y: 24, opacity: 0, duration: 1, delay: 0.15, scrollTrigger: { trigger: b, start: "top 88%" } });
      });

      topluBelir(kok, ".kart-muzik");
      topluBelir(kok, ".kart-yapim", { rotate: -2 });
      topluBelir(kok, ".klip");
      topluBelir(kok, ".kart-ders");
      topluBelir(kok, ".kart-alet");
      topluBelir(kok, ".sayi");
      topluBelir(kok, ".sosyal__kart", { y: 90 });
      topluBelir(kok, ".sosyal__diger li");
      topluBelir(kok, ".rol-ozet span");
      topluBelir(kok, ".sonraki", { y: 40, scale: 1 });

      // görsel açılışları (yuvarlak köşeli maske)
      $$(".ders-giris__resim, .hakkinda__resim", kok).forEach(function (k) {
        var img = $("img", k);
        gsap.fromTo(k, { clipPath: "inset(14% 10% 14% 10% round 60px)" }, { clipPath: "inset(0% 0% 0% 0% round 44px)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: k, start: "top 85%" } });
        gsap.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: k, start: "top 85%" } });
      });
      if (ad === "dersler") gsap.fromTo(".ders-giris__resim img", { yPercent: -8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".ders-giris", start: "top bottom", end: "bottom top", scrub: true } });

      // klip kareleri yandan süzülerek gelir
      var kareler = $$(".kare", kok);
      if (kareler.length) gsap.from(kareler, { x: 120, opacity: 0, duration: 1.2, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: { trigger: ".kare-pin", start: "top 85%" } });

      // sayaçlar
      $$("[data-sayac]", kok).forEach(function (s) {
        var o = { v: 0 };
        ScrollTrigger.create({
          trigger: s, start: "top 90%", once: true,
          onEnter: function () { gsap.to(o, { v: +s.dataset.sayac, duration: 2.2, ease: "power2.out", onUpdate: function () { s.textContent = Math.round(o.v); } }); },
        });
      });

      // zaman çizgisi
      if ($(".zaman", kok)) {
        gsap.to(".zaman__cizgi span", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".zaman", start: "top 70%", end: "bottom 60%", scrub: true } });
        $$(".zaman li", kok).forEach(function (li) {
          gsap.from(li, { x: -30, opacity: 0, duration: 0.9, scrollTrigger: { trigger: li, start: "top 85%" } });
        });
      }
    }, kok);
  }

  /* ---------------- yerleşim tazele + ilk sayfa ---------------- */
  window.addEventListener("load", function () { ScrollTrigger.refresh(); menuIsaretGuncelle(); filtreIsaret(); kareYenile(); });
  if (!acilisVar) sahneKur(gorunen);
  if (gorunen !== "ana") document.title = SAYFA_AD[gorunen] + " — Aydın Baş";
  // ana sayfa içi bir yere (ör. #kategoriler) doğrudan gelindiyse oraya in
  var ilkHedef = location.hash.length > 1 && SAYFALAR.indexOf(location.hash.slice(1)) < 0 && !/dersler$/.test(location.hash) ? $(location.hash) : null;
  if (ilkHedef && !acilisVar) setTimeout(function () { git(ilkHedef, true); }, 60);
})();
