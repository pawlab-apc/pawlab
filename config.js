
/**
 * ==========================================
 * PAW LAB 動物研究所
 * config.js
 * 公開網站集中設定管理
 * Version 1.1.0
 * ==========================================
 *
 * 注意：
 * 此檔案位於 GitHub 公開儲存庫。
 * 所有內容皆可被任何人查看。
 *
 * 禁止放入：
 * 1. Google 試算表資料庫 ID
 * 2. Google Drive 私人資料夾 ID
 * 3. 帳號密碼
 * 4. API 金鑰及存取權杖
 * 5. 學生或幹部個人資料
 * 6. 其他內部機密資訊
 *
 * 平台開關僅控制公開首頁的入口顯示，
 * 不具備身分驗證或存取控制功能。
 */


/* ==========================================
   公開網站設定
   ========================================== */

const PAWLAB_CONFIG = Object.freeze({

  /* ----------------------------------------
     01｜網站基本資訊
     ---------------------------------------- */

  SITE_NAME: 'PAW LAB',

  SITE_TITLE: 'PAW LAB 動物研究所',

  SITE_SUBTITLE: '動物保護教育暨社團行政管理平台',

  SITE_DESCRIPTION:
    '探索動物保護、生命教育與友善動物的生活方式。',

  SITE_VERSION: '1.1.0',

  SITE_URL:
    'https://pawlab-apc.github.io/pawlab/',

  LANGUAGE: 'zh-TW',

  TIME_ZONE: 'Asia/Taipei',


  /* ----------------------------------------
     02｜主辦單位
     ---------------------------------------- */

  ORGANIZATION:
    '國立暨南國際大學動物保護社',

  ORGANIZATION_EN:
    'NCNU Animal Protection Club',

  SLOGAN:
    '每一個爪印，都是改變的開始。',

  COPYRIGHT_START_YEAR: 2027,


  /* ----------------------------------------
     03｜合作計畫公開資訊
     ---------------------------------------- */

  PROJECT_YEAR: 116,

  PROJECT_YEAR_AD: 2027,

  PROJECT_NAME:
    '大專校院社團帶動中小學社團發展',

  SCHOOL_NAME: '宏仁國中',

  PROJECT_STATUS: '規劃中',

  SEMESTER_COUNT: 2,

  TOTAL_WEEKS: 32,

  GRADE_COUNT: 3,


  /* ----------------------------------------
     04｜學生學習平台
     ---------------------------------------- */

  STUDENT_ENABLED: false,

  STUDENT_URL: '',

  STUDENT_STATUS_OPEN: '正式開放',

  STUDENT_STATUS_CLOSED: '籌備中',

  STUDENT_BUTTON_OPEN: '進入學生學習平台',

  STUDENT_BUTTON_CLOSED: '平台籌備中',

  STUDENT_DESCRIPTION:
    '每週課程、學習任務、知識測驗及成就徽章。',


  /* ----------------------------------------
     05｜幹部行政管理平台
     ---------------------------------------- */

  ADMIN_ENABLED: false,

  ADMIN_URL: '',

  ADMIN_STATUS_OPEN: '授權使用',

  ADMIN_STATUS_CLOSED: '私人測試',

  ADMIN_BUTTON_OPEN: '進入幹部行政平台',

  ADMIN_BUTTON_CLOSED: '管理員入口',

  ADMIN_DESCRIPTION:
    '合作計畫、課程、經費及社團行政管理。',


  /* ----------------------------------------
     06｜聯絡資訊及社群媒體
     僅能填寫確認可公開的聯絡資訊
     ---------------------------------------- */

  CONTACT_EMAIL: '',

  INSTAGRAM_URL: '',

  LINE_URL: '',

  FACEBOOK_URL: '',

  ORGANIZATION_URL: '',


  /* ----------------------------------------
     07｜網站功能開關
     ---------------------------------------- */

  FEATURES: Object.freeze({

    MOBILE_MENU: true,

    BACK_TO_TOP: true,

    SMOOTH_SCROLL: true,

    AUTO_COPYRIGHT_YEAR: true,

    EXTERNAL_LINK_NEW_TAB: true

  }),


  /* ----------------------------------------
     08｜網站品牌色彩
     ---------------------------------------- */

  THEME: Object.freeze({

    PRIMARY: '#254B38',

    PRIMARY_DARK: '#19382A',

    SECONDARY: '#71967A',

    BACKGROUND: '#F5F7F4',

    ACCENT: '#D4AE70',

    WHITE: '#FFFFFF',

    TEXT: '#26392E',

    MUTED: '#68766D',

    BORDER: '#E0E7DF'

  }),


  /* ----------------------------------------
     09｜系統維護設定
     預留給後續網站功能使用
     ---------------------------------------- */

  MAINTENANCE_MODE: false,

  MAINTENANCE_TITLE: '系統維護中',

  MAINTENANCE_MESSAGE:
    'PAW LAB 正在進行系統維護及功能更新，請稍後再試。'

});


/* ==========================================
   提供公開網站 JavaScript 讀取設定
   ========================================== */

window.PAWLAB_CONFIG = PAWLAB_CONFIG;


/* ==========================================
   PAW LAB CONFIG END
   ========================================== */
