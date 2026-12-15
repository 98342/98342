document.addEventListener('DOMContentLoaded', function () {
    var items = document.querySelectorAll('.reveal');
  
    if (!items.length) {
      return;
    }
  
    // 浏览器不支持时，直接全部显示
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('show');
      });
      return;
    }
  
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });
  
    items.forEach(function (el) {
      observer.observe(el);
    });
  });
  