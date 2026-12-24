import Rule from '@/components/ui/Rule'
import SectionHeading from '@/components/ui/SectionHeading'

type Project = {
  index: string
  category: string
  title: string
  stat: string
  detail: string
  domain: string
  url: string | null
}

const projects: Project[] = [
  {
    index: '01',
    category: 'Сайты · Next.js',
    title: 'Медиапортал о премиум-недвижимости',
    stat: '406 SEO-статей на автороте',
    detail:
      'WordPress + Yoast SEO, 8 рубрик под премиум-сегмент ЦАО. Контент-конвейер на n8n: сбор данных → AI-генерация → публикация по расписанию → автоперелинковка.',
    domain: 'moscowglade.ru',
    url: 'https://moscowglade.ru/',
  },
  {
    index: '02',
    category: 'Сайты · Next.js',
    title: 'Конвертер валют: 42 660 страниц',
    stat: 'Lighthouse 99 десктоп / 83 мобайл',
    detail:
      'Programmatic SEO: 42 660 канонических страниц из базы. 680 000+ алиасов через 308-редиректы на Redis. Sitemap вне билда, 6 шардов. Курсы ЦБ через n8n каждые 5–7 минут.',
    domain: 'rubyl.ru',
    url: 'https://rubyl.ru/',
  },
  {
    index: '03',
    category: 'Сайты · Сайт-каталог',
    title: 'PropTech-лендинг с живым демо',
    stat: '13 секций, карта на 65 000 объектов в iframe',
    detail:
      'Тарифы Старт 90 000 / Стандарт 130 000 / Мультифид 180 000 ₽. Блок «кому подходит / не подходит» фильтрует нецелевых до звонка. Гарантия 1 месяц прописана явно.',
    domain: 'demo',
    url: null,
  },
  {
    index: '04',
    category: 'Сайты · Next.js',
    title: 'Каталог недвижимости: парсинг фидов',
    stat: '65 000 объектов, синхронизация без человека',
    detail:
      'Парсер XML-фидов застройщиков с нормализацией полей. Интерактивная карта с кластеризацией, не виснет на мобильных. AI-генерация описаний из данных фида.',
    domain: 'moscowavenue.ru',
    url: 'https://moscowavenue.ru/',
  },
]

export default function Works() {
  return (
    <section id="works" className="bg-bg py-20 text-fg md:py-28">
      <div className="container">
        <Rule />
        <SectionHeading
          label="РАБОТЫ"
          title={<span className="num-label">(04)</span>}
          className="flex items-center justify-between py-4 md:py-5"
        />

        {projects.map((project) => {
          const title = (
            <>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener"
                  className="transition-colors group-hover:text-fg"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </>
          )

          return (
            <article key={project.index} className="group">
              <Rule />
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 py-8 md:grid-cols-2 md:py-10 lg:grid-cols-12">
                <div className="flex items-baseline gap-3 lg:col-span-3 lg:flex-col lg:items-start lg:gap-2">
                  <span className="accent-serif text-2xl leading-none text-muted-2 md:text-3xl">
                    ({project.index})
                  </span>
                  <span className="num-label">{project.category}</span>
                </div>

                <div className="md:col-span-1 lg:col-span-6">
                  <h3 className="h2 text-fg/80 transition-colors group-hover:text-fg">
                    {title}
                  </h3>
                  <p className="body mt-4 max-w-[60ch] text-muted">
                    {project.detail}
                  </p>
                </div>

                <div className="md:col-span-2 lg:col-span-3 lg:text-right">
                  <p className="small text-muted transition-colors group-hover:text-muted-2">
                    {project.stat}
                  </p>
                </div>
              </div>

              {/* TODO: replace with real screenshot */}
              <div className="project-media mb-8 md:mb-12">
                <div className="flex flex-col items-center gap-3 px-6 text-center">
                  <span className="accent-serif text-2xl leading-none md:text-4xl">
                    {project.domain}
                  </span>
                  <span className="small text-muted">
                    скриншот — заглушка
                  </span>
                </div>
              </div>
            </article>
          )
        })}

        <Rule />
      </div>
    </section>
  )
}
