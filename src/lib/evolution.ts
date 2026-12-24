/**
 * Data of the /evolution page: interests as lines, projects as stops on them.
 * Dates are first commits; line counts exclude libraries, builds and shadcn templates (December 2026).
 */

export type Bi = [ru: string, en: string];

export const THREADS = [
  { id: "bots", color: "#a855f7", name: ["Боты и ИИ", "Bots & AI"] },
  { id: "web", color: "#3b82f6", name: ["Интерфейсы", "Interfaces"] },
  { id: "data", color: "#f59e0b", name: ["Рынки и данные", "Markets & data"] },
  { id: "visual", color: "#ec4899", name: ["Графика и 3D", "Graphics & 3D"] },
  { id: "tools", color: "#10b981", name: ["Инструменты", "Tools"] },
  { id: "security", color: "#ef4444", name: ["Безопасность", "Security"] },
] as const satisfies readonly { id: string; color: string; name: Bi }[];

export type ThreadId = (typeof THREADS)[number]["id"];

export interface Stop {
  thread: ThreadId;
  /** YYYY-MM */
  date: string;
  name: Bi;
  note: Bi;
  lines?: number;
  href?: string;
}

export interface Chapter {
  id: string;
  years: Bi;
  title: Bi;
  text: Bi;
  stops: Stop[];
}

const gh = (repo: string) => `https://github.com/YpCIIIaK/${repo}`;
const same = (s: string): Bi => [s, s];

