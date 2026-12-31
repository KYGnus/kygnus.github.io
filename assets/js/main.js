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

// Software popups
(() => {
  // Text summarised from the KYGnus GitHub pages. Edit here when a project changes.
  const projects = {
    threadbox: { name: 'ThreadBox', text: 'A web platform for malware analysis and network security.',
      list: ['Detection with ClamAV, YARA, Maldet and AI/ML', 'PE and control-flow analysis, IOC scanning', 'Runs with Docker'] },
    sarabis: { name: 'Sarabis', text: 'Security assessment of Linux servers over SSH, from a web interface.',
      list: ['Read-only: the target system is not changed', 'No agent required', 'HTML and JSON reports with risk scoring'] },
    pulsenet: { name: 'pulseNET', text: 'A lightweight, self-hosted music streaming server built with Flask.',
      list: ['Web player with waveform and equalizer', 'No database or build tools', 'Needs Python 3.8+ on Linux'] },
    poirot: { name: 'Poirot', text: 'A cross-platform forensic and diagnostics tool for Android devices.',
      list: ['Flask-based web interface', 'Connects to devices with ADB', 'Inspect and analyze apps and system behavior'] }
  };
  const dialog = document.getElementById('project-dialog');
  if (!dialog || !dialog.showModal) return; // links still open GitHub
  const $id = id => document.getElementById(id);

  document.querySelectorAll('[data-project]').forEach(el => el.addEventListener('click', e => {
    const p = projects[el.dataset.project];
    e.preventDefault();
    $id('pd-title').textContent = p.name;
    $id('pd-text').textContent = p.text;
    $id('pd-list').replaceChildren(...p.list.map(t => Object.assign(document.createElement('li'), { textContent: t })));
    $id('pd-link').href = el.href;
    $id('pd-link').textContent = `More about ${p.name} on GitHub ↗`;
    dialog.showModal();
  }));
  dialog.querySelector('.pd-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
})();