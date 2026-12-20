
/**
 * ==========================================
 * PAW LAB 動物研究所
 * script.js
 * 公開網站互動功能
 * Version 1.1.0
 * ==========================================
 */

(function () {

  'use strict';


  /* ========================================
     01｜讀取網站設定
     ======================================== */

  const CONFIG = window.PAWLAB_CONFIG || {};

  const FEATURES = CONFIG.FEATURES || {};

  const STATE = {

    mobileMenuOpen: false,

    initialized: false,

    maintenanceMode:
      CONFIG.MAINTENANCE_MODE === true

  };


  /* ========================================
     02｜共用工具函式
     ======================================== */

  function getElement(id) {

    return document.getElementById(id);

  }


  function setText(id, value) {

    const element = getElement(id);

    if (element && value != null) {

      element.textContent = String(value);

    }

  }


  function setHidden(id, hidden) {

    const element = getElement(id);

    if (element) {

      element.hidden = Boolean(hidden);

    }

  }


  function isNonEmptyString(value) {

    return typeof value === 'string' &&
      value.trim().length > 0;

  }


  /**
   * 驗證公開 HTTPS 網址
   */

  function getSafeHttpsUrl(value) {

    if (!isNonEmptyString(value)) {

      return null;

    }

    try {

      const url = new URL(value.trim());

      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password
      ) {

        return null;

      }

      return url;

    } catch (error) {

      return null;

    }

  }


  /**
   * 驗證 Google Apps Script 正式部署網址
   */

  function getSafePlatformUrl(value) {

    const url = getSafeHttpsUrl(value);

    if (!url) {

      return null;

    }

    if (url.origin !== 'https://script.google.com') {

      return null;

    }

    const validPath =
      /^\/macros\/s\/[A-Za-z0-9_-]+\/exec\/?$/;

    if (!validPath.test(url.pathname)) {

      return null;

    }

    if (url.search || url.hash) {

      return null;

    }

    return url.href;

  }


  /**
   * 驗證公開社群媒體網址
   */

  function getSafeSocialUrl(value, domains) {

    const url = getSafeHttpsUrl(value);

    if (!url) {

      return null;

    }

    const hostname =
      url.hostname.toLowerCase();

    const allowed = domains.some(domain =>

      hostname === domain ||
      hostname.endsWith('.' + domain)

    );

    return allowed ? url.href : null;

  }


  /**
   * 基本電子郵件格式驗證
   */

  function isValidEmail(value) {

    if (!isNonEmptyString(value)) {

      return false;

    }

    return /^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
      .test(value.trim());

  }


  /* ========================================
     03｜手機版導覽選單
     ======================================== */

  function setMobileMenu(open) {

    const navigation =
      getElement('navigation');

    const menuToggle =
      getElement('menuToggle');

    if (!navigation || !menuToggle) {

      return;

    }

    STATE.mobileMenuOpen = Boolean(open);

    navigation.classList.toggle(
      'is-open',
      STATE.mobileMenuOpen
    );

    menuToggle.setAttribute(
      'aria-expanded',
      String(STATE.mobileMenuOpen)
    );

    menuToggle.setAttribute(

      'aria-label',

      STATE.mobileMenuOpen
        ? '關閉導覽選單'
        : '開啟導覽選單'

    );

    const icon = menuToggle.querySelector(
      '.material-symbols-outlined'
    );

    if (icon) {

      icon.textContent =
        STATE.mobileMenuOpen
          ? 'close'
          : 'menu';

    }

  }


  function initializeMobileMenu() {

    const navigation =
      getElement('navigation');

    const menuToggle =
      getElement('menuToggle');

    if (!navigation || !menuToggle) {

      return;

    }

    if (FEATURES.MOBILE_MENU === false) {

      menuToggle.hidden = true;

      navigation.classList.add('is-open');

      return;

    }

    setMobileMenu(false);


    // 點擊選單按鈕

    menuToggle.addEventListener(
      'click',
      function () {

        setMobileMenu(
          !STATE.mobileMenuOpen
        );

      }
    );


    // 點擊導覽連結後自動關閉

    navigation.querySelectorAll('a')
      .forEach(function (link) {

        link.addEventListener(
          'click',
          function () {

            setMobileMenu(false);

          }
        );

      });


    // 點擊選單外部時關閉

    document.addEventListener(
      'click',
      function (event) {

        if (!STATE.mobileMenuOpen) {

          return;

        }

        const clickedInside =
          navigation.contains(event.target) ||
          menuToggle.contains(event.target);

        if (!clickedInside) {

          setMobileMenu(false);

        }

      }
    );


    // 按下 Escape 鍵關閉

    document.addEventListener(
      'keydown',
      function (event) {

        if (
          event.key === 'Escape' &&
          STATE.mobileMenuOpen
        ) {

          setMobileMenu(false);

          menuToggle.focus();

        }

      }
    );


    // 切換至桌面版時重設選單

    window.addEventListener(
      'resize',
      function () {

        if (window.innerWidth > 768) {

          setMobileMenu(false);

        }

      }
    );

  }


  /* ========================================
     04｜平台入口管理
     ======================================== */

  function configurePortal(options) {

    const link =
      getElement(options.linkId);

    const status =
      getElement(options.statusId);

    if (!link || !status) {

      return;

    }

    const safeUrl =
      getSafePlatformUrl(options.url);

    const isEnabled =

      options.enabled === true &&

      Boolean(safeUrl) &&

      !STATE.maintenanceMode;


    if (isEnabled) {

      link.href = safeUrl;

      link.textContent =
        options.openButton;

      link.classList.remove(
        'button-disabled'
      );

      link.classList.add(
        'button-primary'
      );

      link.removeAttribute(
        'aria-disabled'
      );

      link.removeAttribute(
        'tabindex'
      );

      if (
        FEATURES.EXTERNAL_LINK_NEW_TAB !== false
      ) {

        link.target = '_blank';

        link.rel = 'noopener noreferrer';

      } else {

        link.removeAttribute('target');

        link.removeAttribute('rel');

      }

      status.textContent =
        options.openStatus;

      status.style.backgroundColor =
        '#E1EEE3';

      status.style.color =
        '#254B38';

    } else {

      link.removeAttribute('href');

      link.removeAttribute('target');

      link.removeAttribute('rel');

      link.setAttribute(
        'aria-disabled',
        'true'
      );

      link.setAttribute(
        'tabindex',
        '-1'
      );

      link.classList.remove(
        'button-primary'
      );

      link.classList.add(
        'button-disabled'
      );

      link.textContent =
        STATE.maintenanceMode
          ? '暫停服務'
          : options.closedButton;

      status.textContent =
        STATE.maintenanceMode
          ? '維護中'
          : options.closedStatus;

      status.style.backgroundColor = '';

      status.style.color = '';

    }


    // 防止未開放入口被誤觸

    link.addEventListener(
      'click',
      function (event) {

        if (
          link.getAttribute('aria-disabled')
          === 'true'
        ) {

          event.preventDefault();

        }

      }
    );

  }


  function initializePortals() {

    // 學生學習平台

    configurePortal({

      linkId: 'studentLink',

      statusId: 'studentStatus',

      enabled: CONFIG.STUDENT_ENABLED,

      url: CONFIG.STUDENT_URL,

      openStatus:
        CONFIG.STUDENT_STATUS_OPEN ||
        '正式開放',

      closedStatus:
        CONFIG.STUDENT_STATUS_CLOSED ||
        '籌備中',

      openButton:
        CONFIG.STUDENT_BUTTON_OPEN ||
        '進入學生學習平台',

      closedButton:
        CONFIG.STUDENT_BUTTON_CLOSED ||
        '平台籌備中'

    });


    // 幹部行政平台

    configurePortal({

      linkId: 'adminLink',

      statusId: 'adminStatus',

      enabled: CONFIG.ADMIN_ENABLED,

      url: CONFIG.ADMIN_URL,

      openStatus:
        CONFIG.ADMIN_STATUS_OPEN ||
        '授權使用',

      closedStatus:
        CONFIG.ADMIN_STATUS_CLOSED ||
        '私人測試',

      openButton:
        CONFIG.ADMIN_BUTTON_OPEN ||
        '進入幹部行政平台',

      closedButton:
        CONFIG.ADMIN_BUTTON_CLOSED ||
        '管理員入口'

    });


    // 更新行政平台補充說明

    const adminLink =
      getElement('adminLink');

    if (adminLink) {

      const card =
        adminLink.closest('.portal-card');

      const note = card
        ? card.querySelector('.portal-note')
        : null;

      if (note) {

        if (STATE.maintenanceMode) {

          note.textContent =
            '目前平台維護中。';

        } else if (
          adminLink.hasAttribute('href')
        ) {

          note.textContent =
            '僅限已取得授權的使用者登入。';

        } else {

          note.textContent =
            '目前僅限已授權的系統管理員測試。';

        }

      }

    }

  }


  /* ========================================
     05｜聯絡資訊及社群媒體
     ======================================== */

  function configureExternalLink(id, url) {

    const link = getElement(id);

    if (!link) {

      return false;

    }

    if (!url) {

      link.hidden = true;

      link.removeAttribute('href');

      return false;

    }

    link.href = url;

    link.hidden = false;

    if (
      FEATURES.EXTERNAL_LINK_NEW_TAB !== false
    ) {

      link.target = '_blank';

      link.rel = 'noopener noreferrer';

    } else {

      link.removeAttribute('target');

      link.removeAttribute('rel');

    }

    return true;

  }


  function initializeContactLinks() {

    let visibleLinks = 0;


    // 公開電子郵件

    const contactLink =
      getElement('contactLink');

    if (contactLink) {

      if (isValidEmail(CONFIG.CONTACT_EMAIL)) {

        contactLink.href =
          'mailto:' + CONFIG.CONTACT_EMAIL.trim();

        contactLink.textContent =
          CONFIG.CONTACT_EMAIL.trim();

        contactLink.hidden = false;

        visibleLinks++;

      } else {

        contactLink.hidden = true;

        contactLink.removeAttribute('href');

      }

    }


    // Instagram

    const instagramUrl =
      getSafeSocialUrl(

        CONFIG.INSTAGRAM_URL,

        ['instagram.com']

      );

    if (
      configureExternalLink(
        'instagramLink',
        instagramUrl
      )
    ) {

      visibleLinks++;

    }


    // LINE 官方帳號

    const lineUrl =
      getSafeSocialUrl(

        CONFIG.LINE_URL,

        ['line.me', 'lin.ee']

      );

    if (
      configureExternalLink(
        'lineLink',
        lineUrl
      )
    ) {

      visibleLinks++;

    }


    // 未設定聯絡資訊時顯示提示

    setHidden(
      'contactPlaceholder',
      visibleLinks > 0
    );

  }


  /* ========================================
     06｜返回頁面頂端
     ======================================== */

  function prefersReducedMotion() {

    return window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

  }


  function getScrollBehavior() {

    if (
      FEATURES.SMOOTH_SCROLL === false ||
      prefersReducedMotion()
    ) {

      return 'instant';

    }

    return 'smooth';

  }


  function initializeBackToTop() {

    const button =
      getElement('backToTop');

    if (!button) {

      return;

    }

    if (FEATURES.BACK_TO_TOP === false) {

      button.hidden = true;

      return;

    }


    function updateButtonVisibility() {

      button.hidden =
        window.scrollY < 450;

    }


    window.addEventListener(

      'scroll',

      updateButtonVisibility,

      { passive: true }

    );


    button.addEventListener(
      'click',
      function () {

        const brand =
          document.querySelector('.brand');

        if (brand) {

          brand.focus({
            preventScroll: true
          });

        }

        window.scrollTo({

          top: 0,

          behavior: getScrollBehavior()

        });

      }
    );

    updateButtonVisibility();

  }


  /* ========================================
     07｜平滑捲動設定
     ======================================== */

  function initializeSmoothScroll() {

    if (FEATURES.SMOOTH_SCROLL === false) {

      document.documentElement.style
        .scrollBehavior = 'auto';

    }

    // 其餘頁內連結使用原生錨點，
    // 保留瀏覽器歷史紀錄及鍵盤操作。

  }


  /* ========================================
     08｜常見問題互動
     ======================================== */

  function initializeFAQ() {

    const faq = getElement('faq');

    if (!faq) {

      return;

    }

    const items =
      faq.querySelectorAll('details');

    items.forEach(function (item) {

      item.addEventListener(
        'toggle',
        function () {

          if (!item.open) {

            return;

          }

          items.forEach(function (other) {

            if (other !== item) {

              other.open = false;

            }

          });

        }
      );

    });

  }


  /* ========================================
     09｜網站年份及版本資訊
     ======================================== */

  function getCurrentYear() {

    try {

      return Number(

        new Intl.DateTimeFormat(
          'en-US',
          {

            year: 'numeric',

            timeZone:
              CONFIG.TIME_ZONE ||
              'Asia/Taipei'

          }
        ).format(new Date())

      );

    } catch (error) {

      return new Date().getFullYear();

    }

  }


  function initializeSiteInformation() {

    // 網站標題

    if (isNonEmptyString(CONFIG.SITE_TITLE)) {

      document.title = CONFIG.SITE_TITLE;

    }


    // 網站版本

    setText(

      'siteVersion',

      'Version ' +
      (CONFIG.SITE_VERSION || '1.1.0')

    );


    // 版權年份

    if (
      FEATURES.AUTO_COPYRIGHT_YEAR !== false
    ) {

      const currentYear =
        getCurrentYear();

      const configuredYear =
        Number(CONFIG.COPYRIGHT_START_YEAR);

      const startYear =

        Number.isInteger(configuredYear) &&
        configuredYear > 1900

          ? Math.min(configuredYear, currentYear)

          : currentYear;

      const copyrightYear =

        currentYear > startYear

          ? startYear + '–' + currentYear

          : String(currentYear);

      setText(
        'currentYear',
        copyrightYear
      );

    }

  }


  /* ========================================
     10｜網站維護模式
     ======================================== */

  function initializeMaintenanceMode() {

    if (!STATE.maintenanceMode) {

      return;

    }

    const main = getElement('main');

    if (!main) {

      return;

    }

    const banner =
      document.createElement('section');

    banner.id = 'maintenanceBanner';

    banner.setAttribute(
      'role',
      'status'
    );

    banner.style.backgroundColor =
      '#F0E6D2';

    banner.style.color =
      '#254B38';

    banner.style.padding =
      '20px 4%';

    banner.style.textAlign =
      'center';

    const title =
      document.createElement('strong');

    title.textContent =

      CONFIG.MAINTENANCE_TITLE ||
      '系統維護中';

    const message =
      document.createElement('p');

    message.textContent =

      CONFIG.MAINTENANCE_MESSAGE ||
      '目前平台維護中，請稍後再試。';

    message.style.margin =
      '8px 0 0';

    banner.appendChild(title);

    banner.appendChild(message);

    main.prepend(banner);

  }


  /* ========================================
     11｜設定檔安全檢查
     ======================================== */

  function validateConfiguration() {

    if (!window.PAWLAB_CONFIG) {

      console.warn(
        '[PAW LAB] 設定檔尚未載入，平台入口保持關閉。'
      );

      return;

    }

    if (

      CONFIG.STUDENT_ENABLED === true &&

      !getSafePlatformUrl(
        CONFIG.STUDENT_URL
      )

    ) {

      console.warn(
        '[PAW LAB] 學生平台網址無效，入口保持關閉。'
      );

    }

    if (

      CONFIG.ADMIN_ENABLED === true &&

      !getSafePlatformUrl(
        CONFIG.ADMIN_URL
      )

    ) {

      console.warn(
        '[PAW LAB] 行政平台網址無效，入口保持關閉。'
      );

    }

  }


  /* ========================================
     12｜網站初始化
     ======================================== */

  function initializeWebsite() {

    if (STATE.initialized) {

      return;

    }

    STATE.initialized = true;

    validateConfiguration();

    const modules = [

      ['網站資訊', initializeSiteInformation],

      ['手機導覽', initializeMobileMenu],

      ['平台入口', initializePortals],

      ['聯絡資訊', initializeContactLinks],

      ['返回頂端', initializeBackToTop],

      ['平滑捲動', initializeSmoothScroll],

      ['常見問題', initializeFAQ],

      ['維護模式', initializeMaintenanceMode]

    ];

    let passed = 0;

    console.info(
      '================================'
    );

    console.info(
      'PAW LAB 公開網站初始化'
    );

    modules.forEach(function (module) {

      const name = module[0];

      const initialize = module[1];

      try {

        initialize();

        passed++;

        console.info(
          '成功｜' + name
        );

      } catch (error) {

        console.error(
          '失敗｜' + name,
          error
        );

      }

    });

    console.info(

      '初始化完成：' +

      passed + ' / ' +

      modules.length

    );

    console.info(

      '網站版本：' +

      (CONFIG.SITE_VERSION || '1.1.0')

    );

    console.info(
      '================================'
    );

  }


  /* ========================================
     13｜啟動網站
     ======================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeWebsite,

      { once: true }

    );

  } else {

    initializeWebsite();

  }

})();


/* ==========================================
   PAW LAB SCRIPT END
   ========================================== */
