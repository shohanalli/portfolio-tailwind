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
  })();