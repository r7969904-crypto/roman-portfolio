const contacts = [
  {
    label: 'TELEGRAM',
    value: '@username',
    // TODO: real telegram
    href: '#',
  },
  {
    label: 'E-MAIL',
    value: 'mail@example.com',
    // TODO: real email
    href: '#',
  },
  {
    label: 'ТЕЛЕФОН',
    value: '+7 900 000-00-00',
    // TODO: real phone
    href: '#',
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-linear-to-br from-[#FF6B00] via-[#D63A00] to-[#7A1C00] text-black"
    >
      <div className="container flex min-h-[70vh] flex-col justify-between py-24 md:py-32">
        <div>
          <div className="flex items-center justify-between">
            <p className="num-label text-black/60">КОНТАКТ</p>
            <p className="num-label text-black/60">(06)</p>
          </div>

          <div className="mt-10 w-full overflow-hidden md:mt-14">
            <h2 className="display -mx-[0.05em]">НАПИШИТЕ</h2>
          </div>

          <p
            className="accent-serif mt-8 max-w-[46ch] text-black"
            style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)' }}
          >
            «Расскажите задачу — отвечу в течение часа в рабочее время.»
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="grid grid-cols-1 gap-px lg:grid-cols-3">
            {contacts.map((item) => (
              <div key={item.label} className="border-t border-black/25 py-6">
                <p className="num-label text-black/60">{item.label}</p>
                <a
                  href={item.href}
                  className="h3 mt-2 block text-black transition-opacity hover:opacity-70"
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10">
            {/* TODO: real link */}
            <a
              href="#"
              className="small inline-flex items-center rounded-full bg-black px-6 py-3 uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{ color: '#ffffff' }}
            >
              Написать в Telegram
            </a>
          </div>

          <p className="small mt-10 text-black/60">
            ИП Бронских Р.А. · ИНН 744800143232 · Челябинск
          </p>
        </div>
      </div>
    </section>
  )
}
