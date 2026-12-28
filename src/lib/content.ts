export type Lang = 'ru' | 'en';

export interface TitleLine {
  text: string;
  accent?: boolean;
}

export interface ProjectStep {
  title: string;
  text: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  num: string;
  category: string;
  year: string;
  title: string;
  short: string;
  cover: string;
  accent: string;
  palette: string[];
  meta: { role: string; tools: string; timeline: string; type: string };
  challenge: string;
  process: ProjectStep[];
  outcome: string;
  metrics: ProjectMetric[];
  tags: string[];
}

export interface NoteBlock {
  h: string;
  p: string;
}

export interface Hotspot {
  n: number;
  label: string;
  text: string;
}

export type NoteVisual = 'perf' | 'ai' | 'card' | 'glass';

export interface ResearchNote {
  id: string;
  code: string;
  kicker: string;
  title: string;
  short: string;
  readTime: string;
  tags: string[];
  visual: NoteVisual;
  body: NoteBlock[];
  takeaways: string[];
}

export interface Mood {
  id: string;
  name: string;
  caption: string;
  colors: [string, string, string, string];
  angle: number;
}

export interface Content {
  nav: {
    workshop: string;
    projects: string;
    research: string;
    playground: string;
    contact: string;
    menu: string;
    close: string;
    write: string;
  };
  hero: {
    badge: string;
    badgeNote: string;
    roles: string[];
    title: TitleLine[][];
    desc: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: { k: string; v: string }[];
    canvas: { sketch: string; render: string; hint: string; aria: string; cta: string };
    scroll: string;
  };
  marquee: string[];
  about: {
    kicker: string;
    title: string;
    accent: string;
    p1: string;
    p2: string;
    facts: { label: string; value: string }[];
    signature: string;
    photoCaption: string;
    photoBadge: string;
    sticker: string;
  };
  workshop: {
    kicker: string;
    title: string;
    intro: string;
    cards: { id: string; kicker: string; title: string; desc: string; tags: string[] }[];
    barsKicker: string;
    barsTitle: string;
    bars: { label: string; value: number }[];
    process: { kicker: string; title: string; steps: { n: string; t: string; d: string }[] };
    stack: { kicker: string; title: string; groups: { label: string; items: string[] }[] };
    pipeline: string[];
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    hint: string;
    hintTouch: string;
    open: string;
    items: Project[];
    modal: {
      challenge: string;
      process: string;
      outcome: string;
      palette: string;
      role: string;
      tools: string;
      timeline: string;
      type: string;
      close: string;
      prev: string;
      next: string;
      copyHint: string;
      copied: string;
    };
  };
  research: {
    kicker: string;
    title: string;
    intro: string;
    read: string;
    items: ResearchNote[];
    modal: { takeaways: string; close: string };
    visuals: {
      perf: { weight: string; fps: string; before: string; after: string };
      ai: { steps: string[]; note: string };
      card: { addToCart: string; price: string; hotspots: Hotspot[] };
      glass: { caption: string };
    };
  };
  playground: {
    kicker: string;
    title: string;
    accent: string;
    intro: string;
    pick: string;
    shuffle: string;
    copied: string;
    palette: string;
    week: string;
    weekNote: string;
    days: string[];
    moods: Mood[];
  };
  contact: {
    kicker: string;
    title: string;
    accent: string;
    text: string;
    email: string;
    write: string;
    copy: string;
    copied: string;
    links: { label: string; href: string }[];
  };
  footer: { rights: string; made: string; timeLabel: string; top: string };
  cursor: { view: string };
}

const EMAIL = 'zaira.aliskerova@gmail.com';

