import Rule from '@/components/ui/Rule'

const navItems = [
  { label: 'Работы', href: '#works' },
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Контакт', href: '#contact' },
]

const infoItems = [
  { label: 'ОПЫТ', value: '5 лет' },
  { label: 'СТАВКА', value: '2 000 ₽/час' },
  { label: 'ИП БРОНСКИХ Р.А.', value: 'ИНН 744800143232' },
]

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col bg-bg text-fg">
      <div className="container pt-5 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="small uppercase tracking-[0.12em]">РОМАН БРОНСКИХ</p>
          <nav aria-label="Основная навигация">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-x-7">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="small uppercase tracking-[0.08em] text-muted-2 transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Rule className="mt-4" />
      </div>

      <div className="flex flex-1 flex-col justify-center py-10 md:py-16">
        <p className="num-label container mb-4 md:mb-6">01 — INTRODUCTION</p>

        {/* титул: гигант, выходит за оба края */}
        <div className="w-full" style={{ overflow: 'hidden' }}>
          <h1
            className="display"
            style={{
              fontSize: 'clamp(3rem, 14.5vw, 17rem)',
              lineHeight: 0.64,
              letterSpacing: '-0.045em',
              textAlign: 'center',
              marginInline: '-0.04em',
              transform: 'scaleY(1.5)',
              transformOrigin: 'bottom',
            }}
          >
            РОМАН БРОНСКИХ
          </h1>
        </div>

        <div className="container mt-8 md:mt-12">
          <p className="body max-w-[46ch] text-muted-2">
            Парсинг, автоматизация и сайты, которые держат нагрузку. 5 лет
            коммерческой разработки.
          </p>
        </div>
      </div>

      <div className="container">
        <Rule />
        <div className="grid grid-cols-1 md:grid-cols-3">
          {infoItems.map((item, index) => (
            <div
              key={item.label}
              className={`py-4 md:py-5 ${
                index > 0
                  ? 'border-t border-rule md:border-t-0 md:border-l md:pl-6'
                  : ''
              }`}
            >
              <p className="num-label">{item.label}</p>
              <p className="body mt-1 text-fg">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="py-5 md:py-6">
          <a
            href="#works"
            className="small inline-flex items-center uppercase tracking-[0.12em] text-muted transition-colors hover:text-fg"
          >
            ↓ Работы
          </a>
        </div>
      </div>
    </section>
  )
}
