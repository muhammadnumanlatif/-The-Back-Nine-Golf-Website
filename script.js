document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Active Link Highlighting (Basic logic based on pathname)
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.nav-link');
  
  links.forEach(link => {
    // Check if the link href matches the end of the current pathname
    if (link.getAttribute('href') && currentPath.endsWith(link.getAttribute('href').replace('./', ''))) {
      link.classList.add('active');
    } else if (currentPath.endsWith('/') && link.getAttribute('href') === 'index.html') {
      link.classList.add('active');
    }
  });
});
