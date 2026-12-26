import type { FileNode } from "./types";

// Shared by the portfolio, printable CV and assistant.
export const PROFILE_EN: Record<string, string> = {};
function text(ru: string, en: string): string {
  PROFILE_EN[ru] = en;
  return ru;
}

export const ROLE = "Frontend / Full-Stack Developer";
export const SUMMARY = text(
  "Больше двух лет разрабатываю сайты и Telegram-ботов. Работаю с React, TypeScript и Node.js. Среди моих проектов — расширения для Chrome и Edge, плагин для Figma и инструменты для разработчиков.",
  "I’ve built websites and Telegram bots for over two years. I work with React, TypeScript and Node.js. My projects include Chrome and Edge extensions, a Figma plugin and developer tools.",
);
export const AVAILABILITY = text(
  "Астана, Казахстан · офис, гибрид или удалённая работа.",
  "Astana, Kazakhstan · on-site, hybrid or remote.",
);
export const EDUCATION = text(
  "ТУСУР — программная инженерия. Astana IT University (AITU) и ТГУ — стипендиальные программы в сфере ИТ. Обучение не завершено.",
  "TUSUR — Software Engineering. Astana IT University and TSU — IT scholarship programs. Studies not completed.",
);
export const AI_USAGE = text(
  "Активно использую ИИ, чтобы ускорять разработку и автоматизировать рутинные задачи.",
  "I use AI tools to speed up development and automate routine tasks.",
);
export const LANGUAGES = text("Языки: русский — родной, английский — B2+.", "Languages: Russian — native, English — B2+.");
export const CONTACTS = [
  { label: "Telegram · @bigboyvova", href: "https://t.me/bigboyvova" },
  { label: "GitHub", href: "https://github.com/YpCIIIaK" },
  { label: "Email", href: "mailto:bigboyvova01@gmail.com" },
];
export const SKILLS = {
  languages: ["TypeScript (strict)", "JavaScript", "Go", "PHP 8", "Python", "SQL"],
  frontend: ["React 18/19", "Next.js (App Router)", "Angular", "Vue 3", "Vite", "Redux Toolkit", "Zustand", "Tailwind", "shadcn/ui", "SCSS / CSS Modules", "Image & video optimization (WebP)", "Cross-browser layout"],
  backend: ["Node.js", "NestJS", "Express", "Symfony", "Convex", "PostgreSQL", "MySQL", "Supabase", "Redis", "OpenSearch", "REST", "WebSocket"],
  cms: ["WordPress", "Custom themes & plugins", "Multisite", "CPT", "ACF PRO", "Gutenberg", "Contact Form 7", "Yoast", "Polylang", "Bitrix24 webhooks"],
  ai: ["OpenRouter", "Multi-agent systems", "LLM tools", "Claude Code", "Cursor"],
  infra: ["Git", "GitHub Actions", "Docker", "Vercel", "Render", "Playwright", "Vitest"],
  integrations: ["Telegram bots & Mini Apps", "Discord bots", "Chrome MV3", "Figma API"],
};

