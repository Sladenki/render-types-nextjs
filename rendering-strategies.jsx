import { useState } from "react";

const sections = {
  overview: {
    title: "Обзор стратегий",
    icon: "◈",
  },
  csr: {
    title: "CSR",
    subtitle: "Client-Side Rendering",
    icon: "⬡",
    color: "#f59e0b",
    description:
      "Весь рендеринг происходит в браузере. Сервер отдаёт пустой HTML + JS-бандл, браузер сам всё рисует.",
    how: [
      "Сервер отдаёт минимальный HTML: <div id='root'></div>",
      "Браузер загружает JS-бандл (часто большой)",
      "React/Vue/Angular монтируются и рисуют UI",
      "Данные фетчатся через useEffect / RTK Query / SWR",
    ],
    pros: [
      "Простейший деплой — просто статичные файлы (S3, Nginx, CDN)",
      "Быстрая навигация после первой загрузки (SPA)",
      "Меньше нагрузки на сервер",
      "Отлично для авторизованных зон (дашборды, кабинеты)",
    ],
    cons: [
      "Плохой SEO — краулеры видят пустую страницу",
      "Долгий Time to Interactive (TTI) на медленных устройствах",
      "Мерцание контента (Content Flash) при загрузке данных",
      "Большой первый JS-бандл",
    ],
    when: [
      "✅ Личный кабинет, дашборд, CRM, админка",
      "✅ Приложения только для авторизованных пользователей",
      "✅ Инструменты типа Figma, Notion (очень интерактивные)",
      "✅ Страницы, где SEO не нужен",
      "❌ Блог, лендинг, интернет-магазин (важен SEO)",
      "❌ Страницы с медленным соединением у пользователей",
    ],
    cases: [
      {
        title: "Кейс: Финансовый дашборд",
        ok: true,
        text: "Банковский личный кабинет — данные всегда актуальные, SEO не нужен, пользователь авторизован. CSR идеален: быстрая навигация между вкладками, нет лишних серверных запросов.",
      },
      {
        title: "Кейс: Интернет-магазин",
        ok: false,
        text: "Страницы товаров важно индексировать. Если юзер открывает страницу впервые — будет мерцание, Googlebot увидит пустой div. CSR здесь провалится.",
      },
    ],
  },
  ssr: {
    title: "SSR",
    subtitle: "Server-Side Rendering",
    icon: "⬢",
    color: "#3b82f6",
    description:
      "HTML генерируется на сервере при каждом запросе. Браузер получает готовую разметку.",
    how: [
      "Запрос приходит на сервер (Node.js / Edge)",
      "Сервер делает запросы к БД / API",
      "Рендерит React-компоненты в HTML-строку",
      "Отдаёт готовый HTML клиенту (с данными внутри)",
      "Браузер делает Hydration — «оживляет» статичный HTML",
    ],
    pros: [
      "Отличный SEO — краулер видит полный HTML сразу",
      "Быстрый First Contentful Paint (FCP)",
      "Данные всегда свежие (на момент запроса)",
      "Нет мерцания контента",
    ],
    cons: [
      "Нагрузка на сервер при каждом запросе",
      "Time To First Byte (TTFB) выше — сервер должен отдать данные",
      "Сложнее кэшировать",
      "Hydration может быть медленной (большой JS)",
    ],
    when: [
      "✅ Страницы с персонализированным контентом (профиль, корзина)",
      "✅ Данные меняются очень часто (новости, биржа)",
      "✅ Нужен SEO + актуальные данные одновременно",
      "✅ Авторизация через cookies (читается на сервере)",
      "❌ Страницы с редко меняющимся контентом (лучше SSG)",
      "❌ Нет сервера — только статичный хостинг",
    ],
    nextjs: {
      name: "getServerSideProps",
      code: `// pages/profile.tsx (Next.js Pages Router)
export async function getServerSideProps(context) {
  const { req, params, query } = context;
  
  // Доступ к cookies/сессии
  const token = req.cookies.authToken;
  const user = await fetchUser(token);
  
  return {
    props: { user }, // передаётся в компонент
    // redirect: { destination: '/login' } // можно редиректить
    // notFound: true // можно вернуть 404
  };
}`,
      note: "Выполняется на сервере при каждом запросе. Имеет доступ к req/res.",
    },
    cases: [
      {
        title: "Кейс: Страница профиля пользователя",
        ok: true,
        text: "Нужны данные конкретного юзера из сессии, SEO не критичен, но рендер должен быть быстрым. SSR читает cookie → фетчит данные → отдаёт готовый HTML.",
      },
      {
        title: "Кейс: Каталог из 10 000 товаров",
        ok: false,
        text: "Каждый запрос к странице товара будет нагружать сервер. Если товары меняются раз в сутки — SSR избыточен, нужен SSG или ISR.",
      },
    ],
  },
  ssg: {
    title: "SSG",
    subtitle: "Static Site Generation",
    icon: "◇",
    color: "#10b981",
    description:
      "HTML генерируется один раз при сборке (build time). Результат — набор статичных файлов.",
    how: [
      "Во время npm run build сервер рендерит все страницы",
      "Генерируются статичные HTML-файлы",
      "Файлы деплоятся на CDN / статик-хостинг",
      "Каждый запрос получает готовый файл — мгновенно",
    ],
    pros: [
      "Максимальная скорость — просто файлы с CDN",
      "Отличный SEO",
      "Минимальная нагрузка на инфраструктуру",
      "Очень дёшево и просто хостить",
      "Отличная кэшируемость",
    ],
    cons: [
      "Данные могут устареть — они «заморожены» на момент билда",
      "Rebuild при каждом обновлении контента",
      "При тысячах страниц билд занимает много времени",
      "Нельзя использовать пользовательские данные (сессию, cookies)",
    ],
    when: [
      "✅ Блог, документация, лендинги",
      "✅ Маркетинговые сайты",
      "✅ Страницы с редко меняющимся контентом",
      "✅ Небольшие сайты с известным числом страниц",
      "❌ Персонализированный контент",
      "❌ Часто обновляемые данные (новости, цены)",
      "❌ Миллионы динамических страниц",
    ],
    nextjs: {
      name: "getStaticProps + getStaticPaths",
      code: `// pages/blog/[slug].tsx
export async function getStaticProps({ params }) {
  const post = await fetchPost(params.slug);
  
  return {
    props: { post },
    // revalidate: 60 // ISR — перегенерировать через 60 сек
  };
}

// Для динамических роутов — какие пути генерировать
export async function getStaticPaths() {
  const posts = await fetchAllPosts();
  
  return {
    paths: posts.map(p => ({ params: { slug: p.slug } })),
    fallback: false, // 'blocking' | true | false
  };
}`,
      note: "fallback: false — 404 для незнакомых путей. fallback: 'blocking' — SSR для новых путей, затем кэш.",
    },
    cases: [
      {
        title: "Кейс: Документация (как docs.react.dev)",
        ok: true,
        text: "Контент меняется редко (PR → merge → rebuild). Миллионы запросов — отдаются мгновенно с CDN. SEO отличный. SSG — идеальный выбор.",
      },
      {
        title: "Кейс: Новостной сайт с публикациями каждые 5 минут",
        ok: false,
        text: "Каждая новая статья требует полного rebuild. Читатели увидят устаревший контент. Нужен ISR или SSR.",
      },
    ],
  },
  isr: {
    title: "ISR",
    subtitle: "Incremental Static Regeneration",
    icon: "◈",
    color: "#8b5cf6",
    description:
      "Гибрид SSG + SSR. Страницы генерируются статично, но могут перегенерироваться в фоне через заданный интервал или по триггеру.",
    how: [
      "Первый запрос: отдаётся закэшированная статичная версия",
      "Если revalidate время истекло — запрос триггерит фоновую регенерацию",
      "Пока регенерация идёт — юзеры видят старую версию (stale-while-revalidate)",
      "После регенерации — все новые запросы получают свежую страницу",
      "On-demand ISR: вебхук явно инвалидирует кэш",
    ],
    pros: [
      "Скорость как у SSG (CDN)",
      "Данные актуальные (с задержкой до revalidate секунд)",
      "Нет нужды в полном rebuild при обновлении контента",
      "On-demand ISR: мгновенное обновление через API",
    ],
    cons: [
      "Сложнее отлаживать (stale-while-revalidate поведение)",
      "Нельзя для персонализированного контента",
      "Требует сервер (не работает на чистом статик-хостинге)",
      "Первый посетитель после истечения кэша ждёт",
    ],
    when: [
      "✅ Интернет-магазин: цены/наличие обновляются раз в час",
      "✅ Новостной сайт: статьи выходят несколько раз в день",
      "✅ Страницы товаров в e-commerce",
      "✅ CMS-контент (Contentful, Sanity) с вебхуками",
      "❌ Данные обновляются в реальном времени (биржевые котировки)",
      "❌ Персонализированный контент",
    ],
    nextjs: {
      name: "revalidate в getStaticProps / On-demand ISR",
      code: `// 1. Time-based ISR (revalidate каждые 60 секунд)
export async function getStaticProps() {
  const products = await fetchProducts();
  return {
    props: { products },
    revalidate: 60, // перегенерировать через 60 секунд
  };
}

// 2. On-demand ISR — вызывается через API Route
// pages/api/revalidate.ts
export default async function handler(req, res) {
  const secret = req.query.secret;
  if (secret !== process.env.REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  
  await res.revalidate('/products/123'); // инвалидировать конкретную страницу
  return res.json({ revalidated: true });
}`,
      note: "On-demand ISR вызывается из CMS-вебхука: обновил товар → дёрнул /api/revalidate → страница обновится.",
    },
    cases: [
      {
        title: "Кейс: E-commerce каталог",
        ok: true,
        text: "Менеджер обновил цену в CMS → CMS дёргает вебхук → /api/revalidate инвалидирует страницу товара → следующий посетитель видит новую цену. Скорость CDN + актуальность данных.",
      },
      {
        title: "Кейс: Биржевой терминал",
        ok: false,
        text: "Котировки меняются каждую миллисекунду. ISR с revalidate: 1 даст устаревшие данные. Нужен SSR + WebSocket или RSC с streaming.",
      },
    ],
  },
  rsc: {
    title: "RSC",
    subtitle: "React Server Components",
    icon: "⬟",
    color: "#ec4899",
    description:
      "Компоненты, которые рендерятся исключительно на сервере и никогда не попадают в JS-бандл клиента. Не путать с SSR — RSC это новая архитектурная модель.",
    how: [
      "RSC рендерится на сервере (Node / Edge) и сериализуется в специальный формат (RSC Payload)",
      "Клиент получает не HTML-строку, а React-дерево (можно стримить)",
      "Client Components ('use client') работают как раньше — с состоянием и хуками",
      "RSC могут быть вложены в Client Components, но не наоборот",
      "RSC не имеют доступа к useState, useEffect, браузерным API",
    ],
    pros: [
      "Zero JS bundle — серверные компоненты не добавляют JS на клиент",
      "Прямой доступ к БД, файловой системе без API-прослойки",
      "Автоматическое разбиение: только интерактивные части — Client Components",
      "Лучший DX в App Router: async/await прямо в компоненте",
      "Стриминг — компоненты отдаются по мере готовности",
    ],
    cons: [
      "Нельзя использовать хуки (useState, useEffect) — только в Client Components",
      "Нет доступа к браузерным API (window, localStorage)",
      "Сложнее ментальная модель для понимания границы server/client",
      "Только Next.js App Router и некоторые другие фреймворки",
      "Сериализация пропсов — нельзя передавать функции из RSC в Client Component",
    ],
    when: [
      "✅ Большие компоненты с тяжёлыми зависимостями (markdown-парсеры, i18n)",
      "✅ Прямые запросы к БД без REST/GraphQL прослойки",
      "✅ Компоненты без интерактивности (статичный UI)",
      "✅ Layout-компоненты, которые оборачивают страницы",
      "❌ Компоненты с состоянием (счётчики, формы, модалки)",
      "❌ Обработчики событий (onClick, onChange)",
      "❌ Браузерные API (localStorage, геолокация)",
    ],
    nextjs: {
      name: "App Router (Next.js 13+)",
      code: `// app/products/page.tsx — Server Component по умолчанию
// async/await прямо в компоненте, без useEffect
async function ProductsPage() {
  // Прямой запрос к БД — никакого API слоя!
  const products = await db.product.findMany();
  
  return (
    <div>
      {products.map(p => (
        // Интерактивная часть — Client Component
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

// components/ProductCard.tsx — Client Component
'use client'; // ← эта директива делает компонент клиентским

import { useState } from 'react';

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  
  return (
    <div>
      <h2>{product.name}</h2>
      <button onClick={() => setAdded(true)}>
        {added ? 'В корзине ✓' : 'В корзину'}
      </button>
    </div>
  );
}`,
      note: "В App Router всё по умолчанию — Server Component. 'use client' добавляется только там, где нужна интерактивность.",
    },
    cases: [
      {
        title: "Кейс: Страница товара в App Router",
        ok: true,
        text: "ProductPage (RSC) фетчит товар напрямую из БД → передаёт данные в ProductGallery (RSC, рендерит фото) и AddToCartButton (Client Component, нужен onClick). Никакого лишнего JS для галереи.",
      },
      {
        title: "Кейс: Форма с валидацией",
        ok: false,
        text: "Форма требует useState для хранения значений, useEffect для валидации — это Client Component. RSC не подходит, нужен 'use client'.",
      },
    ],
  },
  comparison: {
    title: "Сравнение",
    icon: "⊞",
  },
  nextjs_api: {
    title: "Next.js API",
    icon: "⊡",
  },
};