export const CHAPTERS: Chapter[] = [
  {
    id: "first",
    years: ["2022 – начало 2024", "2022 – early 2024"],
    title: ["Сначала был архив", "It began with an archive"],
    text: [
      "Первый репозиторий состоит из одного файла .rar с ботом. Потом пауза больше года, и новые пробы: Python, распознавание текста и учебная Java.",
      "My first repository is a single .rar file with a bot inside. After a break of more than a year came new experiments: Python, text recognition and Java at university.",
    ],
    stops: [
      { thread: "bots", date: "2022-11", name: same("JsBot"), note: ["Бот на JavaScript, залитый на GitHub архивом", "A JavaScript bot, uploaded to GitHub as an archive"], href: gh("JsBot") },
      { thread: "bots", date: "2024-02", name: same("img-to-text"), note: ["Текст со скриншота, который потом уходит в GPT", "Reads text from a screenshot to pass on to GPT"], lines: 115, href: gh("img-to-text") },
      { thread: "web", date: "2024-02", name: ["Бронирование отеля", "Hotel reservation"], note: ["Учебная система на Java, которую делали вшестером", "A university Java system built by a team of six"], lines: 705, href: gh("javaAssignmentRepository") },
    ],
  },
  {
    id: "react",
    years: ["Осень 2024", "Autumn 2024"],
    title: ["React и всё подряд", "React and a bit of everything"],
    text: [
      "За несколько недель появились трекеры, блог, NFT-лендинг и первое портфолио. Каждый проект учил чему-то одному: роутингу, контексту, графикам.",
      "Trackers, a blog, an NFT landing page and my first portfolio appeared within weeks. Each one taught a single thing: routing, context, charts.",
    ],
    stops: [
      { thread: "web", date: "2024-10", name: same("StockWebsite"), note: ["Многостраничный сайт об анализе акций", "A multi-page site about stock analysis"], lines: 1376, href: gh("StockWebsite") },
      { thread: "web", date: "2024-11", name: ["Первое портфолио", "First portfolio"], note: ["783 строки. Нынешнее больше примерно в 48 раз", "783 lines. The current one is about 48 times larger"], lines: 783, href: gh("portfolio-website") },
      { thread: "web", date: "2024-11", name: same("spTracker"), note: ["Учёт расходов с категориями и аналитикой", "Expense tracker with categories and analytics"], lines: 682, href: gh("spTracker") },
      { thread: "data", date: "2024-12", name: ["Анализ пар Binance", "Binance pair analysis"], note: ["Скрипт на Python читает свечи и пишет в Telegram", "A Python script that reads candles and reports to Telegram"], lines: 337, href: gh("stock_analysis_python") },
    ],
  },
  {
    id: "crypto",
    years: ["2025", "2025"],
    title: ["Крипта, а потом красота", "Crypto first, then beauty"],
    text: [
      "Весной и летом я собирал дашборды для рынка. К осени стало интереснее, как интерфейс двигается и звучит.",
      "I spent spring and summer on market dashboards. By autumn I cared more about how an interface moves and sounds.",
    ],
    stops: [
      { thread: "data", date: "2025-05", name: ["Панель торговых ботов", "Trading bot dashboard"], note: ["Портфель, история сделок и настройка ботов", "Portfolio, trade history and bot settings"], lines: 10656, href: gh("websiteCrypto") },
      { thread: "visual", date: "2025-06", name: same("CardCreator"), note: ["Конструктор карточек с фоном и картинками", "A card builder with backgrounds and images"], lines: 2491, href: gh("CardCreator") },
      { thread: "visual", date: "2025-08", name: same("musicVisual"), note: ["Визуализатор музыки в браузере", "A music visualiser in the browser"], lines: 2128, href: gh("musicVisual") },
      { thread: "visual", date: "2025-10", name: same("relaxation-project"), note: ["Анимированный нейронный холст на 1 797 строк", "An animated neural canvas, 1,797 lines on its own"], lines: 2637, href: gh("relaxation-project") },
      { thread: "tools", date: "2025-12", name: same("connection-analysis"), note: ["Скорость, пинг и оценка качества интернета", "Speed, ping and a connection quality score"], lines: 1729, href: gh("connection-analysis") },
    ],
  },
  {
    id: "ai",
    years: ["Весна 2026", "Spring 2026"],
    title: ["Модели начинают спорить", "The models start arguing"],
    text: [
      "ИИ перестал быть кнопкой «спросить» и стал материалом. Захотелось, чтобы несколько моделей работали вместе и проверяли друг друга.",
      "AI stopped being an “ask” button and became a material. I wanted several models to work together and check each other.",
    ],
    stops: [
      { thread: "bots", date: "2026-03", name: ["Агрегатор новостей", "News aggregator"], note: ["Лента с картой и ИИ-анализом", "A feed with a map and AI analysis"], lines: 3996, href: gh("newsAggregatorAiAnalysis") },
      { thread: "bots", date: "2026-04", name: same("Hephaestus"), note: ["Кузница агентов: дебаты, конвейеры и сценарии", "A forge for agents: debates, pipelines and scenarios"], lines: 21925, href: gh("Hephaestus") },
      { thread: "tools", date: "2026-05", name: same("repo-in-tree-visual"), note: ["Репозиторий в виде графа с подсказками ИИ", "A repository drawn as a graph with AI hints"], lines: 5071, href: gh("repo-in-tree-visual") },
    ],
  },
  {
    id: "tools",
    years: ["Лето 2026", "Summer 2026"],
    title: ["Инструменты для себя", "Tools for myself"],
    text: [
      "Если что-то раздражало дважды, я писал для этого программу. Параллельно шла коммерческая вёрстка, и она же подсказывала новые идеи.",
      "If something annoyed me twice, I wrote a program for it. Commercial front-end work ran alongside and kept suggesting new ideas.",
    ],
    stops: [
      { thread: "tools", date: "2026-06", name: same("Repo Janitor"), note: ["Ищет технический долг в коде. Мой самый большой проект", "Finds technical debt in code. My largest project"], lines: 116606, href: "https://repo-janitor.app" },
      { thread: "tools", date: "2026-06", name: same("Figma Copy"), note: ["Превращает макет Figma в React, Vue или HTML", "Turns a Figma frame into React, Vue or HTML"], lines: 12614, href: gh("figma-to-code") },
      { thread: "tools", date: "2026-06", name: same("WiFi Analyzer"), note: ["Агент на Go и живой дашборд на React", "A Go agent with a live React dashboard"], lines: 5012, href: gh("wifi-analyse-full") },
      { thread: "web", date: "2026-06", name: same("Portfolio IDE"), note: ["Сайт, на котором вы сейчас находитесь", "The site you are on right now"], lines: 37294, href: "/" },
      { thread: "security", date: "2026-06", name: same("Privacy Guard"), note: ["Расширение против слежки и отпечатков браузера", "An extension against tracking and fingerprinting"], lines: 2019, href: gh("anti-fingerprint-ext") },
      { thread: "web", date: "2026-07", name: ["Пять коммерческих вёрсток", "Five commercial front ends"], note: ["За июль и август: HTML, CSS и JavaScript без фреймворков", "In July and August: HTML, CSS and JavaScript, no frameworks"], lines: 47820 },
    ],
  },
  {
    id: "wide",
    years: ["Осень 2026", "Autumn 2026"],
    title: ["Всё сразу", "Everything at once"],
    text: [
      "В октябре коммиты шли в 16 разных проектов. Безопасность, 3D, игра на Unity и агенты в Discord ужились в одну осень.",
      "In October I committed to 16 different projects. Security, 3D, a Unity game and Discord agents all fitted into one autumn.",
    ],
    stops: [
      { thread: "bots", date: "2026-09", name: same("ARGUS"), note: ["Пять ИИ-агентов с ролями обсуждают темы в Discord", "Five AI agents with roles discuss topics in Discord"], lines: 4423, href: gh("ARGUS") },
      { thread: "security", date: "2026-09", name: same("CyberPath"), note: ["Бесплатная платформа: 14 курсов по кибербезопасности", "A free platform with 14 cybersecurity courses"], lines: 21144, href: "https://ypciiiak.github.io/cyber-sec/#/" },
      { thread: "visual", date: "2026-10", name: ["Игра о боях роботов", "Robot battle game"], note: ["Unity и C#, а модели и звуки создают скрипты", "Unity and C#, with models and sounds made by scripts"], lines: 8951 },
      { thread: "bots", date: "2026-10", name: same("JobSearchTool"), note: ["Собирает вакансии с 21 площадки и сверяет с резюме", "Collects jobs from 21 sites and matches them to a resume"], lines: 6853, href: gh("JobSearchTool") },
      { thread: "visual", date: "2026-10", name: ["Физлаб 3D", "Physlab 3D"], note: ["Песочница физики: 1 000 тел прямо в браузере", "A physics sandbox: 1,000 bodies in the browser"], lines: 8795, href: "https://ypciiiak.github.io/all-repo/" },
      { thread: "visual", date: "2026-10", name: ["Ясень", "Yasen"], note: ["Мебельный магазин, где все модели построены кодом", "A furniture store where every model is built in code"], lines: 7946, href: "https://ypciiiak.github.io/all-repo/mebel/" },
    ],
  },
  {
    id: "proof",
    years: ["Сейчас", "Now"],
    title: ["Не верить, а измерять", "Measure, don’t assume"],
    text: [
      "Написать программу стало мало. Теперь интересно доказать, что она работает: на тысячах репозиториев и под настоящей нагрузкой.",
      "Writing a program is no longer enough. Now I want to prove that it works, on thousands of repositories and under real load.",
    ],
    stops: [
      { thread: "web", date: "2026-10", name: ["Голосование на 100 000 человек", "A vote for 100,000 people"], note: ["Стенд с кодами по СМС: 147 голосующих в секунду на 2 ядрах", "A test rig with SMS codes: 147 voters a second on 2 cores"], lines: 2221 },
      { thread: "data", date: "2026-11", name: ["Проверка 10 000 репозиториев", "10,000 repositories scanned"], note: ["Типичный TODO живёт 3,4 года, а медианная оценка – 82 из 100", "A typical TODO is 3.4 years old, and the median score is 82 out of 100"], href: "https://repo-janitor.app" },
      { thread: "security", date: "2026-11", name: same("API Map"), note: ["Живая карта API сайта по трафику браузера", "A live map of a site’s API from browser traffic"], lines: 28944, href: "/?file=projects%2Fapi-map.md" },
    ],
  },
];

export const TOTALS: { value: number; label: Bi }[] = [
  { value: 497184, label: ["строк кода", "lines of code"] },
  { value: 76, label: ["проектов", "projects"] },
  { value: 13, label: ["языков", "languages"] },
  { value: 1992, label: ["коммита", "commits"] },
];

/** Row (chapter headers count too) on which each line begins. */
export function threadStarts(chapters: Chapter[]): Record<ThreadId, number> {
  const starts = {} as Record<ThreadId, number>;
  let row = 0;
  for (const c of chapters) {
    row++;
    for (const s of c.stops) {
      starts[s.thread] ??= row;
      row++;
    }
  }
  return starts;
}