const ru: Content = {
  nav: {
    workshop: 'Мастерская',
    projects: 'Проекты',
    research: 'Исследования',
    playground: 'Песочница',
    contact: 'Контакты',
    menu: 'Меню',
    close: 'Закрыть',
    write: 'Написать',
  },
  hero: {
    badge: 'Открыта к стажировкам',
    badgeNote: 'Москва · 2026',
    roles: ['UI/UX-дизайнер', 'Цифровой художник', '3D-визионер', 'Creative Frontend'],
    title: [
      [{ text: 'Я делаю вещи,' }],
      [{ text: 'которые' }, { text: 'красиво', accent: true }],
      [{ text: 'работают.' }],
    ],
    desc: 'Привет! Я Заира, студентка 3 курса КЭСИ. Соединяю эстетику цифрового рисунка, 3D-графику в Blender и продуманные интерфейсы с живым кодом.',
    ctaPrimary: 'Смотреть проекты',
    ctaSecondary: 'GitHub Profile',
    facts: [
      { k: 'Сейчас', v: '3 курс КЭСИ' },
      { k: 'Фокус', v: 'UI/UX · 3D · Web' },
      { k: 'Языки', v: 'RU / EN' },
      { k: 'Формат', v: 'Стажировка · фриланс' },
    ],
    canvas: {
      sketch: 'Скетч',
      render: 'Рендер',
      hint: 'Потяните ползунок — скетч превратится в рендер',
      aria: 'Сравнение скетча и финального рендера',
      cta: 'Смотреть работы',
    },
    scroll: 'Листайте вниз',
  },
  marquee: [
    'UI/UX',
    'Цифровой арт',
    'Blender 3D',
    'Creative Frontend',
    'Иллюстрация',
    'React',
    'Figma',
    'Python',
    'Дизайн-системы',
    'Анимация',
  ],
  about: {
    kicker: '00 / Знакомство',
    title: 'Дизайнер, который доводит идею до кода',
    accent: 'до кода',
    p1: 'Мне нравится проходить путь целиком: от первого скетча на графическом планшете до финального рендера и живого интерфейса в браузере. Поэтому в моём портфолио рядом живут иллюстрации, 3D-сцены и React-компоненты.',
    p2: 'Учусь на 3 курсе КЭСИ в Москве, рисую на планшете, собираю сцены в Blender и превращаю макеты в отзывчивые сайты с аккуратными микро-анимациями.',
    facts: [
      { label: 'Сейчас', value: 'Дипломный проект и портфолио-лаборатория' },
      { label: 'Изучаю', value: 'Three.js, моушн и дизайн-системы' },
      { label: 'Ищу', value: 'Стажировку в продуктовой или креативной команде' },
      { label: 'Вне работы', value: 'Скетчбук, выставки и коллекция палитр' },
    ],
    signature: '— Заира',
    photoCaption: 'Zaira · Moscow',
    photoBadge: 'Creative Lab 2026',
    sticker: 'скетч → рендер → код',
  },
  workshop: {
    kicker: '01 / Мастерская',
    title: 'Творческая мастерская',
    intro: 'Четыре направления, между которыми я свободно переключаюсь: интерфейсы, цифровая графика, 3D и код.',
    cards: [
      {
        id: 'uiux',
        kicker: 'Design & Art',
        title: 'UI/UX & Цифровой арт',
        desc: 'Дизайн-системы, прототипирование, ретушь и иллюстрации на графическом планшете.',
        tags: ['Figma', 'Photoshop', 'Digital Tablet'],
      },
      {
        id: 'three',
        kicker: '3D Motion',
        title: '3D & Визуализация',
        desc: 'Моделирование стилизованных сцен, постановка света и рендер для веб-интерфейсов.',
        tags: ['Blender 3D', 'Lighting', 'Web 3D'],
      },
      {
        id: 'front',
        kicker: 'Frontend',
        title: 'Creative Frontend',
        desc: 'Превращаю статичные макеты в отзывчивые сайты с плавными микро-анимациями.',
        tags: ['HTML5 / CSS3', 'JavaScript', 'React'],
      },
      {
        id: 'back',
        kicker: 'Architecture',
        title: 'Логика и бэкенд-база',
        desc: 'Понимаю архитектуру данных и умею связывать красивый интерфейс с сервером.',
        tags: ['Python', 'Flask', 'Git / GitHub'],
      },
    ],
    barsKicker: 'Навыки',
    barsTitle: 'Уверенность в инструментах',
    bars: [
      { label: 'Дизайн-системы', value: 92 },
      { label: 'Иллюстрация', value: 88 },
      { label: '3D и свет', value: 80 },
      { label: 'Фронтенд', value: 84 },
    ],
    process: {
      kicker: 'Process',
      title: 'Как рождается проект',
      steps: [
        { n: '01', t: 'Исследую', d: 'Разбираю задачу, аудиторию и референсы, собираю мудборд.' },
        { n: '02', t: 'Скетчу', d: 'Быстрые эскизы на планшете: композиция, свет, настроение.' },
        { n: '03', t: 'Прототипирую', d: 'Собираю макет и дизайн-систему в Figma, проверяю сценарии.' },
        { n: '04', t: 'Оживляю', d: 'Переношу в код, добавляю анимации и проверяю на разных экранах.' },
      ],
    },
    stack: {
      kicker: 'Stack',
      title: 'Рабочий стек',
      groups: [
        { label: 'Дизайн и арт', items: ['Figma', 'Photoshop', 'Digital Tablet', 'Ретушь'] },
        { label: '3D', items: ['Blender', 'Свет и рендер', 'Three.js'] },
        { label: 'Код', items: ['HTML5 / CSS3', 'JavaScript', 'React', 'Python', 'Flask', 'Git'] },
      ],
    },
    pipeline: ['Интерфейс', 'Запрос', 'Логика', 'Хранение'],
  },
  projects: {
    kicker: '02 / Избранное',
    title: 'Проекты и эксперименты',
    intro: 'Четыре работы, в которых дизайн, 3D и код встретились на одном холсте.',
    hint: 'Наведите на строку — появится превью. Нажмите, чтобы открыть кейс.',
    hintTouch: 'Нажмите на строку, чтобы открыть кейс',
    open: 'Открыть кейс',
    items: [
      {
        id: 'room',
        num: '01',
        category: 'Blender + Web',
        year: '2025',
        title: 'Interactive 3D Artist Room',
        short:
          'Стилизованная изометрическая 3D-комната художника, смоделированная в Blender и адаптированная для интерактивного просмотра в браузере.',
        cover: '/images/p-room.jpg',
        accent: '#3ee6a8',
        palette: ['#0B3B2E', '#3EE6A8', '#FFC24B', '#F4EFE3'],
        meta: {
          role: '3D-моделирование, свет, веб-интеграция',
          tools: 'Blender, Three.js, Figma',
          timeline: '4 недели',
          type: 'Pet-проект',
        },
        challenge:
          'Собрать комнату-портфолио, которую можно крутить прямо в браузере: атмосферную, лёгкую и понятную без инструкций.',
        process: [
          { title: 'Блокинг', text: 'Собрала изометрию в Blender: пропорции, черновые объёмы и композицию сцены.' },
          {
            title: 'Свет и материалы',
            text: 'Поставила тёплый янтарный ключевой свет и изумрудные акценты, настроила стилизованные материалы.',
          },
          {
            title: 'Оптимизация',
            text: 'Упростила геометрию, запечатала текстуры и собрала лёгкий GLB-ассет для веба.',
          },
          {
            title: 'Веб-сцена',
            text: 'Подключила Three.js: плавная орбита камеры, хотспоты с историями предметов и адаптация под мобильные.',
          },
        ],
        outcome:
          'Комната превратилась в интерактивный рассказ о мастерской: предметы можно нажимать и узнавать, как они появились.',
        metrics: [
          { value: '3 МБ', label: 'вес сцены' },
          { value: '60 FPS', label: 'на ноутбуке' },
          { value: '7', label: 'хотспотов' },
        ],
        tags: ['Blender', 'Three.js', '3D UI'],
      },
      {
        id: 'cards',
        num: '02',
        category: 'Figma + Photoshop',
        year: '2025',
        title: 'E-Commerce Card Studio',
        short:
          'Система компонентов и серия продающих карточек для маркетплейсов с авторской ретушью, световыми акцентами и чистой инфографикой.',
        cover: '/images/p-cards.jpg',
        accent: '#ffc24b',
        palette: ['#1B1204', '#FFC24B', '#FF8E6B', '#FFF6E4'],
        meta: {
          role: 'Арт-дирекшн, ретушь, инфографика',
          tools: 'Figma, Photoshop',
          timeline: '3 недели',
          type: 'Коммерческая практика',
        },
        challenge:
          'Сделать карточки товара, которые останавливают скролл на маркетплейсе и читаются за две секунды.',
        process: [
          {
            title: 'Разбор полок',
            text: 'Изучила конкурентов и поняла, чего не хватает карточкам: воздуха, света и одной главной мысли.',
          },
          {
            title: 'Модульная сетка',
            text: 'Собрала в Figma систему компонентов с auto layout под три категории товаров.',
          },
          {
            title: 'Ретушь и свет',
            text: 'Обработала фото в Photoshop: чистый фон, объём, мягкие тени и цветовые акценты.',
          },
          {
            title: 'Инфографика',
            text: 'Упаковала выгоды в короткие подписи, крупные цифры и единый визуальный ритм.',
          },
        ],
        outcome:
          'Получилась система из 12 шаблонов: новая карточка собирается за 20 минут и выглядит частью одной коллекции.',
        metrics: [
          { value: '12', label: 'шаблонов' },
          { value: '−40%', label: 'времени на сборку' },
          { value: '3', label: 'категории товаров' },
        ],
        tags: ['Figma Auto Layout', 'Photoshop', 'Visuals'],
      },
      {
        id: 'sketch',
        num: '03',
        category: 'Digital Art + UI',
        year: '2024–2025',
        title: 'Digital Sketchbook Gallery',
        short:
          'Интерактивная веб-галерея иллюстраций с графического планшета с автоматическим разбором цветовых палитр и этапов отрисовки.',
        cover: '/images/p-sketch.jpg',
        accent: '#ff8e6b',
        palette: ['#2B1220', '#FF8E6B', '#FFC9A8', '#F4EFE3'],
        meta: {
          role: 'Иллюстрация, UI, фронтенд',
          tools: 'Photoshop, JavaScript, CSS Grid',
          timeline: '5 недель',
          type: 'Учебный проект',
        },
        challenge:
          'Показать не только финальные иллюстрации, но и сам путь: скетч, лайн, цвет и финальный рендер.',
        process: [
          {
            title: 'Отбор работ',
            text: 'Собрала серию иллюстраций с планшета и сохранила промежуточные этапы каждой.',
          },
          {
            title: 'Палитры',
            text: 'Написала скрипт, который вытаскивает основные цвета прямо из изображения.',
          },
          {
            title: 'Галерея',
            text: 'Сверстала адаптивную сетку с фильтрами по настроению и плавными переходами.',
          },
          {
            title: 'Карточка работы',
            text: 'Добавила слайдер этапов и палитру, чтобы процесс можно было листать, как в скетчбуке.',
          },
        ],
        outcome:
          'Галерея превратилась в цифровой скетчбук: каждая работа раскрывается постепенно и показывает, как она сделана.',
        metrics: [
          { value: '24', label: 'работы' },
          { value: '4', label: 'этапа у каждой' },
          { value: '5', label: 'цветовых фильтров' },
        ],
        tags: ['Illustration', 'CSS Grid', 'JavaScript'],
      },
      {
        id: 'mood',
        num: '04',
        category: 'Frontend + Python',
        year: '2025',
        title: 'Mood & Color Journal',
        short:
          'Визуальный дневник настроения, где каждая эмоция превращается в генеративный градиент и формирует персональную карту месяца.',
        cover: '/images/p-mood.jpg',
        accent: '#9d8cff',
        palette: ['#1A1033', '#9D8CFF', '#3EE6A8', '#F4EFE3'],
        meta: {
          role: 'Концепция, UI, фронтенд, бэкенд',
          tools: 'Figma, JavaScript, Python, Flask',
          timeline: '6 недель',
          type: 'Личный проект',
        },
        challenge:
          'Придумать, как превратить ежедневные эмоции в визуальный дневник, который хочется заполнять каждый день.',
        process: [
          {
            title: 'Исследование',
            text: 'Изучила, как цвет и градиент передают настроение, и собрала шесть базовых эмоций.',
          },
          {
            title: 'Генератор',
            text: 'Придумала правило: эмоция и время суток превращаются в палитру, угол и мягкость градиента.',
          },
          {
            title: 'Интерфейс',
            text: 'Сделала карту месяца, карточку дня и ленту записей с плавными переходами.',
          },
          {
            title: 'Бэкенд',
            text: 'Подняла Flask-сервер: записи сохраняются, а статистика собирается в цветную карту.',
          },
        ],
        outcome:
          'Получился дневник, где месяц складывается в личную цветовую карту — а его мини-версию можно потрогать в песочнице ниже.',
        metrics: [
          { value: '6', label: 'базовых эмоций' },
          { value: '30', label: 'дней в карте' },
          { value: '1 клик', label: 'на запись' },
        ],
        tags: ['UI Design', 'JavaScript', 'Python'],
      },
    ],
    modal: {
      challenge: 'Задача',
      process: 'Процесс',
      outcome: 'Результат',
      palette: 'Палитра',
      role: 'Роль',
      tools: 'Инструменты',
      timeline: 'Срок',
      type: 'Тип',
      close: 'Закрыть',
      prev: 'Предыдущий',
      next: 'Следующий',
      copyHint: 'нажмите, чтобы скопировать',
      copied: 'Скопировано',
    },
  },
  research: {
    kicker: '03 / Заметки',
    title: 'Исследования и дизайн-кейсы',
    intro: 'Наблюдения на стыке 3D, ИИ, e-commerce и интерфейсов — с выводами, которые я применяю в работе.',
    read: 'Читать заметку',
    items: [
      {
        id: 'web3d',
        code: 'Case A',
        kicker: '3D Trends',
        title: '3D-графика в современном вебе',
        short:
          'Как оптимизировать сцены из Blender, чтобы они плавно крутились на смартфоне и повышали вовлечённость без потери скорости загрузки.',
        readTime: '4 мин чтения',
        tags: ['Blender', 'Performance'],
        visual: 'perf',
        body: [
          {
            h: 'Проблема',
            p: 'Красивая сцена из Blender легко весит 20–40 МБ. На смартфоне она грузится вечность, греет устройство и отпугивает посетителя раньше, чем он увидит первый кадр.',
          },
          {
            h: 'Что я делаю',
            p: 'Считаю полигоны под задачу: для веба важнее силуэт и свет, чем идеальная сетка. Запекаю освещение и материалы в текстуры, убираю невидимые грани и собираю лёгкий GLB.',
          },
          {
            h: 'Загрузка',
            p: 'Сцена грузится лениво, после первого экрана, а на слабых устройствах показывается статичный рендер-превью. Пользователь видит красоту сразу и получает интерактив, когда он готов.',
          },
          {
            h: 'Вывод',
            p: '3D в вебе — это не про мегабайты, а про ощущение лёгкости. Когда сцена летает на телефоне, она становится частью интерфейса, а не аттракционом.',
          },
        ],
        takeaways: [
          'Полигоны — под задачу, а не «чем больше, тем лучше»',
          'Свет и материалы запекаются в текстуры',
          'Ленивая загрузка и статичное превью на слабых устройствах',
        ],
      },
      {
        id: 'ai',
        code: 'Case B',
        kicker: 'AI & Art',
        title: 'Нейросети в работе иллюстратора',
        short:
          'Практический разбор использования ИИ для поиска цветовых референсов, генерации текстур и ускорения рутины при сохранении авторского стиля.',
        readTime: '5 мин чтения',
        tags: ['Concept Art', 'Workflow'],
        visual: 'ai',
        body: [
          {
            h: 'Позиция',
            p: 'Для меня нейросеть — это ассистент, а не автор. Она берёт на себя рутину и расширяет пространство вариантов, но решение о свете, композиции и настроении остаётся за мной.',
          },
          {
            h: 'Где помогает',
            p: 'Быстрые мудборды и цветовые референсы, черновые текстуры для 3D, варианты фонов и проверка композиции до того, как я возьму планшет.',
          },
          {
            h: 'Где мешает',
            p: 'Если доверить ИИ финальный лайн, работа теряет характер. Поэтому финальный рисунок я всегда делаю сама — со своими кистями, палитрой и ошибками, которые и делают стиль живым.',
          },
          {
            h: 'Вывод',
            p: 'ИИ ускоряет путь к идее, но не заменяет вкус. Чем больше генеративных картинок вокруг, тем ценнее узнаваемая рука.',
          },
        ],
        takeaways: [
          'ИИ — для референсов, текстур и рутины',
          'Финальный лайн и цвет — только авторские',
          'Скорость без потери стиля: свой набор кистей и палитр',
        ],
      },
      {
        id: 'card',
        code: 'Case C',
        kicker: 'UX Analytics',
        title: 'Анатомия кликабельной карточки',
        short:
          'Визуальное исследование восприятия карточек товаров на Ozon и Wildberries: иерархия взгляда, контраст и работа со светом.',
        readTime: '4 мин чтения',
        tags: ['E-Commerce', 'Typography'],
        visual: 'card',
        body: [
          {
            h: 'Как смотрит покупатель',
            p: 'Взгляд на карточку в ленте маркетплейса длится меньше секунды. За это время глаз успевает зацепиться за товар, прочитать одну строку и решить, стоит ли задерживаться.',
          },
          {
            h: 'Четыре зоны',
            p: 'Я выделила четыре зоны внимания: сам товар в фокусе, заголовок-выгода, свет и контраст фона, цена и кнопка. Каждая зона должна читаться отдельно, даже если прищуриться.',
          },
          {
            h: 'Свет и контраст',
            p: 'Товар должен быть самым контрастным пятном на карточке. Фон — спокойный, свет — мягкий, акценты — точечные: одна яркая деталь работает лучше трёх.',
          },
          {
            h: 'Вывод',
            p: 'Кликабельная карточка — это не набор украшений, а иерархия. Сначала товар, потом выгода, потом действие.',
          },
        ],
        takeaways: [
          'Товар — самое контрастное пятно карточки',
          'Одна выгода = одна короткая строка',
          'Цена и CTA — в конце взгляда, но всегда заметны',
        ],
      },
      {
        id: 'glass',
        code: 'Case D',
        kicker: 'UI Systems',
        title: 'Glassmorphism & Bento Grid',
        short:
          'Почему модульные сетки и многослойное матовое стекло стали главным стандартом для творческих портфолио и дашбордов.',
        readTime: '3 мин чтения',
        tags: ['Figma', 'UI Architecture'],
        visual: 'glass',
        body: [
          {
            h: 'Почему стекло',
            p: 'Матовое стекло добавляет интерфейсу глубину: сквозь панель просвечивает фон, и страница кажется многослойной. Но стекло работает только тогда, когда за ним есть что размывать.',
          },
          {
            h: 'Правила bento',
            p: 'Bento-сетка — это конструктор: ячейки разного размера складываются в ритм. Одна ячейка — одна мысль, один акцент и достаточно воздуха вокруг.',
          },
          {
            h: 'Баланс',
            p: 'Стекло и bento легко перегрузить. Я оставляю один яркий акцент на экран, слежу за контрастом текста и добавляю тонкие границы, чтобы панели не растворялись.',
          },
          {
            h: 'Вывод',
            p: 'Bento даёт структуру, стекло — настроение. Вместе они превращают скучную сетку в сцену, по которой хочется кликать.',
          },
        ],
        takeaways: [
          'Стекло — только поверх выразительного фона',
          'Одна ячейка bento = одна мысль',
          'Один яркий акцент на экран',
        ],
      },
    ],
    modal: { takeaways: 'Главное', close: 'Закрыть' },
    visuals: {
      perf: { weight: 'Вес сцены', fps: 'FPS на смартфоне', before: 'было', after: 'стало' },
      ai: { steps: ['Промпт', 'Референс', 'Свой стиль'], note: 'ИИ — ассистент, а не автор' },
      card: {
        addToCart: 'В корзину',
        price: '2 490 ₽',
        hotspots: [
          { n: 1, label: 'Товар в фокусе', text: 'Крупно, с мягким светом и чистым фоном.' },
          { n: 2, label: 'Выгода одной строкой', text: 'Коротко и по делу — максимум 4–5 слов.' },
          { n: 3, label: 'Контраст и свет', text: 'Фон спокойный, акцент — точечный.' },
          { n: 4, label: 'Цена и CTA', text: 'Заметны, но не спорят с товаром.' },
        ],
      },
      glass: { caption: 'bento + glass' },
    },
  },
  playground: {
    kicker: '04 / Песочница',
    title: 'Микшер настроения',
    accent: 'настроения',
    intro:
      'Мини-версия проекта Mood & Color Journal прямо в браузере: выберите эмоцию — я соберу градиент, палитру и карту недели.',
    pick: 'Выберите настроение',
    shuffle: 'Случайно',
    copied: 'HEX скопирован',
    palette: 'Палитра',
    week: 'Карта недели',
    weekNote: 'Семь дней — семь оттенков одного настроения',
    days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    moods: [
      {
        id: 'morning',
        name: 'Утро',
        caption: 'мягкий свет и первый кофе',
        colors: ['#FFE7B8', '#FFC24B', '#FF8E6B', '#3EE6A8'],
        angle: 135,
      },
      {
        id: 'focus',
        name: 'Фокус',
        caption: 'ясная голова и ровный ритм',
        colors: ['#0B3B2E', '#0F8F68', '#3EE6A8', '#D9FFF0'],
        angle: 160,
      },
      {
        id: 'chaos',
        name: 'Хаос',
        caption: 'дедлайн, который стал творчеством',
        colors: ['#2B1220', '#FF8E6B', '#FFC24B', '#9D8CFF'],
        angle: 45,
      },
      {
        id: 'calm',
        name: 'Тишина',
        caption: 'медленный вечер без уведомлений',
        colors: ['#0E2233', '#2E6F8F', '#9AD7E8', '#F4EFE3'],
        angle: 200,
      },
      {
        id: 'inspire',
        name: 'Вдохновение',
        caption: 'идея, которую хочется записать',
        colors: ['#1A1033', '#9D8CFF', '#FF8E6B', '#FFE7B8'],
        angle: 120,
      },
      {
        id: 'night',
        name: 'Вечер',
        caption: 'тёплый свет лампы и любимый плейлист',
        colors: ['#141024', '#4B3B8F', '#FFC24B', '#FF8E6B'],
        angle: 170,
      },
    ],
  },
  contact: {
    kicker: '05 / Контакт',
    title: 'Давайте сделаем что-то красивое',
    accent: 'красивое',
    text: 'Открыта к стажировкам, учебным коллаборациям и интересным фриланс-задачам: интерфейсы, иллюстрации, 3D и сайты, которые хочется листать.',
    email: EMAIL,
    write: 'Написать письмо',
    copy: 'Скопировать почту',
    copied: 'Почта скопирована',
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Figma', href: 'https://figma.com' },
    ],
  },
  footer: {
    rights: '© 2026 Zaira Aliskerova · КЭСИ, Москва',
    made: 'Собрано вручную: React, TypeScript и много градиентов',
    timeLabel: 'В Москве сейчас',
    top: 'Наверх',
  },
  cursor: { view: 'смотреть' },
};