const comparisonData = [
  { feature: "SEO", csr: "❌ Плохо", ssr: "✅ Отлично", ssg: "✅ Отлично", isr: "✅ Отлично", rsc: "✅ Отлично" },
  { feature: "Скорость TTFB", csr: "✅ Быстро", ssr: "⚠️ Зависит", ssg: "✅ Мгновенно", isr: "✅ Мгновенно", rsc: "✅ Быстро" },
  { feature: "Актуальность данных", csr: "✅ Всегда свежие", ssr: "✅ На момент запроса", ssg: "❌ Только после rebuild", isr: "⚠️ С задержкой", rsc: "✅ На момент запроса" },
  { feature: "Нагрузка на сервер", csr: "✅ Минимум", ssr: "❌ Каждый запрос", ssg: "✅ Минимум", isr: "⚠️ Иногда", rsc: "⚠️ Умеренная" },
  { feature: "Персонализация", csr: "✅ Да (клиент)", ssr: "✅ Да (сервер)", ssg: "❌ Нет", isr: "❌ Нет", rsc: "✅ Да (сервер)" },
  { feature: "Статичный хостинг", csr: "✅ Да", ssr: "❌ Нет", ssg: "✅ Да", isr: "❌ Нет", rsc: "❌ Нет" },
  { feature: "JS на клиенте", csr: "❌ Весь бандл", ssr: "⚠️ Hydration", ssg: "⚠️ Hydration", isr: "⚠️ Hydration", rsc: "✅ Минимум" },
  { feature: "Поддержка в Next.js", csr: "✅", ssr: "✅", ssg: "✅", isr: "✅", rsc: "✅ App Router" },
];

