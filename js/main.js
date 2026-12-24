(function () {
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
      });
    });
  }

  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      note.hidden = false;
      form.reset();
    });
  }
})();
