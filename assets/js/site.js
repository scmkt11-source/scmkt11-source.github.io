/* solchain.co.kr static clone — lightweight replacement for the CreatorLink runtime
   (fixed header offset, mobile drawer, submenu toggles, back-to-top, gallery/video lightbox) */
(function () {
  'use strict';

  function each(list, fn) { Array.prototype.forEach.call(list || [], fn); }

  document.addEventListener('DOMContentLoaded', function () {
    var html = document.documentElement;
    var dsgn = document.querySelector('.dsgn-body');
    var header = document.querySelector('header');

    /* ---------- 1. fixed header height -> body offset ---------- */
    function syncHeader() {
      if (!header || !dsgn) return;
      var h = Math.round(header.getBoundingClientRect().height);
      if (!h) h = window.innerWidth <= 768 ? 70 : 85;
      dsgn.style.paddingTop = h + 'px';
      dsgn.style.setProperty('--header-height', h + 'px');
      html.style.setProperty('--header-height', h + 'px');
      html.style.opacity = '1';
    }
    syncHeader();
    window.addEventListener('resize', syncHeader);
    window.addEventListener('load', syncHeader);

    /* ---------- 2. mobile navigation drawer ---------- */
    var overlay = document.getElementById('mobile-body-overly');
    function openMobileNav() {
      if (dsgn) dsgn.classList.add('mobile-nav-active');
      if (overlay) overlay.classList.add('in');
    }
    function closeMobileNav() {
      if (dsgn) dsgn.classList.remove('mobile-nav-active');
      if (overlay) overlay.classList.remove('in');
    }
    var navToggle = document.querySelector('.navbar-toggle');
    if (navToggle) {
      navToggle.addEventListener('click', function (e) {
        e.preventDefault();
        openMobileNav();
      });
    }
    var navClose = document.getElementById('mobile-nav-toggle');
    if (navClose) {
      navClose.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeMobileNav();
      });
    }
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeMobileNav();
      });
    }

    /* ---------- 3. mobile submenu accordion ---------- */
    each(document.querySelectorAll('#mobile-nav #tpl-menu > li.menu-has-children'), function (li) {
      var a = li.querySelector(':scope > a');
      var ul = li.querySelector(':scope > ul.dropdown-menu');
      if (!a || !ul) return;
      ul.style.display = 'none';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var willOpen = !li.classList.contains('open');
        each(li.parentElement.children, function (sib) {
          if (sib === li || !sib.classList) return;
          sib.classList.remove('open');
          var sul = sib.querySelector(':scope > ul.dropdown-menu');
          if (sul) sul.style.display = 'none';
        });
        li.classList.toggle('open', willOpen);
        ul.style.display = willOpen ? 'block' : 'none';
      });
    });

    /* ---------- 4. desktop dropdown click toggle (touch devices) ---------- */
    each(document.querySelectorAll('header .navbar-nav > li.dropdown, header .navbar-nav > li.menu-has-children'), function (li) {
      var a = li.querySelector(':scope > a');
      if (!a) return;
      a.addEventListener('click', function (e) {
        if (window.matchMedia('(min-width: 768px)').matches) {
          e.preventDefault();
          var willOpen = !li.classList.contains('open');
          each(document.querySelectorAll('header .navbar-nav > li.open'), function (o) {
            if (o !== li) o.classList.remove('open');
          });
          li.classList.toggle('open', willOpen);
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('header .navbar-nav')) {
        each(document.querySelectorAll('header .navbar-nav > li.open'), function (o) { o.classList.remove('open'); });
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        each(document.querySelectorAll('header .navbar-nav > li.open'), function (o) { o.classList.remove('open'); });
        closeMobileNav();
      }
    });

    /* ---------- 5. back-to-top ---------- */
    var gotoTop = document.getElementById('goto-top');
    if (gotoTop) {
      gotoTop.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
      });
      var onScroll = function () {
        if (window.pageYOffset > 200) gotoTop.classList.add('show');
        else gotoTop.classList.remove('show');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* ---------- 6. gallery / video lightbox ---------- */
    var lb = document.createElement('div');
    lb.id = 'cl-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button type="button" class="cl-lb-btn cl-lb-close" aria-label="닫기">&times;</button>' +
      '<button type="button" class="cl-lb-btn cl-lb-prev" aria-label="이전">&#8249;</button>' +
      '<button type="button" class="cl-lb-btn cl-lb-next" aria-label="다음">&#8250;</button>' +
      '<div class="cl-lb-stage"></div>' +
      '<div class="cl-lb-counter"></div>';
    document.body.appendChild(lb);
    var stage = lb.querySelector('.cl-lb-stage');
    var btnPrev = lb.querySelector('.cl-lb-prev');
    var btnNext = lb.querySelector('.cl-lb-next');
    var btnClose = lb.querySelector('.cl-lb-close');
    var counter = lb.querySelector('.cl-lb-counter');
    var items = [];
    var idx = 0;

    function showItem(i) {
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      var it = items[idx];
      stage.innerHTML = '';
      if (it.type === 'video') {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube.com/embed/' + it.id + '?autoplay=1&rel=0';
        f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        f.allowFullscreen = true;
        f.title = it.title || 'YouTube video';
        stage.appendChild(f);
        counter.textContent = '';
      } else {
        var img = document.createElement('img');
        img.src = it.src;
        img.alt = it.alt || '';
        stage.appendChild(img);
        counter.textContent = (idx + 1) + ' / ' + items.length;
      }
      var multi = items.length > 1;
      btnPrev.hidden = !multi;
      btnNext.hidden = !multi;
    }
    function openLightbox(list, start) {
      items = list;
      showItem(start || 0);
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lb.classList.remove('is-open');
      stage.innerHTML = '';
      document.body.style.overflow = '';
    }
    btnClose.addEventListener('click', closeLightbox);
    btnPrev.addEventListener('click', function () { showItem(idx - 1); });
    btnNext.addEventListener('click', function () { showItem(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showItem(idx - 1);
      if (e.key === 'ArrowRight') showItem(idx + 1);
    });

    // image galleries (a[data-gallery] groups inside each block)
    each(document.querySelectorAll('a[data-gallery]'), function (a) {
      if (a.classList.contains('video-gallery-url') || a.hasAttribute('data-youtube')) return;
      var block = a.closest('[data-case], .element') || document;
      a.addEventListener('click', function (e) {
        if (a.target === '_blank') return;
        var group = Array.prototype.filter.call(block.querySelectorAll('a[data-gallery]'), function (x) {
          return !x.classList.contains('video-gallery-url') && !x.hasAttribute('data-youtube') && x.querySelector('img');
        });
        var list = group.map(function (x) {
          var im = x.querySelector('img');
          return { type: 'image', src: x.getAttribute('href'), alt: im ? im.getAttribute('alt') : '' };
        });
        e.preventDefault();
        openLightbox(list, group.indexOf(a));
      });
    });

    // youtube video blocks (a.video-gallery-url / [data-youtube])
    each(document.querySelectorAll('a.video-gallery-url, a[data-youtube]'), function (a) {
      a.addEventListener('click', function (e) {
        var vid = a.getAttribute('data-youtube');
        if (!vid) return;
        var block = a.closest('[data-case], .element') || document;
        var group = block.querySelectorAll('a.video-gallery-url, a[data-youtube]');
        var list = Array.prototype.map.call(group, function (x) {
          return { type: 'video', id: x.getAttribute('data-youtube'), title: x.getAttribute('data-gallery-title') || '' };
        });
        e.preventDefault();
        openLightbox(list, Array.prototype.indexOf.call(group, a));
      });
    });

    // thumbnail map links that only carry data-gallery="#..." without href image
    each(document.querySelectorAll('.video-content a:not([data-youtube])[data-gallery]'), function (a) {
      a.addEventListener('click', function (e) {
        var vid = a.closest('.video-content') && a.closest('.video-content').getAttribute('data-url');
        if (!vid) return;
        e.preventDefault();
        openLightbox([{ type: 'video', id: vid.split('/embed/').pop().split('?')[0], title: '' }], 0);
      });
    });
  });
})();
