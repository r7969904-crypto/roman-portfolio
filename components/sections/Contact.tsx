type ContactItem = {
  label: string
  value: string
  href: string
}

const contacts: ContactItem[] = [
  {
    label: 'TELEGRAM',
    value: '@RozarioAgro21',
    href: 'https://t.me/RozarioAgro21',
  },
  {
    label: 'E-MAIL',
    value: '1142195@mail.ru',
    href: 'mailto:1142195@mail.ru',
  },
  {
    label: 'ТЕЛЕФОН',
    value: '+7 919 114-21-95',
    href: 'tel:+79191142195',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative w-full overflow-hidden" style={{ background: '#0a0a0a' }}>
      <div
        className="relative w-full"
        style={{
          background:
            'radial-gradient(115% 130% at 22% 0%, #7A1100 0%, #B83000 16%, #FF6B00 42%, #FFA76B 66%, #D95A00 83%, #1a0a00 98%, #0a0a0a 100%)',
        }}
      >
      <div className="container flex min-h-[78vh] flex-col justify-between pt-6 pb-16 md:pt-8 md:pb-24">
        <div>
          <div className="flex items-center justify-between">
            <p className="num-label" style={{ color: 'rgba(255,255,255,0.7)' }}>КОНТАКТ</p>
            <p className="num-label" style={{ color: 'rgba(255,255,255,0.7)' }}>(06)</p>
          </div>

          <div className="mt-8 w-full overflow-hidden md:mt-10" style={{ marginInline: '-2vw' }}>
            <h2
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'center',
                fontSize: '25.5vw',
                lineHeight: 0.8,
                letterSpacing: '-0.055em',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                color: '#ffffff',
                margin: 0,
              }}
            >
              НАПИШИТЕ
            </h2>
          </div>

          <div className="flex items-center justify-between pt-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="num-label uppercase"
                style={{ color: 'rgba(255,255,255,0.9)' }}
              >
                LET&rsquo;S CHAT
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="grid grid-cols-1 gap-px lg:grid-cols-3">
            {contacts.map((item) => (
              <div key={item.label} className="py-6" style={{ borderTop: '1px solid rgba(255,255,255,0.22)' }}>
                <p className="num-label" style={{ color: 'rgba(255,255,255,0.55)' }}>{item.label}</p>
                <a
                  href={item.href}
                  className="h3 mt-2 block transition-opacity hover:opacity-70"
                  style={{ color: '#ffffff' }}
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center md:mt-16">
            <a
              href="https://t.me/RozarioAgro21"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center transition-transform hover:scale-[1.02]"
              style={{
                padding: 'clamp(18px,2vw,28px) clamp(36px,4.5vw,64px)',
                borderRadius: '999px',
                background: 'linear-gradient(180deg, #FFF6EC 0%, #FFDCBE 100%)',
                boxShadow:
                  'inset 0 0 0 1px rgba(255,255,255,0.6), 0 0 45px 8px rgba(255,140,60,0.45), 0 14px 50px rgba(0,0,0,0.35)',
                color: '#C73400',
                fontSize: 'clamp(1.25rem, 2.4vw, 2.1rem)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
              }}
            >
              Обсудить проект
            </a>
          </div>

          <p className="small mt-10" style={{ color: 'rgba(255,255,255,0.45)' }}>
            ИП Бронских Р.А. · ИНН 744800143232 · Челябинск
          </p>
        </div>
      </div>
      </div>
    </section>
  )
}
