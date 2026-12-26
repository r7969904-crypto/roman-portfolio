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
    title: 'Moscow Glade',
    summary:
      'Медиапортал об элитной недвижимости Москвы. 406 SEO-статей публикуются без человека.',
    image: '/projects/glade.webp',
    liveSite: 'MOSCOWGLADE.RU',
    liveUrl: 'https://moscowglade.ru/',
    industry: 'МЕДИА · WORDPRESS',
    published: '©2026',
    deliverables: ['САЙТ', 'YOAST SEO', 'КОНТЕНТ-КОНВЕЙЕР'],
  },
  {
    id: 'project-2',
    index: '(02)',
    title: 'Rubyl',
    summary:
      '42 660 страниц из базы по шаблонам. Lighthouse 99/83, курсы ЦБ каждые 5 минут.',
    image: '/projects/rubyl.webp',
    liveSite: 'RUBYL.RU',
    liveUrl: 'https://rubyl.ru/',
    industry: 'PROGRAMMATIC SEO',
    published: '©2026',
    deliverables: ['NEXT.JS', '42 660 СТРАНИЦ', 'REDIS-РЕДИРЕКТЫ'],
  },
  {
    id: 'project-3',
    index: '(03)',
    title: 'DOM.FLOW',
    summary:
      'Продающий лендинг услуги интеграции фидов недвижимости с живым демо-каталогом.',
    image: '/projects/domflow.webp',
    liveSite: 'DOM.FLOW',
    liveUrl: null,
    industry: 'САЙТ-КАТАЛОГ',
    published: '©2026',
    deliverables: ['ЛЕНДИНГ', 'ЖИВОЕ ДЕМО', '13 СЕКЦИЙ'],
  },
  {
    id: 'project-4',
    index: '(04)',
    title: 'Moscow Avenue',
    summary:
      'Парсинг XML-фидов застройщиков, автосинхронизация, карта на 65 000 объектов.',
    image: '/projects/avenue.webp',
    liveSite: 'MOSCOWAVENUE.RU',
    liveUrl: 'https://moscowavenue.ru/',
    industry: 'САЙТ · NEXT.JS',
    published: '©2026',
    deliverables: ['ПАРСЕР ФИДОВ', 'КАРТА', 'AI-ОПИСАНИЯ'],
  },
  {
    id: 'project-5',
    index: '(05)',
    title: 'Autoposting',
    summary:
      'n8n-конвейер: RSS → AI-генерация → WordPress, Telegram и ВК. Работает без человека.',
    image: '/projects/n8n.webp',
    liveSite: 'N8N WORKFLOW',
    liveUrl: null,
    industry: 'АВТОМАТИЗАЦИЯ',
    published: '©2026',
    deliverables: ['N8N', 'AI-ГЕНЕРАЦИЯ', 'WORDPRESS · TG · VK'],
  },
]

