type Project = {
  id: string
  index: string
  title: string
  summary: string
  image: string
  liveSite: string
  liveUrl: string | null
  industry: string
  published: string
  deliverables: string[]
}

const projects: Project[] = [
  {
    id: 'project-1',
    index: '(01)',
    title: 'МЕДИАПОРТАЛ О НЕДВИЖИМОСТИ',
    summary:
      'Портал об элитной недвижимости Москвы. 406 SEO-статей, которые публикуются без человека.',
    image: '/projects/glade.webp',
    liveSite: 'MOSCOWGLADE.RU',
    liveUrl: 'https://moscowglade.ru/',
    industry: 'МЕДИА · WORDPRESS',
    published: '2026',
    deliverables: ['САЙТ', 'YOAST SEO', 'КОНТЕНТ-КОНВЕЙЕР'],
  },
  {
    id: 'project-2',
    index: '(02)',
    title: 'КОНВЕРТЕР ВАЛЮТ',
    summary:
      '42 660 канонических страниц из базы по шаблонам. Lighthouse 99/83, курсы ЦБ каждые 5 минут.',
    image: '/projects/rubyl.webp',
    liveSite: 'RUBYL.RU',
    liveUrl: 'https://rubyl.ru/',
    industry: 'PROGRAMMATIC SEO',
    published: '2026',
    deliverables: ['NEXT.JS', '42 660 СТРАНИЦ', 'REDIS-РЕДИРЕКТЫ'],
  },
  {
    id: 'project-3',
    index: '(03)',
    title: 'PROPTECH-ЛЕНДИНГ',
    summary:
      'Продающий лендинг услуги интеграции фидов недвижимости с живым демо-каталогом.',
    image: '/projects/domflow.webp',
    liveSite: 'DOM.FLOW',
    liveUrl: null,
    industry: 'САЙТ-КАТАЛОГ',
    published: '2026',
    deliverables: ['ЛЕНДИНГ', 'ЖИВОЕ ДЕМО', '13 СЕКЦИЙ'],
  },
  {
    id: 'project-4',
    index: '(04)',
    title: 'КАТАЛОГ НЕДВИЖИМОСТИ',
    summary:
      'Парсинг XML-фидов застройщиков, автосинхронизация, карта на 65 000 объектов.',
    image: '/projects/avenue.webp',
    liveSite: 'MOSCOWAVENUE.RU',
    liveUrl: 'https://moscowavenue.ru/',
    industry: 'САЙТ · NEXT.JS',
    published: '2026',
    deliverables: ['ПАРСЕР ФИДОВ', 'КАРТА', 'AI-ОПИСАНИЯ'],
  },
  {
    id: 'project-5',
    index: '(05)',
    title: 'АВТОПОСТИНГ КОНТЕНТА',
    summary:
      'n8n-конвейер: RSS → AI-генерация → WordPress, Telegram и ВК. Работает без человека.',
    image: '/projects/n8n.webp',
    liveSite: 'N8N WORKFLOW',
    liveUrl: null,
    industry: 'АВТОМАТИЗАЦИЯ',
    published: '2026',
    deliverables: ['N8N', 'AI-ГЕНЕРАЦИЯ', 'WORDPRESS · TG · VK'],
  },
]

const anchors = [
  { label: 'МЕДИАПОРТАЛ', href: '#project-1' },
  { label: 'КОНВЕРТЕР', href: '#project-2' },
  { label: 'PROPTECH', href: '#project-3' },
  { label: 'КАТАЛОГ', href: '#project-4' },
  { label: 'АВТОПОСТИНГ', href: '#project-5' },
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

      {/* ── 2. Полоса имён проектов ─────────────────────────────── */}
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

      {/* ── 3. Проекты: картинка слева, метаданные справа ───────── */}
      <div className="bg-white">
        <div className="container">
          {projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }}
              className="scroll-mt-24 py-8 md:py-12"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
                {/* картинка слева */}
                <div className="overflow-hidden" style={{ background: '#F5F5F5' }}>
                  <picture>
                    <source srcSet={p.image} type="image/webp" />
                    <img
                      src={p.image.replace('.webp', '.jpg')}
                      alt={`${p.title} — ${p.liveSite}`}
                      width={600}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      style={{ display: 'block', width: '100%', height: 'auto' }}
                    />
                  </picture>
                </div>

                {/* метаданные справа */}
                <div className="flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      className="uppercase"
                      style={{
                        color: '#000000',
                        fontSize: 'clamp(1.15rem,1.5vw,1.6rem)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.1,
                        margin: 0,
                        fontWeight: 600,
                      }}
                    >
                      {p.title}
                    </h3>
                    <span className="num-label shrink-0" style={{ color: '#969696' }}>
                      {p.index}
                    </span>
                  </div>

                  <p
                    className="mt-3 max-w-[46ch]"
                    style={{ color: '#6b6b6b', fontSize: '0.9rem', lineHeight: 1.45 }}
                  >
                    {p.summary}
                  </p>

                  <div className="mt-auto pt-8">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
                      <div>
                        <div className="num-label" style={{ color: '#B8B8B8' }}>
                          САЙТ
                        </div>
                        {p.liveUrl ? (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="small mt-1 block underline-offset-4 hover:underline"
                            style={{ color: '#000000' }}
                          >
                            {p.liveSite}
                          </a>
                        ) : (
                          <span className="small mt-1 block" style={{ color: '#000000' }}>
                            {p.liveSite}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="num-label" style={{ color: '#B8B8B8' }}>
                          НИША
                        </div>
                        <div className="small mt-1" style={{ color: '#000000' }}>
                          {p.industry}
                        </div>
                      </div>
                      <div>
                        <div className="num-label" style={{ color: '#B8B8B8' }}>
                          ГОД
                        </div>
                        <div className="small mt-1" style={{ color: '#000000' }}>
                          {p.published}
                        </div>
                      </div>
                      <div>
                        <div className="num-label" style={{ color: '#B8B8B8' }}>
                          ЧТО СДЕЛАНО
                        </div>
                        <div className="small mt-1" style={{ color: '#000000' }}>
                          {p.deliverables.map((d) => (
                            <span key={d} className="block">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="small uppercase tracking-wider underline-offset-4 hover:underline"
                          style={{ color: '#000000' }}
                        >
                          СМОТРЕТЬ ПРОЕКТ →
                        </a>
                      ) : (
                        <span
                          className="small uppercase tracking-wider"
                          style={{ color: '#B8B8B8' }}
                        >
                          ДЕМО ПО ЗАПРОСУ
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }} />
        </div>
      </div>
    </section>
  )
}
