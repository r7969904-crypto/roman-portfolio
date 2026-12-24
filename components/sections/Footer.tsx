const navItems = [
  { label: 'Работы', href: '#works' },
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Контакт', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="small">© 2026 Роман Бронских</p>
          <p className="small text-muted">
            Парсинг · Автоматизация · Сайты на Next.js
          </p>
        </div>

        <nav aria-label="Навигация в подвале">
          <ul className="flex flex-wrap gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="small uppercase tracking-wide text-muted-2 transition-colors hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
