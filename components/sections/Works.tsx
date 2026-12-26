import Rule from '@/components/ui/Rule'

type Project = {
  id: string
  index: string
  title: string
  domain: string
  url: string | null
  category: string
  result: string
  description: string
  image: string | null
  imageNote: string | null
}

const projects: Project[] = [
  {
    id: 'project-1',
    index: '(01)',
    title: 'МЕДИАПОРТАЛ О НЕДВИЖИМОСТИ',
    domain: 'moscowglade.ru',
    url: 'https://moscowglade.ru/',
    category: 'Сайты · Next.js',
    result: '406 SEO-статей',
    description:
      'Медиапортал об элитной недвижимости Москвы с потоком контента без человека. WordPress + Yoast SEO, 8 рубрик под премиум-сегмент ЦАО. Контент-конвейер на n8n: сбор данных → AI-генерация → публикация по расписанию → автоперелинковка.',
    image: '/projects/glade.webp',
    imageNote: null,
  },
  {
    id: 'project-2',
    index: '(02)',
    title: 'КОНВЕРТЕР ВАЛЮТ',
    domain: 'rubyl.ru',
    url: 'https://rubyl.ru/',
    category: 'Programmatic SEO',
    result: '42 660 страниц · Lighthouse 99',
    description:
      '42 660 канонических страниц из базы по шаблонам. 680 000+ алиасов через 308-редиректы на Redis. Sitemap вне билда, 6 шардов. Курсы ЦБ через n8n каждые 5–7 минут. Каталоги банкнот и монет: 194 страны.',
    image: '/projects/rubyl.webp',
    imageNote: null,
  },
  {
    id: 'project-3',
    index: '(03)',
    title: 'PROPTECH-ЛЕНДИНГ',
    domain: 'демо',
    url: null,
    category: 'Сайт-каталог',
    result: '13 секций · карта на 65 000 объектов',
    description:
      'Коммерческий лендинг под услугу интеграции фидов недвижимости. Живое демо в iframe: интерактивная карта 65 000+ объектов без регистрации. Тарифы 90 000 / 130 000 / 180 000 ₽. Блок «кому подходит / не подходит» фильтрует нецелевых до звонка.',
    image: '/projects/domflow.webp',
    imageNote: null,
  },
  {
    id: 'project-4',
    index: '(04)',
    title: 'КАТАЛОГ НЕДВИЖИМОСТИ',
    domain: 'moscowavenue.ru',
    url: 'https://moscowavenue.ru/',
    category: 'Сайты · Next.js',
    result: '65 000 объектов · автосинхронизация',
    description:
      'Парсер XML-фидов застройщиков с нормализацией полей. Автосинхронизация по расписанию: новые подтягиваются, проданные скрываются. Интерактивная карта с кластеризацией, не виснет на мобильных. AI-генерация описаний из данных фида.',
    image: '/projects/avenue.webp',
    imageNote: null,
  },
]

const anchors = [
  { label: 'МЕДИАПОРТАЛ', href: '#project-1' },
  { label: 'КОНВЕРТЕР ВАЛЮТ', href: '#project-2' },
  { label: 'PROPTECH', href: '#project-3' },
  { label: 'КАТАЛОГ НЕДВИЖИМОСТИ', href: '#project-4' },
]

export default function Works() {
  return (
    <section id="works">
      {/* ── 1. Градиентная шапка ───────────────────────────────── */}
      <div
        className="flex w-full flex-col justify-end"
        style={{
          minHeight: '100vh',
          background:
            'linear-gradient(180deg, #7A1C00 0%, #C73400 18%, #FF6B00 48%, #FFA76B 74%, #ffffff 96%, #ffffff 100%)',
        }}
      >
        <div style={{ width: '100%', overflow: 'hidden' }}>
          <h2
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'center',
              fontSize: '9.2vw',
              lineHeight: 0.82,
              letterSpacing: '-0.055em',
              fontWeight: 700,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              color: '#000000',
              margin: 0,
            }}
          >
            ИЗБРАННЫЕ РАБОТЫ
          </h2>
        </div>
      </div>

      {/* ── 2. Полоса имён проектов — чёрным на белом ───────────── */}
      <div className="w-full bg-white">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-2 py-3 md:px-3">
          {anchors.map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="small uppercase tracking-wider transition-opacity hover:opacity-60"
              style={{ color: '#000000' }}
            >
              {a.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── 3. Четыре блока проектов ───────────────────────────── */}
      <div className="bg-white">
        <div className="container">
          {projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }}
              className="scroll-mt-24 py-10 md:py-16"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
                {/* картинка слева */}
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-lg"
                  style={{ background: '#F5F5F5' }}
                >
                  {p.image ? (
                    <picture>
                      <source srcSet={p.image} type="image/webp" />
                      <img
                        src={p.image.replace('.webp', '.jpg')}
                        alt={`${p.title} — ${p.domain}`}
                        width={1200}
                        height={640}
                        loading="lazy"
                        decoding="async"
                        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                      />
                    </picture>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                      <span className="accent-serif" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', color: '#000000' }}>
                        {p.domain}
                      </span>
                      <span className="small" style={{ color: '#6b6b6b' }}>
                        {p.imageNote}
                      </span>
                    </div>
                  )}
                </div>

                {/* текст справа */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 flex-1 items-start gap-3 pr-4">
                      <span
                        className="h-6 w-6 shrink-0 rounded-full"
                        style={{ border: '1px solid rgba(0,0,0,0.2)', marginTop: '0.22em' }}
                      />
                      <h3 className="h3 uppercase" style={{ color: '#000000' }}>
                        {p.title}
                      </h3>
                    </div>
                    <span
                      className="accent-serif shrink-0"
                      style={{ fontSize: 'clamp(1.5rem,2.5vw,2rem)', color: '#6b6b6b' }}
                    >
                      {p.index}
                    </span>
                  </div>

                  <p className="body" style={{ color: '#6b6b6b' }}>
                    {p.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4">
                    <div style={{ borderTop: '1px solid rgba(0,0,0,0.12)', paddingTop: 12 }}>
                      <div className="num-label" style={{ color: '#969696' }}>САЙТ</div>
                      <div className="small mt-1" style={{ color: '#000000' }}>{p.domain}</div>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(0,0,0,0.12)', paddingTop: 12 }}>
                      <div className="num-label" style={{ color: '#969696' }}>НИША</div>
                      <div className="small mt-1" style={{ color: '#000000' }}>{p.category}</div>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(0,0,0,0.12)', paddingTop: 12 }}>
                      <div className="num-label" style={{ color: '#969696' }}>РЕЗУЛЬТАТ</div>
                      <div className="small mt-1" style={{ color: '#000000' }}>{p.result}</div>
                    </div>
                  </div>

                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="small uppercase tracking-wider text-black underline-offset-4 hover:underline"
                    >
                      VIEW PROJECT →
                    </a>
                  ) : (
                    <span className="small uppercase tracking-wider" style={{ color: '#b8b8b8' }}>
                      СКОРО
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }} />
        </div>
      </div>

      {/* ── 4. Мозаика превью ──────────────────────────────────── */}
      <div className="bg-white pb-16 md:pb-24">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {projects.filter((p) => p.image).map((p) => (
              <a
                key={`mosaic-${p.id}`}
                href={`#${p.id}`}
                className="group relative aspect-[16/10] overflow-hidden rounded-lg"
                style={{ background: '#F5F5F5' }}
              >
                <img
                  src={p.image as string}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', transition: 'transform .5s ease' }}
                  className="group-hover:scale-[1.04]"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
