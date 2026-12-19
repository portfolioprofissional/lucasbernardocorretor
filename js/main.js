(function () {
  "use strict";
  var PHONE = "5585996164044"; // WhatsApp do Lucas: 55 + DDD + número
  var BASE = "Olá, Lucas! Vim pelo seu site e quero saber mais sobre a compra do meu imóvel. ";
  var link = function (m) {
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(BASE + (m || ""));
  };
  var chosen = "";
  var opts = document.querySelectorAll(".opt");
  var hint = document.getElementById("hint");
  opts.forEach(function (o) {
    o.addEventListener("click", function () {
      opts.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      o.setAttribute("aria-pressed", "true");
      chosen = o.getAttribute("data-msg");
      hint.textContent = "Pronto. Agora é só abrir a conversa.";
    });
  });
  document.getElementById("go").addEventListener("click", function () {
    if (!chosen) { hint.textContent = "Escolha uma faixa de renda para continuar."; return; }
    window.open(link(chosen), "_blank", "noopener");
  });
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = link(""); });
})();
