document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  document.getElementById('orb1').style.transform = `translate(${x}px, ${y}px)`;
  document.getElementById('orb2').style.transform = `translate(${-x}px, ${-y}px)`;
});

// Плавная горизонтальная прокрутка блоков 01, 02 и 03 от движения курсора мыши
document.querySelectorAll('.h-scroll').forEach((track) => {
  let targetScroll = 0;
  let isHovering = false;

  track.addEventListener('mouseenter', () => {
    isHovering = true;
    targetScroll = track.scrollLeft;
  });

  track.addEventListener('mouseleave', () => {
    isHovering = false;
  });

  track.addEventListener('mousemove', (e) => {
    const rect = track.getBoundingClientRect();
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    const rawRatio = (e.clientX - rect.left) / rect.width;
    const clampedRatio = Math.max(0, Math.min(1, (rawRatio - 0.12) / 0.76));
    targetScroll = clampedRatio * maxScroll;
  });

  function smoothPan() {
    if (isHovering) {
      const diff = targetScroll - track.scrollLeft;
      if (Math.abs(diff) > 0.4) {
        track.scrollLeft += diff * 0.08;
      }
    }
    requestAnimationFrame(smoothPan);
  }

  requestAnimationFrame(smoothPan);
});

const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const root = document.documentElement;
  const isDark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

const dict = {
  ru: {
    nav_skills: 'Мастерская', nav_projects: 'Проекты', nav_research: 'Исследования',
    hero_badge: '✨ UI/UX • 3D & Illustration • Creative Frontend',
    hero_title_1: 'Я делаю вещи, которые', hero_title_2: 'красиво работают',
    hero_desc: 'Привет! Я Заира, студентка 3 курса КЭСИ. Соединяю эстетику цифрового рисунка, 3D-графику в Blender и продуманные интерфейсы с живым кодом.',
    btn_works: 'Смотреть проекты', sec_skills: 'Творческая мастерская',
    sk1_t: 'UI/UX & Цифровой арт', sk1_d: 'Дизайн-системы, прототипирование, ретушь и иллюстрации на графическом планшете.',
    sk2_t: '3D & Визуализация', sk2_d: 'Моделирование стилизованных сцен, постановка света и рендер для веб-интерфейсов.',
    sk3_t: 'Creative Frontend', sk3_d: 'Превращаю статичные макеты в отзывчивые сайты с плавными микро-анимациями.',
    sk4_t: 'Логика и Бэкенд-база', sk4_d: 'Понимаю архитектуру данных и умею связывать красивый интерфейс с сервером.',
    sec_projects: 'Проекты и эксперименты',
    p1_t: 'Interactive 3D Artist Room', p1_d: 'Стилизованная изометрическая 3D-комната художника, смоделированная в Blender и адаптированная для интерактивного просмотра в браузере.',
    p2_t: 'E-Commerce Card Studio', p2_d: 'Система компонентов и серия продающих карточек для маркетплейсов с авторской ретушью, световыми акцентами и чистой инфографикой.',
    p3_t: 'Digital Sketchbook Gallery', p3_d: 'Интерактивная веб-галерея иллюстраций с графического планшета с автоматическим разбором цветовых палитр и этапов отрисовки.',
    p4_t: 'Mood & Color Journal', p4_d: 'Визуальный дневник настроения, где каждая эмоция превращается в генеративный градиент и формирует персональную карту месяца.',
    sec_research: 'Исследования и дизайн-кейсы',
    r1_t: '3D-графика в современном вебе', r1_d: 'Как оптимизировать сцены из Blender, чтобы они плавно крутились на смартфоне и повышали вовлечённость без потери скорости загрузки.',
    r2_t: 'Нейросети в работе иллюстратора', r2_d: 'Практический разбор использования ИИ для поиска цветовых референсов, генерации текстур и ускорения рутины при сохранении авторского стиля.',
    r3_t: 'Анатомия кликабельной карточки', r3_d: 'Визуальное исследование восприятия карточек товаров на Ozon и Wildberries: иерархия взгляда, контраст и работа со светом.',
    r4_t: 'Glassmorphism & Bento Grid', r4_d: 'Почему модульные сетки и многослойное матовое стекло стали главным стандартом для творческих портфолио и дашбордов.'
  },
  en: {
    nav_skills: 'Toolkit', nav_projects: 'Projects', nav_research: 'Research',
    hero_badge: '✨ UI/UX • 3D & Illustration • Creative Frontend',
    hero_title_1: 'I build things that', hero_title_2: 'work beautifully',
    hero_desc: 'Hi! I’m Zaira, a 3rd-year student at KESI College. I blend digital illustration, Blender 3D scenes, and thoughtful UI/UX with clean frontend code.',
    btn_works: 'Explore Projects', sec_skills: 'Creative & Tech Toolkit',
    sk1_t: 'UI/UX & Digital Art', sk1_d: 'Design systems, interactive prototypes, retouching, and custom graphics on a drawing tablet.',
    sk2_t: '3D & Visualization', sk2_d: 'Modeling stylized scenes, studio lighting, and web-ready 3D assets in Blender.',
    sk3_t: 'Creative Frontend', sk3_d: 'Turning static layouts into responsive web experiences with smooth micro-interactions.',
    sk4_t: 'Backend Fundamentals', sk4_d: 'Understanding data architecture and connecting expressive interfaces with server logic.',
    sec_projects: 'Selected Works & Labs',
    p1_t: 'Interactive 3D Artist Room', p1_d: 'A stylized isometric artist workspace modeled in Blender and adapted for interactive exploration right inside the browser.',
    p2_t: 'E-Commerce Card Studio', p2_d: 'Component system and high-converting marketplace product cards with custom retouching, lighting accents, and clean infographics.',
    p3_t: 'Digital Sketchbook Gallery', p3_d: 'Interactive web gallery showcasing drawing tablet illustrations with color palette breakdowns and process stages.',
    p4_t: 'Mood & Color Journal', p4_d: 'A visual emotion diary where every mood generates a unique color gradient and builds a personal monthly palette.',
    sec_research: 'Research & Visual Cases',
    r1_t: '3D Graphics in Modern Web', r1_d: 'How to optimize Blender scenes so they run smoothly on mobile devices and boost engagement without hurting load speed.',
    r2_t: 'AI Tools for Digital Illustrators', r2_d: 'Practical workflow for using generative AI in color studies and texture ideation while preserving a personal artistic style.',
    r3_t: 'Anatomy of a High-CTR Card', r3_d: 'Visual study of marketplace product cards: eye-tracking hierarchy, contrast, and studio lighting.',
    r4_t: 'Glassmorphism & Bento Grid', r4_d: 'Why modular Bento layouts and layered frosted glass have become the gold standard for creative portfolios.'
  }
};

let currentLang = 'ru';
const langBtn = document.getElementById('langBtn');
langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  langBtn.textContent = currentLang === 'ru' ? 'EN' : 'RU';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[currentLang][key]) el.textContent = dict[currentLang][key];
  });
});
