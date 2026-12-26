import Rule from '@/components/ui/Rule'

const facts = [
  { label: 'ОПЫТ', value: '5 лет' },
  { label: 'СТАВКА', value: '2 000 ₽/час' },
  { label: 'НА FL.RU', value: 'рейтинг 86' },
]

export default function About() {
  return (
    <section id="about" className="bg-bg py-20 text-fg md:py-28">
      <div className="container">
        <Rule />
        <div className="flex items-center justify-between py-4 md:py-5">
          <p className="num-label">ОБО МНЕ</p>
          <p className="num-label">(05)</p>
        </div>
        <Rule />

        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:pt-14">
          <div>
            <h2 className="h2">Работаю официально и не пропадаю на середине</h2>

            <div className="mt-8 flex max-w-[58ch] flex-col gap-5">
              <p className="body text-muted-2">
                ИП Бронских Р.А., ИНН 744800143232. Договор, акты,
                закрывающие документы, оплата по безналу или на карте.
              </p>
              <p className="body text-muted-2">
                Оплата поэтапно: 50% предоплата, 50% по сдаче. На задачах до 5
                000 ₽ могу сделать без предоплаты и показать результат до
                оплаты.
              </p>
              <p className="body text-muted-2">
                Отвечаю в течение часа в рабочее время (МСК). Показываю
                промежуточный результат, чтобы вы видели прогресс.
              </p>
              <p className="body text-muted-2">
                Беру задачи, которые реально могу закрыть: парсинг,
                автоматизация, интеграции API, боты, каталоги на Next.js. Если
                задача не моя — скажу сразу и не буду тратить ваше время.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3">
              {facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={`border-t border-rule py-4 ${
                    index > 0
                      ? 'sm:border-l sm:pl-6'
                      : ''
                  }`}
                >
                  <p className="num-label">{fact.label}</p>
                  <p className="body mt-1 text-fg">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <figure className="relative overflow-hidden border border-rule">
              <picture>
                <source srcSet="/roman-photo.webp" type="image/webp" />
                <img
                  src="/roman-photo.jpg"
                  alt="Роман Бронских — разработчик: парсинг, автоматизация, сайты"
                  width={720}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  style={{ display: 'block', width: '100%', height: 'auto' }}
                />
              </picture>
            </figure>
            <figcaption className="num-label mt-3 flex items-center justify-between">
              <span>РОМАН БРОНСКИХ</span>
              <span>ЧЕЛЯБИНСК</span>
            </figcaption>
          </div>
        </div>
      </div>
    </section>
  )
}
