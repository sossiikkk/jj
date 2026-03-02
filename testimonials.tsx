import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Олександр К.",
    role: "Квартирний переїзд",
    text: "Переїжджали з 3-кімнатної квартири. Хлопці приїхали вчасно, все акуратно запакували та перенесли. Жодної подряпини на меблях. Рекомендую!",
    rating: 5,
  },
  {
    name: "Марина Д.",
    role: "Офісний переїзд",
    text: "Переїзд офісу на 20 робочих місць пройшов за один день. Все було організовано чітко, працювали дуже швидко. Вже другий раз замовляємо у цієї команди.",
    rating: 5,
  },
  {
    name: "Андрій П.",
    role: "Навантаження фури",
    text: "Потрібно було розвантажити фуру з будівельними матеріалами. 4 вантажники впоралися за 2 години. Ціна адекватна, хлопці працьовиті.",
    rating: 5,
  },
  {
    name: "Тетяна В.",
    role: "Переїзд з піаніно",
    text: "Боялася за своє піаніно, але хлопці спустили з 5-го поверху без ліфта дуже акуратно. Професіонали своєї справи, дякую!",
    rating: 5,
  },
  {
    name: "Ігор С.",
    role: "Квартирний переїзд",
    text: "Замовляв переїзд для батьків. Все пройшло ідеально — мама задоволена, а це головний показник якості. Приємні хлопці, все пояснюють.",
    rating: 4,
  },
  {
    name: "Наталія Р.",
    role: "Перенесення меблів",
    text: "Замовляла підйом дивана та шафи на 9-й поверх. Ліфт був малий, тому несли сходами. Все зробили акуратно та швидко. Дякую!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Відгуки
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-[family-name:var(--font-heading)] lg:text-4xl text-balance">
            Що кажуть наші клієнти
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
            Найкраща реклама — це рекомендації задоволених клієнтів.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-6"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className={`h-4 w-4 ${
                      starIdx < testimonial.rating
                        ? "fill-accent text-accent"
                        : "text-border"
                    }`}
                  />
                ))}
              </div>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {`"${testimonial.text}"`}
              </p>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