const nextjsApiFunctions = [
  {
    name: "getServerSideProps",
    router: "Pages Router",
    when: "При каждом запросе",
    color: "#3b82f6",
    description: "Выполняется на сервере при каждом HTTP-запросе. Имеет доступ к req/res контексту.",
    access: ["req / res объекты", "cookies, headers", "query params", "Сессия/авторизация"],
    returns: ["props — передаются в компонент", "redirect — редирект", "notFound — страница 404"],
    code: `export async function getServerSideProps(context) {
  const { req, res, params, query, locale } = context;
  
  // Проверка авторизации
  const session = await getSession({ req });
  if (!session) {
    return { redirect: { destination: '/login', permanent: false } };
  }
  
  const data = await fetchUserData(session.user.id);
  
  return { props: { data } };
}`,
  },
  {
    name: "getStaticProps",
    router: "Pages Router",
    when: "Во время build / по revalidate",
    color: "#10b981",
    description: "Выполняется во время сборки. С revalidate становится ISR. Не имеет доступа к req/res.",
    access: ["params из URL", "locale", "preview mode", "previewData"],
    returns: ["props — передаются в компонент", "revalidate — ISR интервал в секундах", "notFound", "redirect"],
    code: `export async function getStaticProps({ params, locale }) {
  try {
    const post = await fetchPost(params.slug);
    
    if (!post) return { notFound: true };
    
    return {
      props: { post },
      revalidate: 3600, // ISR: обновлять каждый час
    };
  } catch {
    return { notFound: true };
  }
}`,
  },
  {
    name: "getStaticPaths",
    router: "Pages Router",
    when: "Во время build",
    color: "#10b981",
    description: "Используется вместе с getStaticProps для динамических роутов. Определяет, какие пути генерировать статично.",
    access: ["Список всех путей из API/БД"],
    returns: ["paths — массив params объектов", "fallback — поведение для неизвестных путей"],
    code: `export async function getStaticPaths() {
  const posts = await fetchAllPostSlugs();
  
  return {
    paths: posts.map(post => ({
      params: { slug: post.slug }
    })),
    // false: 404 для неизвестных
    // true: показать fallback, потом сгенерировать
    // 'blocking': SSR для новых, потом закэшировать
    fallback: 'blocking',
  };
}`,
  },
  {
    name: "getInitialProps",
    router: "Pages Router (устарело)",
    when: "Сервер (первый запрос) + клиент (навигация)",
    color: "#f59e0b",
    description: "⚠️ Устаревший способ (legacy). Работает как на сервере, так и на клиенте при SPA-навигации. Не оптимален — блокирует автоматическое статическое определение.",
    access: ["ctx.req / ctx.res (только первый запрос)", "ctx.query", "ctx.pathname"],
    returns: ["Объект с пропсами (напрямую, без обёртки)"],
    code: `// ⚠️ Устарело — используйте getServerSideProps
MyPage.getInitialProps = async (ctx) => {
  const { req, res, query } = ctx;
  
  // ПРОБЛЕМА: на клиенте req/res undefined!
  const isServer = !!req;
  
  const data = await fetchData(query.id);
  return { data }; // без props: {}
}`,
  },
  {
    name: "fetch в Server Component",
    router: "App Router",
    when: "При рендере компонента",
    color: "#ec4899",
    description: "В App Router данные фетчатся прямо в async Server Component. Next.js расширяет fetch с кэшированием и ревалидацией.",
    access: ["Прямой доступ к БД", "Серверные переменные окружения", "cookies(), headers() из next/headers"],
    returns: ["Данные используются прямо в компоненте"],
    code: `// app/products/[id]/page.tsx
import { cookies } from 'next/headers';

async function ProductPage({ params }) {
  // Эквивалент getServerSideProps — no-store
  const product = await fetch(\`/api/products/\${params.id}\`, {
    cache: 'no-store' // всегда свежие данные
  }).then(r => r.json());
  
  // Эквивалент getStaticProps — force-cache
  const categories = await fetch('/api/categories', {
    next: { revalidate: 3600 } // ISR-подобное кэширование
  }).then(r => r.json());
  
  const cookieStore = cookies();
  const token = cookieStore.get('token');
  
  return <ProductView product={product} />;
}`,
  },
  {
    name: "generateStaticParams",
    router: "App Router",
    when: "Во время build",
    color: "#ec4899",
    description: "Аналог getStaticPaths в App Router. Определяет параметры для статической генерации динамических сегментов.",
    access: ["Список всех параметров (из API/БД)"],
    returns: ["Массив объектов с параметрами"],
    code: `// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await fetchAllPosts();
  
  return posts.map(post => ({
    slug: post.slug,
  }));
}

// Опционально: поведение для неизвестных путей
export const dynamicParams = true; // SSR для новых путей
// export const dynamicParams = false; // 404 для новых путей`,
  },
];

