import Rule from '@/components/ui/Rule'

type Service = {
  index: string
  title: string
  description: string
  tags: string[]
}

const services: Service[] = [
  {
    index: '(01)',
    title: 'Парсинг',
    description:
      'Собираю данные с сайтов, маркетплейсов и фидов. Нормализация полей, дедупликация, обновление по расписанию.',
    tags: ['Python', 'Playwright', 'XML-фиды', '2ГИС', 'Wildberries'],
  },
  {
    index: '(02)',
    title: 'Автоматизация',
    description:
      'Убираю ручную работу: контент-конвейеры, автопостинг, синхронизация каталогов, отчёты.',
    tags: ['n8n', 'Telegram', 'MAX', 'ВК', 'WordPress'],
  },
  {
    index: '(03)',
    title: 'Интеграции',
    description:
      'Связываю сервисы через API. Заявки, оплаты, курсы валют, CRM — без ручного переноса.',
    tags: ['REST', 'Webhooks', 'Яндекс.Карты', 'Supabase', 'Redis'],
  },
  {
    index: '(04)',
    title: 'Сайты на Next.js',
    description:
      'Лендинги, каталоги и programmatic-SEO. Микроразметка, скорость, обновление контента без разработчика.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'SEO'],
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-bg py-20 text-fg md:py-28">
      <div className="container">
        <Rule />
        <div className="flex items-center justify-between py-4 md:py-5">
          <p className="num-label">УСЛУГИ</p>
          <p className="num-label">(04)</p>
        </div>

        <div className="w-full overflow-hidden">
          <div className="display -mx-[0.05em]">УСЛУГИ</div>
        </div>

        <Rule />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.index}
              className="flex flex-col gap-5 border-t border-rule py-8 md:px-6 md:py-10"
            >
              <span className="accent-serif text-3xl leading-none text-muted md:text-4xl">
                {service.index}
              </span>

              <h3 className="h3 uppercase">{service.title}</h3>

              <p className="body max-w-[26ch] text-muted-2">
                {service.description}
              </p>

              <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2">
                {service.tags.map((tag) => (
                  <li key={tag} className="small text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <Rule />
      </div>
    </section>
  )
}
