  (function(){
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('mobile-menu');
    if(toggle && menu){
      toggle.addEventListener('click', function(){ menu.classList.toggle('hidden'); });
    }
    document.querySelectorAll('a[href^="#"]').forEach(function(link){
      link.addEventListener('click', function(e){
        var href = this.getAttribute('href');
        if(href && href.startsWith('#')){
          var target = document.querySelector(href);
          if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
        }
        if(menu && !menu.classList.contains('hidden')){ menu.classList.add('hidden'); }
      });
    });

    // Scrollspy: add underline to nav item corresponding to current section

  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a[href^='#']");
  const navWrappers = document.querySelectorAll(
    "nav .flex.flex-col.items-center.group"
  );

  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id");
      }
    });

    navWrappers.forEach(wrapper => {
      const link = wrapper.querySelector("a");
      const underline = wrapper.querySelector("span");

      if (!link || !underline) return;

      const target = link.getAttribute("href")?.replace("#", "");

      if (target === currentSection) {
        underline.classList.remove("w-0");
        underline.classList.add("w-10");
        link.classList.remove("text-gray-400");
        link.classList.add("text-white");
      } else {
        underline.classList.remove("w-10");
        underline.classList.add("w-0");
        link.classList.remove("text-white");
        link.classList.add("text-gray-400");
      }
    });
  });



    

    window.addEventListener('scroll', updateActiveNav, {passive:true});
    window.addEventListener('resize', updateActiveNav);
    // run on load after slight delay to allow layout
    window.addEventListener('load', function(){ setTimeout(updateActiveNav, 50); });
  })();