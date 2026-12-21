// İlk boyamadan önce: kayıtlı temayı uygula, JS olduğunu işaretle, açılış daha önce görüldüyse atla.
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  try {
    var t = localStorage.getItem("tema");
    if (t === "acik" || t === "koyu") d.setAttribute("data-tema", t);
    if (sessionStorage.getItem("acilis")) d.classList.add("acilis-goruldu");
  } catch (e) {}
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) d.classList.add("az-hareket");
})();