export const EXPERIENCE = [
  {
    id: "experience/factum.md", title: "Factum · Frontend / WordPress Developer",
    period: text("2026 — настоящее время · клиентские проекты", "2026 — present · client work"),
    points: [
      text("Участвовал в 21 проекте. Среди них RLP Group, 3D Dental, LiuGong и AL Lombard.", "Contributed to 21 projects including RLP Group, 3D Dental, LiuGong and AL Lombard."),
      text("Разрабатываю и поддерживаю корпоративные сайты, интернет-магазины и лендинги. Верстаю по макетам Figma, дорабатываю страницы и исправляю ошибки.", "I build and maintain corporate websites, online stores and landing pages from Figma designs."),
      text("Разрабатываю темы и плагины WordPress. Настраиваю типы записей и поля ACF, чтобы редакторы могли менять контент через админ-панель.", "I develop WordPress themes and plugins with custom post types and ACF fields for editors."),
      text("Для сайта агентства доработал раздел проектов и настроил синхронизацию кейсов между региональными сайтами через Factum Sync в WordPress Multisite.", "I updated the agency’s project pages and synchronized case studies across regional sites using Factum Sync on WordPress Multisite."),
      text("Подключаю Contact Form 7 и WooCommerce к Битрикс24 через вебхуки. Настраиваю уведомления о заявках в Telegram и отслеживание событий в Google Tag Manager.", "I connect Contact Form 7 and WooCommerce to Bitrix24 via webhooks and set up Telegram notifications and Google Tag Manager events."),
      text("Переношу сайты между серверами, включая базы данных и медиатеку. Настраиваю языковые версии в Polylang.", "I migrate sites, databases and media between servers and configure multilingual content in Polylang."),
    ],
  },
  {
    id: "experience/hr-search-platform.md", title: "Hyranse · Full-Stack Intern",
    period: text("Стажировка · React / NestJS / OpenSearch", "Internship · React / NestJS / OpenSearch"),
    points: [
      text("Разработал фильтры поиска на React и Redux Toolkit. Сохранял параметры в URL и проверял их через Zod. Для расчёта стажа объединил пересекающиеся периоды работы.", "I developed React and Redux Toolkit search filters with URL state, Zod validation and overlap-aware experience calculation."),
      text("Оптимизировал SQL-запросы с помощью индексов в базе из 15+ млн профилей. Реализовал загрузку более 30 млн документов в OpenSearch без дублей при повторном запуске.", "I optimized SQL queries for over 15 million profiles and built a repeatable import for over 30 million OpenSearch documents."),
      text("Разработал сервис почасовой синхронизации PostgreSQL и OpenSearch. Для выборки изменений использовал поля syncAt и id, для хранения позиции — Redis.", "I built hourly PostgreSQL to OpenSearch synchronization with a Redis watermark and pagination on syncAt and id."),
      text("Настроил маппинг индекса и автодополнение через edge n-gram.", "I configured index mappings and edge n-gram autocomplete."),
      text("Изменения прошли CI в GitHub Actions и вошли в тестовую сборку. Для развёртывания использовали Argo CD.", "Changes went through GitHub Actions CI and were deployed to staging with Argo CD."),
    ],
  },
  {
    id: "experience/vortan.md", title: "Vortan · Frontend / Full-Stack",
    period: text("4+ месяца · core-команда стартапа", "4+ months · startup core team"),
    points: [
      text("Разрабатывал интерфейсы для настройки торговых стратегий, тестирования на исторических данных и управления ботами.", "I built interfaces to configure trading strategies, test them on historical data and manage bots."),
      text("Подключил котировки Binance по REST и WebSocket. Реализовал повторное подключение через RxJS с увеличением интервала между попытками.", "I integrated Binance REST and WebSocket quotes and implemented retries with exponential backoff using RxJS."),
    ],
  },
  {
    id: "experience/telegram-bots.md", title: "YourTar · Telegram Bot Developer",
    period: text("Около 6 месяцев · PHP / Python", "About 6 months · PHP / Python"),
    points: [
      text("Разрабатывал ботов для отчётности магазина, онлайн-школы и учёта абонементов. Реализовал административные команды, разграничение прав и уведомления.", "Bots for retail reporting, an online school and membership tracking: admin commands, notifications, integrations and automated reports."),
      text("Автоматизировал обработку почты по IMAP и подготовку отчётов в Excel по расписанию.", "I automated IMAP email processing and scheduled Excel reports."),
    ],
  },
  {
    id: "experience/paraweb.md", title: "Paraweb · Web Developer Intern",
    period: text("1 месяц · стажировка", "1 month · internship"),
    points: [
      text("Дорабатывал интерфейс действующего сайта и исправлял ошибки. Работал с Git Flow и участвовал в ревью кода.", "Production frontend features and bug fixes; Git-flow and code review."),
    ],
  },
];

