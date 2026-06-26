const translations = {
  zh: {
    eyebrow: "籃球愛好者 • 藍色控 • 音樂靈魂",
    heroTitle: "李芷涵 Joanna",
    heroSubtitle: "生日 1/25，擅長用藍色美學與節奏感設計，最愛 Taylor Swift 的旋律與籃球場上的自由感。",
    viewStory: "探索我的故事",
    contactMe: "立即聯絡",
    heroBadge: "可愛籃球少女",
    aboutTitle: "關於我",
    aboutIntro: "我叫李芷涵，英文名 Joanna，生日 1 月 25 日。喜歡藍色、打籃球，也常聽 Taylor Swift 的音樂尋找靈感。曾因籃球受傷撕裂十字韌帶，但也因此更懂得探索生活與海洋般的自由節奏。",
    award1Title: "2024 年創意籃球場設計",
    award1Desc: "打造藍色主題的社群互動展示空間",
    award2Title: "Taylor Swift 音樂視覺企劃",
    award2Desc: "融合情緒節奏與品牌視覺演出",
    award3Title: "十字韌帶復健挑戰",
    award3Desc: "從籃球場受傷到重新找回探索的動力",
    heroTags: "#OceanVibes #BasketballJourney #Explorer #SnoopyFan",
    heroMascot: "可愛長頭髮八字瀏海戴眼鏡女生，熱愛打籃球，充滿童趣與藍色夢想。",
    yearsExperience: "年設計經驗",
    projectsCompleted: "個完成專案",
    brandsWorked: "品牌合作",
    projectTitle: "事蹟與專案",
    project1Title: "智能產品發布體驗",
    project1Desc: "為假想科技品牌設計沉浸式發表頁面，融合動態數據、交互模組與視覺排版。",
    project2Title: "時尚電商品牌重塑",
    project2Desc: "打造全新品牌系統與商品展示頁，讓消費者感受高端簡潔的視覺節奏。",
    project3Title: "沉浸式展覽互動",
    project3Desc: "設計虛擬展區導航與動態敘事，讓參觀者在手機與桌面間保持一致的體驗。",
    contactTitle: "聯絡我",
    contactDetails: "聯絡資料",
    phoneLabel: "手機:",
    locationLabel: "位置:",
    socialTitle: "社群連結",
    personalBioTitle: "個人簡介",
    personalBio: "我是一位 1/25 生日的藍色控，熱愛籃球與 Taylor Swift 音樂。設計對我而言，不只是畫面，更是節奏、情緒與生活美感的延伸。"
  },
  en: {
    eyebrow: "Basketball Lover • Blue Enthusiast • Music Soul",
    heroTitle: "Joanna Li",
    heroSubtitle: "Born Jan 25, I love using blue aesthetics and rhythm to design. Taylor Swift and basketball inspire my creative spirit.",
    viewStory: "Explore the story",
    contactMe: "Contact me",
    heroBadge: "Cute Basketball Girl",
    aboutTitle: "About Me",
    aboutIntro: "My name is Joanna Li. I was born January 25 and I love blue, basketball, and Taylor Swift music for inspiration. I once tore my ACL playing basketball, and now I embrace exploration with an ocean-like sense of freedom.",
    award1Title: "Creative Basketball Court Design 2024",
    award1Desc: "Built a blue-themed social interactive showcase space.",
    award2Title: "Taylor Swift Visual Music Project",
    award2Desc: "Merged emotional rhythm with brand visual storytelling.",
    award3Title: "ACL Recovery Journey",
    award3Desc: "Recovered from a basketball injury and rediscovered my explorer spirit.",
    heroTags: "#OceanVibes #BasketballJourney #Explorer #SnoopyFan",
    heroMascot: "A cute long-haired girl with curtain bangs and glasses, loving basketball and blue dreams.",
    yearsExperience: "years of experience",
    projectsCompleted: "projects completed",
    brandsWorked: "brands collaborated",
    projectTitle: "Milestones & Projects",
    project1Title: "Smart Product Launch Experience",
    project1Desc: "Designed an immersive launch page for a conceptual tech brand, blending motion data and interactive layout.",
    project2Title: "Fashion E-commerce Rebrand",
    project2Desc: "Created a refined brand system and product showcase with premium visual rhythm.",
    project3Title: "Immersive Exhibition Interaction",
    project3Desc: "Designed a virtual gallery navigation with consistent mobile and desktop experiences.",
    contactTitle: "Contact"
    ,
    contactDetails: "Contact details",
    phoneLabel: "Phone:",
    locationLabel: "Location:",
    socialTitle: "Social links",
    personalBioTitle: "Personal Bio",
    personalBio: "I am a Jan 25 birthday blue enthusiast who loves basketball and Taylor Swift. Design for me becomes rhythm, emotion, and everyday aesthetic brought to life.",
  }
};

