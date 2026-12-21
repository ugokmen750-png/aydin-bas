// İlk boyamadan önce: JS olduğunu işaretle, açılış daha önce görüldüyse atla.
// Site her açılışta koyu temayla başlar; tema seçimi bilerek hatırlanmaz.
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  d.setAttribute("data-tema", "koyu");
  try {
    if (sessionStorage.getItem("acilis")) d.classList.add("acilis-goruldu");
  } catch (e) {}
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) d.classList.add("az-hareket");
})();