export const PROJECTS = [
  {
    id: "projects/repo-janitor.ts", title: "Repo Janitor", language: "TypeScript",
    summary: text("Анализатор технического долга для CLI, веба и GitHub Actions. Одна из проверок находит расхождения между переменными в коде и .env.example.", "A technical debt scanner for the CLI, web and GitHub Actions. One check compares the environment variables the code reads with those documented in .env.example."),
    points: [
      text("Провёл бенчмарк на 19 951 открытом репозитории. CLI, веб-приложение и GitHub Action используют общий движок.", "Benchmarked 19,951 open-source repositories. The CLI, web app and GitHub Action share a scanning engine."),
      text("Сканер разбирает JavaScript и TypeScript через Babel и обходит дерево синтаксиса. Он различает доступ через точку, ключ в скобках и деструктуризацию со значением по умолчанию.", "The scanner walks the Babel syntax tree for JavaScript and TypeScript. It recognizes dot notation, bracket notation and destructuring with defaults."),
      text("Если разработчик добавил const { API_URL } = process.env и забыл обновить пример конфигурации, проверка укажет на пропуск. Та же строка в комментарии не считается использованием. Отчёт можно вывести в pull request или экспортировать в SARIF.", "If a developer adds const { API_URL } = process.env but forgets the sample config, the check flags the missing key. The same text in a comment is ignored. Reports can go to a pull request or be exported as SARIF."),
    ],
    tech: ["TypeScript", "Next.js", "Tailwind", "shadcn/ui", "SARIF", "Vitest", "OpenRouter"],
    repo: "repo-janitor", demo: "https://repo-janitor.app",
  },
  {
    id: "projects/api-map.md", title: "API Map", language: "Markdown",
    summary: text("Расширение DevTools собирает запросы в дерево API. Оно объединяет похожие адреса и показывает, где в следующих запросах встречаются значения из ответа.", "A DevTools extension that groups requests into an API tree and shows where response values reappear in later requests."),
    points: [
      text("Расширение группирует пути по хосту и сегментам. Для текстовых идентификаторов оно ждёт, пока под одним родительским путём накопится несколько разных значений. Обозначения версий вроде v1 оставляет отдельными.", "The extension groups paths by host and segment. It waits for several distinct slug-like values under a common parent before collapsing them. Version labels such as v1 stay separate."),
      text("Из общей ветки можно открыть конкретный запрос и сравнить поля ответа. Для дальнейшей работы доступны HAR с трафиком и описание API в OpenAPI.", "Open an individual request from a grouped branch and compare response fields. Export a HAR recording or an OpenAPI description for further work."),
    ],
    tech: ["JavaScript", "Manifest V3", "IndexedDB", "Chrome", "Edge", "JSON", "NDJSON", "CBOR", "MessagePack"],
    repo: "all-repo/tree/claude/stoic-feynman-ok4tq4/apimap-ext",
  },
  {
    id: "projects/job-search-tool.ts", title: "JobSearchTool", language: "TypeScript",
    summary: text("Локальный агрегатор удалённых вакансий: 21 площадка, склейка дублей, скоринг по резюме и проверка «можно ли работать из Казахстана». ИИ оценивает вакансии, пишет письма и собирает резюме под вакансию.", "Local remote-job aggregator: 21 sources, cross-source de-duplication, resume-based scoring and a Kazakhstan eligibility check. AI scores jobs, writes cover letters and builds tailored resumes."),
    points: [
      text("Открытые API, RSS и публичные страницы hh, LinkedIn, Getmatch и Enbek без входа; паузы между запросами, сбой источника не ломает скан.", "Open APIs, RSS and public hh, LinkedIn, Getmatch and Enbek pages without login; throttled requests, and a failing source never breaks the scan."),
      text("ИИ через OpenRouter применяет правила отсева с цитатой-доказательством; ответы кэшируются, одна вакансия с разных площадок оценивается один раз.", "AI via OpenRouter applies plain-language reject rules with a quoted proof; verdicts are cached so the same job from different sources is scored once."),
      text("Вкладка отклика: письмо и ответы для формы, резюме под вакансию с экспортом в PDF и подготовка к интервью — только факты из резюме.", "Apply tab: a cover letter with form answers, a tailored resume with PDF export and interview prep — using only facts from the resume."),
    ],
    tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind 4", "OpenRouter", "RSS"], repo: "JobSearchTool",
  },
  {
    id: "projects/hephaestus.ts", title: "Hephaestus · Multi-Agent LLM Arena", language: "TypeScript",
    summary: text("Редактор пайплайнов ИИ-агентов. После правки одного шага можно перезапустить его и зависимые узлы, сохранив результаты остальных веток.", "An AI agent workflow editor. After editing one step, rerun it and its dependents while keeping results from unrelated branches."),
    points: [
      text("Движок проходит по исходящим связям от выбранных узлов. Для остальных узлов он берёт завершённые или пропущенные шаги из предыдущего запуска и помечает их как переиспользованные.", "The engine follows outgoing edges from the selected nodes. Outside that set, completed or skipped steps from the previous run are marked as reused."),
      text("Например, две модели независимо готовят текст и таблицу, а третья собирает отчёт. После правки инструкции для таблицы заново выполняются генерация таблицы и сборка отчёта. Готовый текст сохраняется.", "Suppose two models independently produce text and a table, then a third assembles the report. Editing the table prompt reruns the table and report steps while preserving the text."),
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Zustand", "OpenRouter", "Ollama"], repo: "Hephaestus",
  },
  {
    id: "projects/yasen-store.js", title: "Ясень · 3D-магазин мебели", language: "JavaScript",
    summary: text("Демо-магазин мебели, где каждый товар можно повернуть в 3D, перекрасить и расставить в своей комнате, а шкаф — собрать в конструкторе и получить проект для производства. Все модели построены кодом: ни одной фотографии и ни одного 3D-файла.", "A demo furniture store where every item can be rotated in 3D, re-finished and placed in your room, and a wardrobe can be designed in a configurator with a production-ready project. Every model is generated in code: no photos and no 3D files."),
    points: [
      text("21 товар, конфигуратор тканей и материалов с пересчётом цены, 3D-планировщик комнаты с привязкой к сетке и подсветкой пересечений. Процедурные текстуры дерева, ткани и мрамора на canvas.", "21 products, a fabric and finish configurator with live pricing, a 3D room planner with grid snapping and collision highlighting. Procedural wood, fabric and marble textures drawn on canvas."),
      text("Конструктор корпусной мебели: 7 основ, установка в нишу по замеру, проверки прогиба полок и нагрузки на петли. Чертежи, спецификация, карты раскроя, CSV присадки и DXF для ЧПУ; расчётное ядро покрыто автотестами.", "Cabinet configurator: 7 base types, niche fitting from measurements, shelf-sag and hinge-load checks. Drawings, a parts list, cutting maps, drilling CSV and DXF for CNC; the calculation core is covered by tests."),
      text("Производительность: кадр рисуется только при изменениях, пониженное разрешение во время вращения, кэш геометрии (пересборка шкафа из 58 деталей — 3,4 мс), ленивая загрузка модулей и офлайн через service worker.", "Performance: frames render only on change, lower resolution while orbiting, a geometry cache (rebuilding a 58-part wardrobe takes 3.4 ms), lazy-loaded modules and offline support via a service worker."),
    ],
    tech: ["Three.js", "JavaScript (ES modules)", "Canvas", "SVG", "Service Worker", "node:test"],
    repo: "all-repo/tree/furniture-store", demo: "https://ypciiiak.github.io/all-repo/mebel/",
  },
  {
    id: "projects/physlab-3d.js", title: "Физлаб 3D · песочница физики", language: "JavaScript",
    summary: text("Онлайн-симулятор физики в браузере: тела, пружины, шарниры, моторы, пушка и свои сценарии. Физика на Rapier (Rust → WebAssembly), отрисовка на Three.js; есть 2D-версия на собственном движке.", "An in-browser physics sandbox: bodies, springs, joints, motors, a cannon and custom scenes. Physics on Rapier (Rust → WebAssembly), rendering with Three.js, plus a 2D version on a custom engine."),
    points: [
      text("5 форм тел, пружины, верёвки, шаровые шарниры, оси с моторами и сварка; гравитация планет, орбиты, сопротивление воздуха. 16 сценариев: дженга, домино, колыбель Ньютона, подвесной мост, катапульта, тест на 1000 тел.", "5 body shapes, springs, ropes, ball joints, motorized axles and welds; planetary gravity, orbits and air drag. 16 scenes: jenga, dominoes, Newton's cradle, a suspension bridge, a catapult and a 1000-body stress test."),
      text("Все тела одной формы рисуются одним вызовом (InstancedMesh), фиксированный шаг 60 Гц с интерполяцией для мониторов 120+ Гц, спящие тела не нагружают процессор.", "Same-shape bodies render in one draw call (InstancedMesh), a fixed 60 Hz step with interpolation for 120+ Hz displays, and sleeping bodies cost almost nothing."),
      text("Сохранение сцен в браузере, экспорт и импорт JSON, ссылка со сценой прямо в адресе, отмена и повтор.", "Scenes save in the browser, export and import as JSON, share as a link with the scene compressed into the URL, with undo and redo."),
    ],
    tech: ["Three.js", "Rapier", "WebAssembly", "JavaScript", "GitHub Pages"],
    repo: "all-repo", demo: "https://ypciiiak.github.io/all-repo/",
  },
  {
    id: "projects/readme-studio.tsx", title: "Readme Studio", language: "TypeScript React",
    summary: text("Визуальный конструктор GitHub README и редактор анимированных SVG-карточек. Работает в браузере без аккаунта и сервера; проекты сохраняются локально.", "Visual GitHub README builder and animated SVG card editor. Runs in the browser without an account or server; projects are saved locally."),
    points: [
      text("README из блоков: drag-and-drop, шаблоны, история изменений и предпросмотр GitHub в светлой и тёмной теме.", "Block-based README editing: drag-and-drop, templates, undo/redo and GitHub previews in light and dark themes."),
      text("SVG-редактор со слоями, выравниванием, градиентами, анимациями и карточками кода. Экспорт SVG, PNG и Markdown; сохранение проекта в JSON.", "SVG editor with layers, alignment, gradients, animations and code cards. SVG, PNG and Markdown export; JSON project files."),
      text("Карточки проектов в моём GitHub-профиле созданы этим инструментом.", "The project cards in my GitHub profile were created with this tool."),
    ],
    tech: ["SVG", "Animation", "Markdown", "Local storage", "GitHub Pages"],
    repo: "custom-readme", demo: "https://ypciiiak.github.io/custom-readme/",
  },
  {
    id: "projects/argus.ts", title: "ARGUS · Discord AI agents", language: "TypeScript",
    summary: text("Discord-бот с пятью ИИ-агентами. Участники могут делегировать друг другу задачи, а история поручений хранится отдельно для каждого канала.", "A Discord bot with five AI agents. Agents can delegate work to one another, with a separate task history for each channel."),
    points: [
      text("При передаче задачи сохраняются канал, инициатор, исполнитель и описание. После выполнения у записи появляются статус и результат. Для ошибок и отмены есть отдельные состояния.", "Each handoff records the channel, requester, assignee and description. The stored task then receives a status and result, with distinct states for failure and cancellation."),
      text("Когда координатор поручает программисту проверить сборку, результат остаётся связан с исходной задачей. Тест проверяет, что она не попадает в список другого канала.", "When the coordinator asks the programmer to check a build, the result stays linked to that assignment. A test verifies that another channel cannot list it."),
    ],
    tech: ["TypeScript", "Express", "zod", "Discord", "OpenRouter", "PostgreSQL", "Upstash Redis", "Vercel Cron", "Render"], repo: "ARGUS",
  },
  {
    id: "projects/cyberpath.html", title: "CyberPath", language: "HTML",
    summary: text("Бесплатная интерактивная платформа для изучения кибербезопасности в стиле TryHackMe: 14 курсов от новичка до продвинутого уровня. Без регистрации и бэкенда, всё работает в браузере.", "A free interactive cybersecurity learning platform in the style of TryHackMe: 14 courses from beginner to advanced. No sign-up and no backend — everything runs in the browser."),
    points: [
      text("Живая песочница-терминал Windows: эмулятор cmd / PowerShell с виртуальной ФС, «сетью» и реестром, Tab-автодополнение и многошаговые квесты.", "A live Windows terminal sandbox: a cmd / PowerShell emulator with a virtual file system, network and registry, Tab completion and multi-step quests."),
      text("Контент сверен с OWASP Top 10, MITRE ATT&CK, NIST SP 800-61 и CIS Benchmarks. Задания-квесты, флаги, XP, уровни, достижения и сертификаты.", "Content checked against OWASP Top 10, MITRE ATT&CK, NIST SP 800-61 and CIS Benchmarks. Quests, flags, XP, levels, achievements and certificates."),
      text("RU / EN, светлая и тёмная темы, PWA с офлайн-режимом, палитра Ctrl+K, доступность с клавиатуры. Чистые HTML / CSS / JS.", "RU / EN, light and dark themes, an offline-ready PWA, a Ctrl+K palette and keyboard accessibility. Plain HTML / CSS / JS."),
    ],
    tech: ["HTML", "CSS", "JavaScript", "PWA", "Service Worker", "GitHub Pages"],
    repo: "cyber-sec", demo: "https://ypciiiak.github.io/cyber-sec/#/",
  },
  {
    id: "projects/property-inbox.tsx", title: "Property Inbox", language: "TypeScript React",
    summary: text("Inbox для управляющих недвижимостью на React и Convex: обращения, поиск арендаторов и обновления в реальном времени. AI-агент находит арендаторов и создаёт заявки через инструменты.", "A real-time inbox for property managers built with React and Convex: tickets, tenant search and live updates. An AI agent finds tenants and opens tickets through tools."),
    points: [
      text("Пакетный импорт CSV с живым прогрессом, доска заявок и поиск арендаторов с пагинацией.", "Batched CSV import with live progress, a tickets board and paginated tenant search."),
      text("Оптимистичные обновления интерфейса, 13 backend-тестов и CI.", "Optimistic UI updates, 13 backend tests and CI."),
    ],
    tech: ["React", "TypeScript", "Convex", "AI tools", "CI"], repo: "convex-inbox",
  },
  {
    id: "projects/figma-copy.tsx", title: "Figma to Code", language: "TypeScript React",
    summary: text("Плагин и веб-приложение переводят фреймы Figma в React, Vue или HTML. Генератор переносит Auto Layout во Flexbox и пересчитывает градиенты под размеры элемента.", "A plugin and web app that turn Figma frames into React, Vue or HTML. The generator maps Auto Layout to Flexbox and recalculates gradients for each element."),
    points: [
      text("Генератор переводит координаты в пиксели, вычисляет угол и пересчитывает позиции цветов вдоль линии CSS-градиента. Для радиального градиента отдельно рассчитывает радиусы по двум осям.", "The generator converts handle positions to pixels, derives the angle and remaps color stops onto the CSS gradient line. Radial gradients use separate radii for each axis."),
      text("В тестах есть прямоугольные слои, полупрозрачные заливки, градиентный текст и обводки. Это позволяет проверять расчёты при изменениях генератора.", "Tests cover rectangular layers, translucent fills, gradient text and strokes so changes to the generator can be checked against specific cases."),
    ],
    tech: ["React", "TypeScript", "Figma API", "Figma Plugin", "Tailwind", "Monaco", "Vitest"], repo: "figma-to-code",
  },
  {
    id: "projects/personal-workspace.tsx", title: "Portfolio IDE / 7.0", language: "TypeScript React",
    summary: text("У портфолио есть своя админка. В ней я объединил рабочие сервисы, ИИ-ассистента, граф знаний и аналитику посещений. В публичной части можно изучать проекты в IDE или летать между ними в 3D.", "I built a private workspace for the portfolio with service integrations, an AI assistant, a knowledge graph and visit analytics. Visitors can browse projects in an IDE or explore them in 3D."),
    points: [
      text("В приложении 53 серверных маршрута. Через них работают авторизация, задачи, заметки, интеграции с GitHub, Figma, Google Drive, Notion, Bitrix24 и Telegram. В панели можно запускать рабочие сценарии и просматривать историю запусков.", "The app has 53 server routes for authentication, tasks, notes and integrations including GitHub, Figma, Google Drive, Notion, Bitrix24 and Telegram. The workspace can run workflows and show their run history."),
      text("ИИ выделяет сущности и связи из задач, заметок, календаря, почты и документов. Для больших подборок Drive файлы обрабатываются небольшими партиями. При очистке графа среди дублей по названию остаётся более важный узел, а при равной важности учитывается число связей.", "AI extracts entities and relationships from tasks, notes, calendars, mail and documents. Large Drive collections are processed in small batches. Graph cleanup ranks nodes with duplicate names by importance, then by connection count."),
      text("В IDE и версии 6.0 записывается поток событий с метками времени. Движения мыши, клики, прокрутка и открытые файлы воспроизводятся поверх копии сайта. Для набора текста сохраняется количество нажатий без содержимого. В Telegram приходит отчёт об источнике перехода, активном времени и действиях, включая скачивание резюме.", "The IDE and version 6.0 record timestamped events. The player reconstructs pointer motion, clicks, scrolling and opened files on a copy of the site. Typing is stored as a count without the text. Telegram reports include the referrer, active time and actions such as CV downloads."),
      text("Решил обновить дизайн портфолио и попробовать новый способ показать проекты. В версии 7.0 можно пролететь из архива в космос, выбрать планету и открыть разбор проекта. В конце можно скачать карточку резюме или поделиться ею.", "I wanted to refresh the design and try a new way to present my work. In version 7.0 you fly from the archive into space, choose a planet and explore the project behind it. At the end you can download or share a profile card."),
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Zustand", "Supabase"], repo: "portfolioV5", demo: "https://ypciiiak.online/v7",
  },
  {
    id: "projects/factum.md", title: "Factum", language: "Markdown",
    summary: text("Дорабатывал страницы сайта и админку WordPress. Реализовал автоматическую группировку кейсов по услугам на главной. Также работал над внутренними сервисами агентства.", "Updated the agency website and WordPress admin panel. I built automatic grouping of homepage case studies by service and contributed to internal tools."),
    points: [
      text("На главной нужно показывать разные подборки проектов, сохраняя связь с записями портфолио.", "The homepage needs several collections of projects that stay connected to the portfolio entries."),
      text("Шаблон WordPress читает тип услуги и отрасль из полей ACF. PHP группирует записи по услуге, а для каждой группы шаблон выводит отдельную ленту Swiper.", "The WordPress template reads the service type and industry from ACF fields. PHP groups the entries by service and renders a Swiper carousel for each group."),
      text("Чтобы перенести кейс в другую подборку, редактор меняет услугу в записи. Разметку ленты править не приходится.", "An editor can move a case study to another collection by changing its service field without editing the carousel markup."),
    ],
    tech: ["WordPress","PHP","JavaScript"],
    repo: "", demo: "https://factum.agency/",
  },
  {
    id: "projects/rlp-group.md", title: "RLP Group", language: "Markdown",
    summary: text("Полностью сверстал сайт, интегрировал его с WordPress и настроил админку. Разработал импорт групп полей ACF из темы с приоритетом настроек в базе.", "Built the complete front end, integrated WordPress and configured the admin panel. I developed an ACF field group importer that gives existing database settings priority during normal page loads."),
    points: [
      text("Поля направлений и новостей нужны сразу после установки темы. При этом редакции групп в админке должны сохраняться при обычной загрузке сайта.", "The theme needs its content fields on first install while preserving field group edits made in the admin panel."),
      text("При регистрации темы PHP сверяет ключи групп с базой. Если группа уже есть в базе, локальное описание пропускается. Для обновления схемы есть отдельная команда импорта в админке.", "PHP checks group keys against the database when registering fields. A local definition is skipped if the group already exists. An explicit admin import updates the schema."),
      text("Новая установка получает поля из кода. На работающем сайте повторный импорт запускается вручную, поскольку он заменяет определения существующих групп.", "A fresh installation gets its fields from code. On an existing site the import is manual because it replaces existing group definitions."),
    ],
    tech: ["WordPress","ACF","PHP","JavaScript"],
    repo: "", demo: "https://rlpgroup.kz/",
  },
  {
    id: "projects/3d-dental.md", title: "3D Dental", language: "Markdown",
    summary: text("Доработал блоки сайта 3D Dental, содержимое которых раньше нельзя было менять через админку WordPress.", "Updated 3D Dental page sections whose content could not previously be edited in WordPress."),
    points: [
      text("Чтобы изменить содержимое этих блоков, редактору приходилось обращаться к разработчику.", "Editors needed a developer to change content in these sections."),
      text("Настроил поля ACF для этих блоков и подключил их к шаблонам WordPress.", "I configured ACF fields for the sections and connected them to the WordPress templates."),
      text("Теперь редактор может открыть страницу в админке, изменить нужное поле и обновить страницу без правок в коде.", "Editors can now update a field in the WordPress admin panel and publish the change without editing code."),
    ],
    tech: ["WordPress","ACF","PHP"],
    repo: "", demo: "https://3ddental.kz/",
  },
  {
    id: "projects/liugong.md", title: "LiuGong", language: "Markdown",
    summary: text("Разработал админку каталога в Telegram, настроил отправку заявок менеджерам по странам и добавил защиту от дублей при повторном подтверждении.", "Built in-chat catalog management for a Telegram equipment bot, routed inquiries to managers by country and prevented duplicate submissions on repeated confirmation."),
    points: [
      text("При медленном соединении пользователь может нажать подтверждение дважды, пока Telegram ещё показывает кнопку.", "On a slow connection, a user can tap confirm twice before Telegram removes the button."),
      text("Бот сохраняет заявку и завершает сценарий формы до обновления сообщения в Telegram. Отправка в чат менеджеров выполняется только для новой записи. Чат выбирается по стране.", "The bot saves the lead and marks the form complete before updating the Telegram message. Only a newly created record triggers delivery to the manager chat for the chosen country."),
      text("У клиента и менеджера разные сводки по одной заявке. Менеджер получает её номер и данные для связи. Описание, характеристики и фото техники можно менять в самом боте.", "The customer and manager get different summaries of the same request. The manager receives a reference number and contact details. Admins edit equipment specs, descriptions and photos inside the bot."),
    ],
    tech: ["Python","aiogram","Telegram Bot API"],
    repo: "",
  },
  {
    id: "projects/al-lombard.md", title: "AL Lombard", language: "Markdown",
    summary: text("Интегрировал сайт с WordPress, настроил админку и сверстал часть страниц. Реализовал постоянные ссылки на документы с выбором файла по языку сайта.", "Integrated WordPress, configured the admin panel and built part of the front end. I implemented stable document URLs that resolve to the appropriate language version."),
    points: [
      text("При замене PDF в медиатеке меняется адрес файла. Ссылки в интерфейсе должны оставаться рабочими для обеих языковых версий.", "Replacing a PDF in the media library can change its address. Links in both languages need to keep working."),
      text("Короткие пути /docs/privacy и /docs/offer связаны с полями в настройках подвала. WordPress выбирает файл для текущего языка и перенаправляет посетителя на него.", "Short paths such as /docs/privacy and /docs/offer map to footer settings. WordPress selects the file for the current language and redirects the visitor to it."),
      text("Редактор заменяет документ в одном поле. Для казахской версии сначала проверяется перевод, затем основной файл. Если нет обоих, сервер возвращает 404.", "An editor replaces a document in one field. The Kazakh site tries the translation first, then the default file. If neither exists the server returns a 404."),
    ],
    tech: ["WordPress","PHP","ACF"],
    repo: "", demo: "https://allombard.kz/",
  },
];

// Only link repositories confirmed to be public. Keep demos independent.
const publicRepos = new Set([
  "Hephaestus", "repo-janitor", "figma-to-code", "JobSearchTool", "custom-readme",
  "ARGUS", "cyber-sec", "convex-inbox", "portfolioV5",
]);

export const hasPublicRepo = (repo: string) => publicRepos.has(repo);

export const projectFiles: FileNode[] = PROJECTS.map((p) => ({
  id: p.id, name: p.id.split("/").pop()!, language: p.language,
  blocks: [
    { t: "h1", text: p.title }, { t: "p", text: p.summary },
    { t: "ul", items: p.points }, { t: "tech", items: p.tech },
    { t: "links", items: [
      ...(hasPublicRepo(p.repo) ? [{ label: "GitHub", href: `https://github.com/YpCIIIaK/${p.repo}` }] : []),
      ...("demo" in p && p.demo ? [{ label: text("Открыть проект", "Open project"), href: p.demo }] : []),
    ] },
  ],
}));

export const experienceFiles: FileNode[] = EXPERIENCE.map((job) => ({
  id: job.id, name: job.id.split("/").pop()!, language: "Markdown",
  blocks: [{ t: "h1", text: job.title }, { t: "p", text: job.period }, { t: "ul", items: job.points }],
}));