export default function App() {
  const [active, setActive] = useState("overview");
  const [expandedCase, setExpandedCase] = useState(null);
  const [expandedFn, setExpandedFn] = useState(null);

  const navItems = ["overview", "csr", "ssr", "ssg", "isr", "rsc", "comparison", "nextjs_api"];

  const s = sections[active];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e2e8f0",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      display: "flex",
    }}>
      {/* Sidebar */}
      <nav style={{
        width: 220,
        flexShrink: 0,
        background: "#0f0f18",
        borderRight: "1px solid #1e1e2e",
        padding: "24px 0",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
      }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid #1e1e2e" }}>
          <div style={{ fontSize: 11, color: "#4a5568", letterSpacing: 3, textTransform: "uppercase" }}>
            Rendering
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#e2e8f0", marginTop: 4 }}>
            Strategies
          </div>
        </div>
        <div style={{ padding: "12px 0" }}>
          {navItems.map(key => {
            const sec = sections[key];
            const isActive = active === key;
            const color = sec.color || "#64748b";
            return (
              <button
                key={key}
                onClick={() => setActive(key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: "10px 20px",
                  background: isActive ? `${color}15` : "transparent",
                  border: "none",
                  borderLeft: isActive ? `2px solid ${color}` : "2px solid transparent",
                  color: isActive ? color : "#64748b",
                  cursor: "pointer",
                  textAlign: "left",
                  fontSize: 13,
                  transition: "all 0.15s",
                  fontFamily: "inherit",
                }}
              >
                <span style={{ fontSize: 16 }}>{sec.icon}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{sec.title}</div>
                  {sec.subtitle && <div style={{ fontSize: 10, opacity: 0.6 }}>{sec.subtitle}</div>}
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Content */}
      <main style={{ flex: 1, padding: "40px", maxWidth: 900, overflowX: "hidden" }}>

        {active === "overview" && (
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, background: "linear-gradient(135deg, #e2e8f0, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Стратегии рендеринга
            </h1>
            <p style={{ color: "#64748b", marginBottom: 40, fontSize: 15 }}>
              React / Next.js · Полный разбор всех подходов
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 40 }}>
              {["csr", "ssr", "ssg", "isr", "rsc"].map(key => {
                const sec = sections[key];
                return (
                  <button
                    key={key}
                    onClick={() => setActive(key)}
                    style={{
                      background: `linear-gradient(135deg, ${sec.color}08, ${sec.color}15)`,
                      border: `1px solid ${sec.color}30`,
                      borderRadius: 12,
                      padding: "20px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.2s",
                      color: "#e2e8f0",
                      fontFamily: "inherit",
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = sec.color + "80"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = sec.color + "30"}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 22, color: sec.color }}>{sec.icon}</span>
                      <div>
                        <span style={{ fontSize: 18, fontWeight: 700, color: sec.color }}>{sec.title}</span>
                        <span style={{ fontSize: 11, color: "#64748b", marginLeft: 8 }}>{sec.subtitle}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5, margin: 0 }}>
                      {sec.description}
                    </p>
                  </button>
                );
              })}

              <button
                onClick={() => setActive("nextjs_api")}
                style={{
                  background: "linear-gradient(135deg, #1e1e2e, #252535)",
                  border: "1px solid #2d2d3e",
                  borderRadius: 12,
                  padding: "20px",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "#e2e8f0",
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#4a5568"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#2d2d3e"}
              >
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>⊡ Next.js API</div>
                <p style={{ fontSize: 13, color: "#64748b", margin: 0, lineHeight: 1.5 }}>
                  getServerSideProps, getStaticProps, getStaticPaths, generateStaticParams и другие
                </p>
              </button>
            </div>

            <div style={{ background: "#0f0f18", border: "1px solid #1e1e2e", borderRadius: 12, padding: 24 }}>
              <h3 style={{ fontSize: 14, color: "#64748b", textTransform: "uppercase", letterSpacing: 2, margin: "0 0 16px" }}>
                Когда что выбирать — шпаргалка
              </h3>
              {[
                { q: "Страница только для авторизованных?", a: "CSR или SSR", colors: ["#f59e0b", "#3b82f6"] },
                { q: "Блог / документация / лендинг?", a: "SSG", colors: ["#10b981"] },
                { q: "SEO важен + данные меняются?", a: "ISR или SSR", colors: ["#8b5cf6", "#3b82f6"] },
                { q: "Хочешь убрать лишний JS?", a: "RSC (App Router)", colors: ["#ec4899"] },
                { q: "Только статичный хостинг?", a: "SSG или CSR", colors: ["#10b981", "#f59e0b"] },
                { q: "Персонализация на странице?", a: "CSR / SSR / RSC", colors: ["#f59e0b", "#3b82f6", "#ec4899"] },
              ].map(({ q, a, colors }) => (
                <div key={q} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e1e2e" }}>
                  <span style={{ fontSize: 13, color: "#94a3b8" }}>{q}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    {colors.map((c, i) => (
                      <span key={i} style={{ fontSize: 12, background: c + "20", color: c, padding: "2px 8px", borderRadius: 4, border: `1px solid ${c}40` }}>
                        {a.split(" / ")[i] || a.split(" или ")[i] || a}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {["csr", "ssr", "ssg", "isr", "rsc"].includes(active) && (() => {
          const sec = sections[active];
          return (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 32, color: sec.color }}>{sec.icon}</span>
                <div>
                  <h1 style={{ fontSize: 32, fontWeight: 800, color: sec.color, margin: 0 }}>{sec.title}</h1>
                  <div style={{ fontSize: 14, color: "#64748b" }}>{sec.subtitle}</div>
                </div>
              </div>
              <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.6, marginBottom: 32, paddingLeft: 44 }}>
                {sec.description}
              </p>

              {/* How it works */}
              <section style={{ marginBottom: 28 }}>
                <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: "#64748b", marginBottom: 12 }}>Как работает</h2>
                <div style={{ background: "#0f0f18", border: "1px solid #1e1e2e", borderRadius: 10, padding: 20 }}>
                  {sec.how.map((step, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, marginBottom: i < sec.how.length - 1 ? 10 : 0 }}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", background: sec.color + "20", border: `1px solid ${sec.color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: sec.color, flexShrink: 0, marginTop: 1 }}>
                        {i + 1}
                      </div>
                      <span style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{step}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Pros / Cons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
                <div style={{ background: "#0a1a0f", border: "1px solid #1a3a1e", borderRadius: 10, padding: 18 }}>
                  <h3 style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 2, color: "#4ade80", margin: "0 0 12px" }}>Плюсы</h3>
                  {sec.pros.map((p, i) => (
                    <div key={i} style={{ fontSize: 13, color: "#86efac", marginBottom: 7, paddingLeft: 14, position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "#4ade80" }}>+</span>
                      {p}
                    </div>
                  ))}
                </div>
                <div style={{ background: "#1a0a0a", border: "1px solid #3a1a1a", borderRadius: 10, padding: 18 }}>
                  <h3 style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 2, color: "#f87171", margin: "0 0 12px" }}>Минусы</h3>
                  {sec.cons.map((c, i) => (
                    <div key={i} style={{ fontSize: 13, color: "#fca5a5", marginBottom: 7, paddingLeft: 14, position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "#f87171" }}>−</span>
                      {c}
                    </div>
                  ))}
                </div>
              </div>

              {/* When to use */}
              <section style={{ marginBottom: 28 }}>
                <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: "#64748b", marginBottom: 12 }}>Когда использовать</h2>
                <div style={{ background: "#0f0f18", border: "1px solid #1e1e2e", borderRadius: 10, padding: 20 }}>
                  {sec.when.map((w, i) => (
                    <div key={i} style={{ fontSize: 13, color: w.startsWith("✅") ? "#86efac" : "#fca5a5", marginBottom: 6, lineHeight: 1.5 }}>
                      {w}
                    </div>
                  ))}
                </div>
              </section>

              {/* Next.js API */}
              {sec.nextjs && (
                <section style={{ marginBottom: 28 }}>
                  <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: "#64748b", marginBottom: 12 }}>
                    Next.js: {sec.nextjs.name}
                  </h2>
                  <div style={{ background: "#0f0f18", border: `1px solid ${sec.color}30`, borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ padding: "10px 16px", background: sec.color + "10", borderBottom: `1px solid ${sec.color}20`, fontSize: 12, color: sec.color }}>
                      {sec.nextjs.note}
                    </div>
                    <pre style={{ margin: 0, padding: 20, fontSize: 12, lineHeight: 1.7, color: "#94a3b8", overflowX: "auto" }}>
                      <code>{sec.nextjs.code}</code>
                    </pre>
                  </div>
                </section>
              )}

              {/* Cases */}
              <section>
                <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: "#64748b", marginBottom: 12 }}>Кейсы</h2>
                <div style={{ display: "grid", gap: 12 }}>
                  {sec.cases.map((c, i) => (
                    <div
                      key={i}
                      style={{
                        background: c.ok ? "#0a1a0f" : "#1a0a0a",
                        border: `1px solid ${c.ok ? "#1a3a1e" : "#3a1a1a"}`,
                        borderRadius: 10,
                        padding: 18,
                        cursor: "pointer",
                      }}
                      onClick={() => setExpandedCase(expandedCase === `${active}-${i}` ? null : `${active}-${i}`)}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: c.ok ? "#4ade80" : "#f87171" }}>
                          <span>{c.ok ? "✅" : "❌"}</span>
                          {c.title}
                        </div>
                        <span style={{ fontSize: 12, color: "#64748b" }}>{expandedCase === `${active}-${i}` ? "▲" : "▼"}</span>
                      </div>
                      {expandedCase === `${active}-${i}` && (
                        <p style={{ margin: "12px 0 0", fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{c.text}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          );
        })()}

        {active === "comparison" && (
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: "#e2e8f0" }}>Сравнение стратегий</h1>
            <p style={{ color: "#64748b", marginBottom: 32, fontSize: 15 }}>CSR / SSR / SSG / ISR / RSC</p>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr>
                    <th style={{ padding: "12px 16px", textAlign: "left", color: "#64748b", fontSize: 11, textTransform: "uppercase", letterSpacing: 2, borderBottom: "1px solid #1e1e2e" }}>
                      Характеристика
                    </th>
                    {["csr", "ssr", "ssg", "isr", "rsc"].map(key => (
                      <th key={key} style={{ padding: "12px 16px", textAlign: "center", color: sections[key].color, fontSize: 12, borderBottom: "1px solid #1e1e2e" }}>
                        {sections[key].title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "#0f0f18" }}>
                      <td style={{ padding: "12px 16px", color: "#94a3b8", borderBottom: "1px solid #1e1e2e11" }}>
                        {row.feature}
                      </td>
                      {["csr", "ssr", "ssg", "isr", "rsc"].map(key => (
                        <td key={key} style={{ padding: "12px 16px", textAlign: "center", fontSize: 12, borderBottom: "1px solid #1e1e2e11" }}>
                          {row[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: 32, background: "#0f0f18", border: "1px solid #1e1e2e", borderRadius: 12, padding: 24 }}>
              <h3 style={{ fontSize: 14, color: "#e2e8f0", marginBottom: 16 }}>💡 Можно комбинировать!</h3>
              <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, marginBottom: 12 }}>
                В реальных проектах стратегии миксуются. Например, в Next.js App Router одно и то же приложение может иметь:
              </p>
              <div style={{ display: "grid", gap: 8 }}>
                {[
                  { path: "/", strategy: "SSG", color: "#10b981", desc: "Главная страница — статичная, генерируется при билде" },
                  { path: "/blog/[slug]", strategy: "ISR", color: "#8b5cf6", desc: "Статьи — ISR с revalidate: 3600" },
                  { path: "/dashboard", strategy: "RSC + CSR", color: "#ec4899", desc: "Дашборд — RSC для данных, Client Components для интерактивности" },
                  { path: "/checkout", strategy: "SSR", color: "#3b82f6", desc: "Оформление заказа — SSR для актуальности корзины + cookies" },
                  { path: "/profile", strategy: "CSR", color: "#f59e0b", desc: "Профиль — CSR, только для авторизованных" },
                ].map(({ path, strategy, color, desc }) => (
                  <div key={path} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 14px", background: color + "08", borderRadius: 8, border: `1px solid ${color}20` }}>
                    <code style={{ fontSize: 12, color: color, minWidth: 130, flexShrink: 0 }}>{path}</code>
                    <span style={{ fontSize: 11, background: color + "20", color, padding: "2px 6px", borderRadius: 4, flexShrink: 0 }}>{strategy}</span>
                    <span style={{ fontSize: 12, color: "#64748b" }}>{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {active === "nextjs_api" && (
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: "#e2e8f0" }}>Next.js Data Fetching API</h1>
            <p style={{ color: "#64748b", marginBottom: 12, fontSize: 15 }}>
              Pages Router vs App Router — полный разбор всех функций
            </p>

            <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
              <span style={{ fontSize: 12, background: "#10b98120", color: "#10b981", padding: "4px 10px", borderRadius: 6, border: "1px solid #10b98140" }}>Pages Router</span>
              <span style={{ fontSize: 12, background: "#ec489920", color: "#ec4899", padding: "4px 10px", borderRadius: 6, border: "1px solid #ec489940" }}>App Router</span>
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              {nextjsApiFunctions.map((fn, i) => {
                const isExpanded = expandedFn === i;
                const isAppRouter = fn.router === "App Router";
                const isLegacy = fn.router.includes("устарело");
                return (
                  <div key={i} style={{ background: "#0f0f18", border: `1px solid ${fn.color}30`, borderRadius: 12, overflow: "hidden" }}>
                    <button
                      onClick={() => setExpandedFn(isExpanded ? null : i)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "16px 20px",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "#e2e8f0",
                        fontFamily: "inherit",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <code style={{ fontSize: 15, fontWeight: 700, color: fn.color }}>{fn.name}</code>
                        <span style={{
                          fontSize: 11,
                          background: isAppRouter ? "#ec489920" : isLegacy ? "#f59e0b20" : "#10b98120",
                          color: isAppRouter ? "#ec4899" : isLegacy ? "#f59e0b" : "#10b981",
                          padding: "2px 8px",
                          borderRadius: 4,
                          border: `1px solid ${isAppRouter ? "#ec489940" : isLegacy ? "#f59e0b40" : "#10b98140"}`,
                        }}>
                          {fn.router}
                        </span>
                        <span style={{ fontSize: 11, color: "#64748b" }}>Запуск: {fn.when}</span>
                      </div>
                      <span style={{ color: "#64748b" }}>{isExpanded ? "▲" : "▼"}</span>
                    </button>

                    {isExpanded && (
                      <div style={{ padding: "0 20px 20px", borderTop: "1px solid #1e1e2e" }}>
                        <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, margin: "16px 0" }}>
                          {fn.description}
                        </p>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                          <div>
                            <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>
                              Доступно в контексте
                            </div>
                            {fn.access.map((a, j) => (
                              <div key={j} style={{ fontSize: 12, color: "#7dd3fc", marginBottom: 4, paddingLeft: 12, position: "relative" }}>
                                <span style={{ position: "absolute", left: 0, color: "#64748b" }}>·</span>
                                {a}
                              </div>
                            ))}
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>
                              Может вернуть
                            </div>
                            {fn.returns.map((r, j) => (
                              <div key={j} style={{ fontSize: 12, color: "#86efac", marginBottom: 4, paddingLeft: 12, position: "relative" }}>
                                <span style={{ position: "absolute", left: 0, color: "#64748b" }}>·</span>
                                {r}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div style={{ background: "#080810", borderRadius: 8, overflow: "hidden", border: `1px solid ${fn.color}20` }}>
                          <div style={{ padding: "8px 14px", background: fn.color + "10", fontSize: 11, color: fn.color, borderBottom: `1px solid ${fn.color}20` }}>
                            Пример
                          </div>
                          <pre style={{ margin: 0, padding: 16, fontSize: 12, lineHeight: 1.7, color: "#94a3b8", overflowX: "auto" }}>
                            <code>{fn.code}</code>
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 24, background: "#0a0a0f", border: "1px solid #1e1e2e", borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 13, color: "#64748b", textTransform: "uppercase", letterSpacing: 2, margin: "0 0 12px" }}>
                Миграция Pages → App Router
              </h3>
              {[
                { from: "getServerSideProps", to: "async Server Component + cache: 'no-store'" },
                { from: "getStaticProps", to: "async Server Component + cache: 'force-cache' / next: { revalidate }" },
                { from: "getStaticPaths", to: "generateStaticParams" },
                { from: "getInitialProps", to: "async Server Component (избавьтесь от него)" },
              ].map(({ from, to }) => (
                <div key={from} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, fontSize: 12 }}>
                  <code style={{ color: "#10b981", minWidth: 180 }}>{from}</code>
                  <span style={{ color: "#64748b" }}>→</span>
                  <code style={{ color: "#ec4899" }}>{to}</code>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
