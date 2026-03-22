function initMenu() {
  const button = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-link');
  const icon = document.getElementById('menu-icon');
  let isOpen = false;

  function toggleMenu() {
    isOpen = !isOpen;
    
    if (menu) {
      menu.style.gridTemplateRows = isOpen ? "1fr" : "0fr";
    }
    
    if (icon) {
      icon.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';
    }
  }

  if (button) {
    button.addEventListener('click', toggleMenu);
  }

  links.forEach(function(link) {
    link.addEventListener('click', function() {
      if (isOpen) {
        toggleMenu();
      }
    });
  });
}

initMenu();

document.addEventListener('astro:page-load', initMenu);