const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const defaultLang = localStorage.getItem("siteLang") || "zh";
const defaultTheme = localStorage.getItem("siteTheme") || "dark";

const translatePage = (lang) => {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang] && translations[lang][key]) {
      node.textContent = translations[lang][key];
    }
  });
};

const setLanguage = (lang) => {
  const html = document.documentElement;
  html.lang = lang === "en" ? "en" : "zh-Hant";
  translatePage(lang);
  localStorage.setItem("siteLang", lang);
  langToggle.textContent = lang === "en" ? "中文 / EN" : "EN / 中文";
};

const setTheme = (theme) => {
  root.dataset.theme = theme;
  localStorage.setItem("siteTheme", theme);
  themeToggle.textContent = theme === "dark" ? "亮 / 暗" : "暗 / 亮";
};

langToggle.addEventListener("click", () => {
  const current = document.documentElement.lang === "en" ? "en" : "zh";
  setLanguage(current === "en" ? "zh" : "en");
});

themeToggle.addEventListener("click", () => {
  const current = root.dataset.theme === "light" ? "light" : "dark";
  setTheme(current === "light" ? "dark" : "light");
});

const animatePage = () => {
  const timeline = gsap.timeline({ defaults: { duration: 1.1, ease: "power3.out" } });
  timeline.from(".topbar", { y: -30, opacity: 0 });
  timeline.from(".hero-copy > *", { y: 30, opacity: 0, stagger: 0.14 }, "-=0.8");
  timeline.from(".hero-card", { x: 50, opacity: 0, scale: 0.92 }, "-=0.9");
  timeline.from(".section-header", { y: 30, opacity: 0, stagger: 0.16 }, "-=0.8");
  timeline.from(".about-grid > *", { y: 40, opacity: 0, stagger: 0.12 }, "-=0.85");
  timeline.from(".work-card", { y: 50, opacity: 0, stagger: 0.1 }, "-=0.8");
  timeline.from(".contact-card", { y: 50, opacity: 0, stagger: 0.12 }, "-=0.8");
  // after the main page animations, trigger the hand-drawn illustration animation
  timeline.call(animateIllustration, null, "+=0.05");
};

// Hand-drawn stroke animation for SVG elements inside .hero-illustration
function animateIllustration() {
  const svgElements = Array.from(document.querySelectorAll('.hero-illustration svg path, .hero-illustration svg circle, .hero-illustration svg line'))
    .filter(el => {
      const s = el.getAttribute('stroke') || window.getComputedStyle(el).stroke;
      return s && s !== 'none';
    });

  svgElements.forEach(el => {
    try {
      const len = el.getTotalLength();
      el.style.strokeDasharray = len;
      el.style.strokeDashoffset = len;
      el.style.visibility = 'visible';
      el.style.opacity = 1;
    } catch (e) {
      // some SVG elements don't support getTotalLength
    }
  });

  if (svgElements.length) {
    gsap.to(svgElements, { strokeDashoffset: 0, duration: 1.3, stagger: 0.035, ease: 'power2.out' });
    // subtle float for the hero card
    gsap.to('.hero-card', { y: -6, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.6 });
  }
}

// Switch visible SVG variant inside .hero-illustration
function showVariant(name) {
  const variants = document.querySelectorAll('.hero-illustration .variant');
  variants.forEach(v => {
    if (v.dataset.variant === name) {
      v.style.display = 'block';
    } else {
      v.style.display = 'none';
    }
  });
}

// Bind variant buttons if present
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'variantTwA') {
    showVariant('twA');
    animateIllustration();
  }
  if (e.target && e.target.id === 'variantTwB') {
    showVariant('twB');
    animateIllustration();
  }
});

const init = () => {
  setLanguage(defaultLang);
  setTheme(defaultTheme);
  // default to Taiwan style A
  showVariant('twA');
  animatePage();
};

window.addEventListener("DOMContentLoaded", init);
