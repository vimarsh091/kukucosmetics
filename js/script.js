// <!-- header open  -->

  const NAV_BREAKPOINT = 1100;

  function syncMenuState(menu) {
    if (!menu) return;
    document.body.classList.toggle('menu-open', window.innerWidth <= NAV_BREAKPOINT && menu.classList.contains('active'));
  }

  function toggleMenu() {
    const menu = document.getElementById('main-menu');
    const toggle = document.getElementById('menu-toggle');

    if (!menu || !toggle) return;

    menu.classList.toggle('active');
    toggle.innerHTML = menu.classList.contains('active') ? '✕' : '☰';
    syncMenuState(menu);
  }
  
  function toggleSubmenu(event) {
    if (window.innerWidth > NAV_BREAKPOINT) return;

    const li = event.currentTarget;
    const submenu = li.querySelector(':scope > ul');
    const directLink = li.querySelector(':scope > a');

    if (!submenu) return;

    const clickedInsideDirectLink = directLink ? directLink.contains(event.target) : false;
    const clickedCurrentItem = event.target === li || clickedInsideDirectLink;

    if (!clickedCurrentItem) return;

    const href = directLink ? directLink.getAttribute('href') : '';
    const isPlaceholderLink = !href || href === '#';
    const isOpen = li.classList.contains('active');

    if (!isOpen || isPlaceholderLink) {
      event.preventDefault();

      const siblings = Array.from(li.parentElement.children).filter((item) => item !== li);
      siblings.forEach((item) => item.classList.remove('active'));

      if (isPlaceholderLink && isOpen) {
        li.classList.remove('active');
      } else {
        li.classList.add('active');
      }
    }
  }
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    const nav = document.querySelector('nav');
    const menu = document.getElementById('main-menu');
    const toggle = document.getElementById('menu-toggle');
  
    if (!nav || !menu || !toggle) return;

    if (!nav.contains(e.target) && menu.classList.contains('active')) {
      menu.classList.remove('active');
      toggle.innerHTML = '☰';
      document.querySelectorAll('#main-menu li.active').forEach(item => item.classList.remove('active'));
      syncMenuState(menu);
    }
  });
  
  // Reset on desktop resize
  window.addEventListener('resize', () => {
    const menu = document.getElementById('main-menu');
    const toggle = document.getElementById('menu-toggle');

    if (!menu || !toggle) return;

    if (window.innerWidth > NAV_BREAKPOINT) {
      menu.classList.remove('active');
      toggle.innerHTML = '☰';
      document.querySelectorAll('#main-menu li.active').forEach(item => item.classList.remove('active'));
    }

    syncMenuState(menu);
  });
 

// mail open 
function openEmail() {

    const mailtoLink = "mailto:kukucosmetics25@gmail.com?subject=Inquiry from KUKU Cosmetics Website&body=Hello, I would like to know more about your products.";
    const gmailLink = "https://mail.google.com/mail/?view=cm&fs=1&to=kukucosmetics25@gmail.com&su=Inquiry%20from%20KUKU%20Cosmetics%20Website&body=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products.";
  
    // Try mailto first
    window.location.href = mailtoLink;
  
    // Fallback to Gmail if nothing happens
    setTimeout(() => {
      window.open(gmailLink, "_blank");
    }, 1000);
  }
  

  // Product accordion: click/tap and keyboard activation in addition to existing hover CSS.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".acc-set > a").forEach(function (toggle, index) {
    const panel = toggle.parentElement.querySelector(".acc-content");
    if (!panel) return;
    if (!panel.id) panel.id = "product-panel-" + (index + 1);
    toggle.setAttribute("role", "button");
    toggle.setAttribute("aria-controls", panel.id);
    toggle.setAttribute("aria-expanded", "false");
    function change(event) {
      event.preventDefault();
      const open = toggle.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".acc-set.is-expanded").forEach(function (item) {
        item.classList.remove("is-expanded");
        const control = item.querySelector(":scope > a");
        if (control) control.setAttribute("aria-expanded", "false");
      });
      toggle.parentElement.classList.toggle("is-expanded", open);
      toggle.setAttribute("aria-expanded", String(open));
    }
    toggle.addEventListener("click", change);
    toggle.addEventListener("keydown", function (event) {
      if (event.key === " ") change(event);
    });
  });
});