export default function Works() {
  return (
    <section id="works">
      {/* ── 1. Тёмная шапка с гигантским заголовком ─────────────── */}
      <div
        className="relative flex w-full flex-col justify-center overflow-hidden bg-[#050505]"
        style={{ minHeight: '72vh' }}
      >
        <div className="container">
          <div className="flex items-center justify-between pb-6">
            <p className="num-label" style={{ color: 'rgba(255,255,255,0.55)' }}>
              ИЗБРАННЫЕ РАБОТЫ
            </p>
            <p className="num-label" style={{ color: 'rgba(255,255,255,0.55)' }}>
              (02)
            </p>
          </div>

          <div style={{ width: '100%', overflow: 'hidden' }}>
            <h2
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'center',
                fontSize: '6.5vw',
                lineHeight: 0.84,
                letterSpacing: '-0.055em',
                fontWeight: 600,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: 'transparent',
                WebkitTextStrokeWidth: '1.5px',
                WebkitTextStrokeColor: 'rgba(255,255,255,0.9)',
                paintOrder: 'stroke',
                margin: 0,
              }}
            >
              SELECTED WORK
            </h2>
          </div>
        </div>
      </div>

      {/* ── 2. Список проектов: картинка вплотную к краю ────────── */}
      <div className="bg-white">
        {projects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            className="scroll-mt-0"
            style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* картинка — без отступов, вплотную к левому краю */}
              <a
                href={p.liveUrl ?? `#${p.id}`}
                target={p.liveUrl ? '_blank' : undefined}
                rel={p.liveUrl ? 'noopener noreferrer' : undefined}
                className="dev-stage"
              >
                {/* ноутбук */}
                <div className="dev-laptop">
                  <div className="dev-laptop-screen">
                    <picture>
                      <source srcSet={p.image} type="image/webp" />
                      <img
                        className="dev-screen-img"
                        src={p.image.replace('.webp', '.jpg')}
                        alt={`${p.title} — ${p.liveSite}`}
                        width={600}
                        height={600}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <div className="dev-laptop-base" />
                </div>

                {/* планшет */}
                <div className="dev-tablet">
                  <img className="dev-screen-img" src={p.image} alt="" aria-hidden="true" loading="lazy" />
                </div>

                {/* телефон */}
                <div className="dev-phone">
                  <img className="dev-screen-img" src={p.image} alt="" aria-hidden="true" loading="lazy" />
                </div>
              </a>

              {/* правая колонка с метаданными */}
              <div className="flex flex-col px-4 py-6 md:px-8 md:py-8">
                {/* шапка: иконка + название + номер */}
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-start gap-2.5">
                    <span
                      className="mt-1 block shrink-0"
                      style={{
                        width: 14,
                        height: 14,
                        background: '#000',
                        borderRadius: 2,
                      }}
                    />
                    <h3
                      style={{
                        margin: 0,
                        color: '#000000',
                        fontSize: 'clamp(0.95rem, 1.05vw, 1.1rem)',
                        fontWeight: 600,
                        letterSpacing: '-0.01em',
                        lineHeight: 1.15,
                      }}
                    >
                      {p.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      color: '#000000',
                      fontSize: '0.7rem',
                      letterSpacing: '0.02em',
                      lineHeight: 1,
                    }}
                  >
                    {p.index}
                  </span>
                </div>

                {/* описание — 2 строки серым */}
                <p
                  className="mt-2"
                  style={{
                    color: '#8A8A8A',
                    fontSize: '0.68rem',
                    lineHeight: 1.4,
                    maxWidth: '42ch',
                    margin: 0,
                  }}
                >
                  {p.summary}
                </p>

                {/* метаданные — прижаты к низу */}
                <div className="mt-auto pt-16">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                    <div>
                      <div style={{ color: '#B8B8B8', fontSize: '0.62rem', lineHeight: 1.2 }}>
                        Live Site
                      </div>
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block underline-offset-4 hover:underline"
                          style={{ color: '#000000', fontSize: '0.68rem', lineHeight: 1.2 }}
                        >
                          {p.liveSite}
                        </a>
                      ) : (
                        <span
                          className="mt-1 block"
                          style={{ color: '#000000', fontSize: '0.68rem', lineHeight: 1.2 }}
                        >
                          {p.liveSite}
                        </span>
                      )}
                    </div>

                    <div>
                      <div style={{ color: '#B8B8B8', fontSize: '0.62rem', lineHeight: 1.2 }}>
                        Industry
                      </div>
                      <div
                        className="mt-1"
                        style={{ color: '#000000', fontSize: '0.68rem', lineHeight: 1.2 }}
                      >
                        {p.industry}
                      </div>
                    </div>

                    <div>
                      <div style={{ color: '#B8B8B8', fontSize: '0.62rem', lineHeight: 1.2 }}>
                        Published
                      </div>
                      <div
                        className="mt-1"
                        style={{ color: '#000000', fontSize: '0.68rem', lineHeight: 1.2 }}
                      >
                        {p.published}
                      </div>
                    </div>

                    <div className="flex flex-col" style={{ alignItems: 'flex-end' }}>
                      <div
                        style={{
                          color: '#B8B8B8',
                          fontSize: '0.62rem',
                          lineHeight: 1.2,
                          textAlign: 'right',
                        }}
                      >
                        Deliverables
                      </div>
                      <div className="mt-1" style={{ textAlign: 'right' }}>
                        {p.deliverables.map((d) => (
                          <span
                            key={d}
                            className="block"
                            style={{ color: '#000000', fontSize: '0.68rem', lineHeight: 1.25 }}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* VIEW PROJECT слева внизу */}
                  <div className="mt-5">
                    {p.liveUrl ? (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 hover:underline"
                        style={{ color: '#000000', fontSize: '0.66rem', letterSpacing: '0.01em' }}
                      >
                        VIEW PROJECT
                      </a>
                    ) : (
                      <span style={{ color: '#B8B8B8', fontSize: '0.66rem' }}>
                        DEMO ON REQUEST
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }} />
      </div>
    </section>
  )
}
