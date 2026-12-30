$(function () {
  const $menu = $(".main-nav");
  const $toggle = $(".menu-toggle");

  $toggle.on("click", function () {
    const isOpen = $menu.toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", isOpen ? "true" : "false");
    $(this).attr("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  $(".main-nav a").on("click", function () {
    $menu.removeClass("open");
    $toggle.attr("aria-expanded", "false").attr("aria-label", "Open navigation");
  });

  $("#year").text(new Date().getFullYear());

  // Smooth in-page navigation with a sticky-header offset.
  $('a[href^="#"]').on("click", function (event) {
    const target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 72 }, 450);
    }
  });
});