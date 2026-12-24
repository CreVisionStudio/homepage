(function(){
  var menuBtn = document.getElementById("menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");
  var menuClose = document.getElementById("menu-close");
  if (menuBtn && mobileMenu && menuClose) {
    function setMenu(open){
      mobileMenu.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    }
    menuBtn.addEventListener("click", function(){
      setMenu(!mobileMenu.classList.contains("open"));
    });
    menuClose.addEventListener("click", function(){ setMenu(false); });
    mobileMenu.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){ setMenu(false); });
    });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function(){
      if (window.innerWidth > 760) setMenu(false);
    });
  }

  /* 紹介動画の自動再生（音声なし）。動きを減らす設定では再生しない */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[data-autoplay]").forEach(function(v){
      var p = v.play(); if (p && p.catch) p.catch(function(){});
    });
  }

  /* スクロールで静かに現れる。動きを減らす設定では最初から表示する */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {threshold: 0.12});
    document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
    setTimeout(function(){
      document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
    }, 3500);
  }
})();