const en: Content = {
  nav: {
    workshop: 'Workshop',
    projects: 'Projects',
    research: 'Research',
    playground: 'Playground',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    write: 'Say hi',
  },
  hero: {
    badge: 'Open to internships',
    badgeNote: 'Moscow · 2026',
    roles: ['UI/UX Designer', 'Digital Artist', '3D Visualizer', 'Creative Frontend'],
    title: [
      [{ text: 'I build things' }],
      [{ text: 'that work' }],
      [{ text: 'beautifully.', accent: true }],
    ],
    desc: 'Hi! I’m Zaira, a 3rd-year student at KESI College. I blend digital illustration, Blender 3D scenes, and thoughtful UI/UX with clean frontend code.',
    ctaPrimary: 'Explore Projects',
    ctaSecondary: 'GitHub Profile',
    facts: [
      { k: 'Now', v: '3rd year at KESI' },
      { k: 'Focus', v: 'UI/UX · 3D · Web' },
      { k: 'Languages', v: 'RU / EN' },
      { k: 'Open for', v: 'Internships · freelance' },
    ],
    canvas: {
      sketch: 'Sketch',
      render: 'Render',
      hint: 'Drag the slider — watch the sketch turn into a render',
      aria: 'Sketch vs final render comparison',
      cta: 'Explore works',
    },
    scroll: 'Scroll down',
  },
  marquee: [
    'UI/UX',
    'Digital Art',
    'Blender 3D',
    'Creative Frontend',
    'Illustration',
    'React',
    'Figma',
    'Python',
    'Design Systems',
    'Motion',
  ],
  about: {
    kicker: '00 / Intro',
    title: 'A designer who ships ideas to code',
    accent: 'to code',
    p1: 'I love owning the whole journey: from the first sketch on a drawing tablet to the final render and a living interface in the browser. That’s why illustrations, 3D scenes and React components sit side by side in my portfolio.',
    p2: 'I’m a 3rd-year student at KESI College in Moscow. I draw on a tablet, build scenes in Blender, and turn layouts into responsive websites with careful micro-interactions.',
    facts: [
      { label: 'Now', value: 'Graduation project and a portfolio lab' },
      { label: 'Learning', value: 'Three.js, motion and design systems' },
      { label: 'Looking for', value: 'An internship in a product or creative team' },
      { label: 'Off-screen', value: 'Sketchbook, exhibitions and a palette collection' },
    ],
    signature: '— Zaira',
    photoCaption: 'Zaira · Moscow',
    photoBadge: 'Creative Lab 2026',
    sticker: 'sketch → render → code',
  },
  workshop: {
    kicker: '01 / Workshop',
    title: 'Creative & Tech Toolkit',
    intro: 'Four disciplines I move between freely: interfaces, digital art, 3D and code.',
    cards: [
      {
        id: 'uiux',
        kicker: 'Design & Art',
        title: 'UI/UX & Digital Art',
        desc: 'Design systems, interactive prototypes, retouching, and custom graphics on a drawing tablet.',
        tags: ['Figma', 'Photoshop', 'Digital Tablet'],
      },
      {
        id: 'three',
        kicker: '3D Motion',
        title: '3D & Visualization',
        desc: 'Modeling stylized scenes, studio lighting, and web-ready 3D assets in Blender.',
        tags: ['Blender 3D', 'Lighting', 'Web 3D'],
      },
      {
        id: 'front',
        kicker: 'Frontend',
        title: 'Creative Frontend',
        desc: 'Turning static layouts into responsive web experiences with smooth micro-interactions.',
        tags: ['HTML5 / CSS3', 'JavaScript', 'React'],
      },
      {
        id: 'back',
        kicker: 'Architecture',
        title: 'Backend Fundamentals',
        desc: 'Understanding data architecture and connecting expressive interfaces with server logic.',
        tags: ['Python', 'Flask', 'Git / GitHub'],
      },
    ],
    barsKicker: 'Skills',
    barsTitle: 'Tool confidence',
    bars: [
      { label: 'Design systems', value: 92 },
      { label: 'Illustration', value: 88 },
      { label: '3D & lighting', value: 80 },
      { label: 'Frontend', value: 84 },
    ],
    process: {
      kicker: 'Process',
      title: 'How a project is born',
      steps: [
        { n: '01', t: 'Research', d: 'I unpack the task, audience and references, then build a moodboard.' },
        { n: '02', t: 'Sketch', d: 'Quick tablet sketches: composition, light, mood.' },
        { n: '03', t: 'Prototype', d: 'I assemble the layout and a design system in Figma and test user flows.' },
        { n: '04', t: 'Bring to life', d: 'I move it into code, add motion and check it across screens.' },
      ],
    },
    stack: {
      kicker: 'Stack',
      title: 'Working stack',
      groups: [
        { label: 'Design & art', items: ['Figma', 'Photoshop', 'Digital Tablet', 'Retouching'] },
        { label: '3D', items: ['Blender', 'Lighting & render', 'Three.js'] },
        { label: 'Code', items: ['HTML5 / CSS3', 'JavaScript', 'React', 'Python', 'Flask', 'Git'] },
      ],
    },
    pipeline: ['Interface', 'Request', 'Logic', 'Storage'],
  },
  projects: {
    kicker: '02 / Selected',
    title: 'Selected Works & Labs',
    intro: 'Four projects where design, 3D and code met on one canvas.',
    hint: 'Hover a row for a preview. Click to open the case.',
    hintTouch: 'Tap a row to open the case',
    open: 'Open case',
    items: [
      {
        id: 'room',
        num: '01',
        category: 'Blender + Web',
        year: '2025',
        title: 'Interactive 3D Artist Room',
        short:
          'A stylized isometric artist workspace modeled in Blender and adapted for interactive exploration right inside the browser.',
        cover: '/images/p-room.jpg',
        accent: '#3ee6a8',
        palette: ['#0B3B2E', '#3EE6A8', '#FFC24B', '#F4EFE3'],
        meta: {
          role: '3D modeling, lighting, web integration',
          tools: 'Blender, Three.js, Figma',
          timeline: '4 weeks',
          type: 'Pet project',
        },
        challenge:
          'Build a portfolio room you can orbit right in the browser — atmospheric, lightweight and clear without instructions.',
        process: [
          { title: 'Blockout', text: 'Built the isometric scene in Blender: proportions, rough volumes and composition.' },
          {
            title: 'Light & materials',
            text: 'Set a warm amber key light with emerald accents and tuned stylized materials.',
          },
          {
            title: 'Optimization',
            text: 'Simplified geometry, baked textures and exported a lightweight GLB asset for the web.',
          },
          {
            title: 'Web scene',
            text: 'Wired it up in Three.js: smooth camera orbit, story hotspots and a mobile-friendly layout.',
          },
        ],
        outcome:
          'The room became an interactive story about the studio: every object can be tapped to learn how it was made.',
        metrics: [
          { value: '3 MB', label: 'scene weight' },
          { value: '60 FPS', label: 'on a laptop' },
          { value: '7', label: 'hotspots' },
        ],
        tags: ['Blender', 'Three.js', '3D UI'],
      },
      {
        id: 'cards',
        num: '02',
        category: 'Figma + Photoshop',
        year: '2025',
        title: 'E-Commerce Card Studio',
        short:
          'Component system and high-converting marketplace product cards with custom retouching, lighting accents, and clean infographics.',
        cover: '/images/p-cards.jpg',
        accent: '#ffc24b',
        palette: ['#1B1204', '#FFC24B', '#FF8E6B', '#FFF6E4'],
        meta: {
          role: 'Art direction, retouching, infographics',
          tools: 'Figma, Photoshop',
          timeline: '3 weeks',
          type: 'Commercial practice',
        },
        challenge: 'Design product cards that stop the scroll on marketplaces and read in two seconds.',
        process: [
          {
            title: 'Shelf research',
            text: 'Studied competitors and found what cards lacked: air, light and one clear message.',
          },
          {
            title: 'Modular grid',
            text: 'Built a component system in Figma with auto layout for three product categories.',
          },
          {
            title: 'Retouch & light',
            text: 'Retouched photos in Photoshop: clean background, volume, soft shadows and color accents.',
          },
          {
            title: 'Infographics',
            text: 'Packed benefits into short captions, bold numbers and one consistent visual rhythm.',
          },
        ],
        outcome:
          'The result is a system of 12 templates: a new card takes 20 minutes and still looks part of one collection.',
        metrics: [
          { value: '12', label: 'templates' },
          { value: '−40%', label: 'assembly time' },
          { value: '3', label: 'product categories' },
        ],
        tags: ['Figma Auto Layout', 'Photoshop', 'Visuals'],
      },
      {
        id: 'sketch',
        num: '03',
        category: 'Digital Art + UI',
        year: '2024–2025',
        title: 'Digital Sketchbook Gallery',
        short:
          'Interactive web gallery showcasing drawing tablet illustrations with color palette breakdowns and process stages.',
        cover: '/images/p-sketch.jpg',
        accent: '#ff8e6b',
        palette: ['#2B1220', '#FF8E6B', '#FFC9A8', '#F4EFE3'],
        meta: {
          role: 'Illustration, UI, frontend',
          tools: 'Photoshop, JavaScript, CSS Grid',
          timeline: '5 weeks',
          type: 'College project',
        },
        challenge: 'Show not only final illustrations but the journey itself: sketch, line art, color and final render.',
        process: [
          {
            title: 'Curating works',
            text: 'Gathered a series of tablet illustrations and kept the intermediate stages of each.',
          },
          {
            title: 'Palettes',
            text: 'Wrote a script that extracts the dominant colors straight from each image.',
          },
          {
            title: 'Gallery',
            text: 'Built a responsive grid with mood filters and smooth transitions.',
          },
          {
            title: 'Artwork card',
            text: 'Added a process slider and palette so the making of each piece can be browsed like a sketchbook.',
          },
        ],
        outcome:
          'The gallery became a digital sketchbook: every piece unfolds step by step and shows how it was made.',
        metrics: [
          { value: '24', label: 'artworks' },
          { value: '4', label: 'stages each' },
          { value: '5', label: 'color filters' },
        ],
        tags: ['Illustration', 'CSS Grid', 'JavaScript'],
      },
      {
        id: 'mood',
        num: '04',
        category: 'Frontend + Python',
        year: '2025',
        title: 'Mood & Color Journal',
        short:
          'A visual emotion diary where every mood generates a unique color gradient and builds a personal monthly palette.',
        cover: '/images/p-mood.jpg',
        accent: '#9d8cff',
        palette: ['#1A1033', '#9D8CFF', '#3EE6A8', '#F4EFE3'],
        meta: {
          role: 'Concept, UI, frontend, backend',
          tools: 'Figma, JavaScript, Python, Flask',
          timeline: '6 weeks',
          type: 'Personal project',
        },
        challenge:
          'Figure out how to turn everyday emotions into a visual diary people actually want to fill in.',
        process: [
          {
            title: 'Research',
            text: 'Studied how color and gradients carry mood and defined six base emotions.',
          },
          {
            title: 'Generator',
            text: 'Designed a rule: emotion and time of day become a palette, gradient angle and softness.',
          },
          {
            title: 'Interface',
            text: 'Created a month map, a day card and a feed of entries with smooth transitions.',
          },
          {
            title: 'Backend',
            text: 'Set up a Flask server: entries are stored and stats roll up into a colorful map.',
          },
        ],
        outcome:
          'A diary where a whole month folds into a personal color map — and a mini version of it lives in the playground below.',
        metrics: [
          { value: '6', label: 'base emotions' },
          { value: '30', label: 'days on the map' },
          { value: '1 tap', label: 'per entry' },
        ],
        tags: ['UI Design', 'JavaScript', 'Python'],
      },
    ],
    modal: {
      challenge: 'Challenge',
      process: 'Process',
      outcome: 'Outcome',
      palette: 'Palette',
      role: 'Role',
      tools: 'Tools',
      timeline: 'Timeline',
      type: 'Type',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
      copyHint: 'click to copy',
      copied: 'Copied',
    },
  },
  research: {
    kicker: '03 / Notes',
    title: 'Research & Visual Cases',
    intro: 'Observations where 3D, AI, e-commerce and interfaces meet — with takeaways I use in my work.',
    read: 'Read the note',
    items: [
      {
        id: 'web3d',
        code: 'Case A',
        kicker: '3D Trends',
        title: '3D Graphics in Modern Web',
        short:
          'How to optimize Blender scenes so they run smoothly on mobile devices and boost engagement without hurting load speed.',
        readTime: '4 min read',
        tags: ['Blender', 'Performance'],
        visual: 'perf',
        body: [
          {
            h: 'The problem',
            p: 'A beautiful Blender scene easily weighs 20–40 MB. On a phone it takes forever to load, heats the device and scares visitors away before they see the first frame.',
          },
          {
            h: 'What I do',
            p: 'I budget polygons for the job: on the web, silhouette and light matter more than a perfect mesh. I bake lighting and materials into textures, drop hidden faces and export a light GLB.',
          },
          {
            h: 'Loading',
            p: 'The scene loads lazily after the first screen, and weak devices get a static render preview. People see the beauty instantly and get the interactive version when it’s ready.',
          },
          {
            h: 'Takeaway',
            p: '3D on the web is not about megabytes — it’s about the feeling of lightness. When a scene flies on a phone, it becomes part of the interface instead of a sideshow.',
          },
        ],
        takeaways: [
          'Budget polygons for the job, not for bragging',
          'Bake light and materials into textures',
          'Lazy loading plus a static preview on weak devices',
        ],
      },
      {
        id: 'ai',
        code: 'Case B',
        kicker: 'AI & Art',
        title: 'AI Tools for Digital Illustrators',
        short:
          'Practical workflow for using generative AI in color studies and texture ideation while preserving a personal artistic style.',
        readTime: '5 min read',
        tags: ['Concept Art', 'Workflow'],
        visual: 'ai',
        body: [
          {
            h: 'Stance',
            p: 'To me, AI is an assistant, not the author. It takes over routine and widens the option space, but decisions about light, composition and mood stay with me.',
          },
          {
            h: 'Where it helps',
            p: 'Fast moodboards and color references, rough textures for 3D, background options and composition checks before I even pick up the tablet.',
          },
          {
            h: 'Where it hurts',
            p: 'Hand the final line art to AI and the work loses its character. So the final drawing is always mine — my brushes, my palette and the little mistakes that make a style feel alive.',
          },
          {
            h: 'Takeaway',
            p: 'AI speeds up the road to an idea but can’t replace taste. The more generated images surround us, the more valuable a recognizable hand becomes.',
          },
        ],
        takeaways: [
          'AI for references, textures and routine',
          'Final line and color stay authored',
          'Speed without losing style: your own brushes and palette',
        ],
      },
      {
        id: 'card',
        code: 'Case C',
        kicker: 'UX Analytics',
        title: 'Anatomy of a High-CTR Card',
        short:
          'Visual study of marketplace product cards: eye-tracking hierarchy, contrast, and studio lighting.',
        readTime: '4 min read',
        tags: ['E-Commerce', 'Typography'],
        visual: 'card',
        body: [
          {
            h: 'How shoppers look',
            p: 'A glance at a marketplace card lasts under a second. In that time the eye catches the product, reads one line and decides whether to stay.',
          },
          {
            h: 'Four zones',
            p: 'I identified four attention zones: the product in focus, the benefit headline, background light and contrast, and finally price plus button. Each zone should read on its own, even if you squint.',
          },
          {
            h: 'Light & contrast',
            p: 'The product must be the most contrasty spot on the card. Calm background, soft light, pinpoint accents: one bright detail works better than three.',
          },
          {
            h: 'Takeaway',
            p: 'A clickable card is not a pile of decorations — it’s hierarchy. Product first, benefit second, action last.',
          },
        ],
        takeaways: [
          'The product is the most contrasty spot',
          'One benefit equals one short line',
          'Price and CTA close the glance but stay visible',
        ],
      },
      {
        id: 'glass',
        code: 'Case D',
        kicker: 'UI Systems',
        title: 'Glassmorphism & Bento Grid',
        short:
          'Why modular Bento layouts and layered frosted glass have become the gold standard for creative portfolios.',
        readTime: '3 min read',
        tags: ['Figma', 'UI Architecture'],
        visual: 'glass',
        body: [
          {
            h: 'Why glass',
            p: 'Frosted glass adds depth: the background glows through a panel and the page feels layered. But glass only works when there is something worth blurring behind it.',
          },
          {
            h: 'Bento rules',
            p: 'A bento grid is a construction kit: cells of different sizes lock into a rhythm. One cell — one idea, one accent and enough air around it.',
          },
          {
            h: 'Balance',
            p: 'Glass and bento are easy to overload. I keep one bright accent per screen, watch text contrast and add hairline borders so panels don’t dissolve.',
          },
          {
            h: 'Takeaway',
            p: 'Bento gives structure, glass gives mood. Together they turn a boring grid into a stage you want to click around.',
          },
        ],
        takeaways: [
          'Glass only over an expressive background',
          'One bento cell equals one idea',
          'One bright accent per screen',
        ],
      },
    ],
    modal: { takeaways: 'Key takeaways', close: 'Close' },
    visuals: {
      perf: { weight: 'Scene weight', fps: 'FPS on a phone', before: 'before', after: 'after' },
      ai: { steps: ['Prompt', 'Reference', 'Own style'], note: 'AI is an assistant, not the author' },
      card: {
        addToCart: 'Add to cart',
        price: '$29',
        hotspots: [
          { n: 1, label: 'Product in focus', text: 'Large, softly lit, on a clean background.' },
          { n: 2, label: 'One-line benefit', text: 'Short and useful — four or five words max.' },
          { n: 3, label: 'Contrast & light', text: 'Calm background, pinpoint accent.' },
          { n: 4, label: 'Price & CTA', text: 'Visible, but never louder than the product.' },
        ],
      },
      glass: { caption: 'bento + glass' },
    },
  },
  playground: {
    kicker: '04 / Playground',
    title: 'Mood mixer',
    accent: 'mixer',
    intro:
      'A mini version of the Mood & Color Journal project right in your browser: pick a mood and I’ll generate a gradient, a palette and a week map.',
    pick: 'Pick a mood',
    shuffle: 'Shuffle',
    copied: 'HEX copied',
    palette: 'Palette',
    week: 'Week map',
    weekNote: 'Seven days — seven shades of one mood',
    days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    moods: [
      {
        id: 'morning',
        name: 'Morning',
        caption: 'soft light and the first coffee',
        colors: ['#FFE7B8', '#FFC24B', '#FF8E6B', '#3EE6A8'],
        angle: 135,
      },
      {
        id: 'focus',
        name: 'Focus',
        caption: 'clear head, steady rhythm',
        colors: ['#0B3B2E', '#0F8F68', '#3EE6A8', '#D9FFF0'],
        angle: 160,
      },
      {
        id: 'chaos',
        name: 'Chaos',
        caption: 'a deadline that turned creative',
        colors: ['#2B1220', '#FF8E6B', '#FFC24B', '#9D8CFF'],
        angle: 45,
      },
      {
        id: 'calm',
        name: 'Calm',
        caption: 'a slow evening without notifications',
        colors: ['#0E2233', '#2E6F8F', '#9AD7E8', '#F4EFE3'],
        angle: 200,
      },
      {
        id: 'inspire',
        name: 'Inspiration',
        caption: 'an idea you want to write down',
        colors: ['#1A1033', '#9D8CFF', '#FF8E6B', '#FFE7B8'],
        angle: 120,
      },
      {
        id: 'night',
        name: 'Evening',
        caption: 'warm lamp light and a favourite playlist',
        colors: ['#141024', '#4B3B8F', '#FFC24B', '#FF8E6B'],
        angle: 170,
      },
    ],
  },
  contact: {
    kicker: '05 / Contact',
    title: 'Let’s make something beautiful',
    accent: 'beautiful',
    text: 'Open to internships, student collaborations and interesting freelance work: interfaces, illustration, 3D and websites people enjoy scrolling.',
    email: EMAIL,
    write: 'Write an email',
    copy: 'Copy email',
    copied: 'Email copied',
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Figma', href: 'https://figma.com' },
    ],
  },
  footer: {
    rights: '© 2026 Zaira Aliskerova · KESI College, Moscow',
    made: 'Hand-built with React, TypeScript and a lot of gradients',
    timeLabel: 'Moscow time',
    top: 'Back to top',
  },
  cursor: { view: 'view' },
};

export const content: Record<Lang, Content> = { ru, en };
