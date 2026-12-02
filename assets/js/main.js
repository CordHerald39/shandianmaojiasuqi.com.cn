// 闪电猫 - 全站行为脚本
(function () {
  'use strict';

  // 导航高亮
  var here = location.pathname;
  document.querySelectorAll('.nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here || (href !== '/' && here.indexOf(href) === 0)) {
      a.setAttribute('aria-current', 'page');
    }
  });

  /* ---------- 全站弹窗广告 ----------
     需求：每次打开页面都弹，刷新也弹 → 不使用 sessionStorage / localStorage / cookie。
     SEO 友好措施：
       1) position:fixed 覆盖层，不参与文档流，不产生 CLS；
       2) 正文 HTML 完整存在于源码，爬虫无需执行 JS 即可读全文；
       3) 不劫持 history / 后退键，规避 back-button hijacking 垃圾政策；
       4) 显示不依赖 JS，JS 只负责关闭逻辑；
       5) 广告链接带 rel="sponsored noopener"，标识明确。
  ------------------------------------------------- */
  var overlay = document.getElementById('popupOverlay');
  if (overlay) {
    var closeBtn = overlay.querySelector('.popup-close');

    function closePopup() {
      overlay.classList.add('is-hidden');
      overlay.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('popup-open');
    }

    document.documentElement.classList.add('popup-open');

    if (closeBtn) {
      closeBtn.addEventListener('click', closePopup);
    }
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) { closePopup(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.classList.contains('is-hidden')) { closePopup(); }
    });
  }

  // 外链安全属性兜底
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    var rel = a.getAttribute('rel') || '';
    if (rel.indexOf('noopener') === -1) a.setAttribute('rel', (rel + ' noopener noreferrer').trim());
  });
})();
