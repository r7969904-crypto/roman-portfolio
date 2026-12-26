const navItems = [
  { label: 'Работы', href: '#works' },
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Контакт', href: '#contact' },
]

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen flex-col bg-[#050505] text-white"
      style={{ overflow: 'hidden' }}
    >
      {/* ── Градиент-волна ──────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(92% 58% at 66% 96%, #FF6A00 0%, #E23C00 26%, #B01D00 48%, #6B0D00 68%, rgba(20,3,0,0.45) 84%, rgba(5,5,5,0) 100%)',
          filter: 'blur(38px) saturate(1.15)',
          transform: 'translateY(-4%)',
        }}
      />
      {/* верхняя маска, чтобы волна не залезала на заголовок */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0"
        aria-hidden="true"
        style={{
          height: '42%',
          background: 'linear-gradient(180deg, #050505 0%, #050505 55%, rgba(5,5,5,0) 100%)',
        }}
      />

      {/* ── Вертикальные направляющие ───────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1425px] sm:block"
        aria-hidden="true"
      >
        <div className="grid h-full grid-cols-6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }} />
          ))}
        </div>
      </div>

      {/* ── Навбар ──────────────────────────────────────────────── */}
      <header className="relative z-10">
        <div className="mx-auto w-full max-w-[1425px] px-4 pt-5 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="small uppercase tracking-[0.12em] text-white/90">РОМАН БРОНСКИХ</p>
            <nav aria-label="Основная навигация">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-x-7">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="small uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* ── Гигантский заголовок ────────────────────────────────── */}
      <div className="relative z-10 w-full" style={{ width: '100%', overflow: 'hidden' }}>
        <h1
          className="display"
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'center',
            fontSize: '11.55vw',
            lineHeight: 0.8,
            letterSpacing: '-0.05em',
            fontWeight: 700,
            margin: 0,
            color: '#ffffff',
          }}
        >
          РОМАН БРОНСКИХ
        </h1>
      </div>

      {/* ── Низ: подпись поверх градиента ───────────────────────── */}
      <div className="relative z-10 mt-auto">
        <div className="mx-auto w-full max-w-[1425px] px-4 pb-10">
          <p
            className="max-w-[30ch] text-[clamp(1rem,1.55vw,1.7rem)] leading-[1.15] tracking-[-0.02em]"
            style={{ color: '#ffffff' }}
          >
            Парсинг, автоматизация и сайты,
            <br />
            которые держат нагрузку
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-1">
            <span className="num-label" style={{ color: 'rgba(255,255,255,0.75)' }}>
              © 2026
            </span>
            <span className="num-label" style={{ color: 'rgba(255,255,255,0.75)' }}>
              ЧЕЛЯБИНСК
            </span>
            <span className="num-label" style={{ color: 'rgba(255,255,255,0.75)' }}>
              РАЗРАБОТЧИК
            </span>
          </div>

          <div className="mt-8">
            <a
              href="#works"
              className="small inline-flex items-center uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              ↓ Работы
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
