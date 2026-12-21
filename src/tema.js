// İlk boyamadan önce: JS olduğunu işaretle, açılış daha önce görüldüyse atla.
// Site her açılışta koyu temayla başlar; tema seçimi bilerek hatırlanmaz.
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  d.setAttribute("data-tema", "koyu");
  // Kategori sayfası: adres çubuğundaki #bölüm ilk boyamada gösterilir
  var h = (location.hash || "").slice(1);
  var sayfalar = ["muzikleri", "yapim", "klipler", "dersler", "satilik", "hakkimda", "sosyal"];
  if (h === "canli-dersler" || h === "online-dersler") h = "dersler";
  d.setAttribute("data-gorunum", sayfalar.indexOf(h) > -1 ? h : "ana");
  try {
    if (sessionStorage.getItem("acilis")) d.classList.add("acilis-goruldu");
  } catch (e) {}
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) d.classList.add("az-hareket");
})();
