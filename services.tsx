import Image from "next/image"
import { Home, Building2, Truck, Package, Sofa, Wrench } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Квартирний переїзд",
    description:
      "Повний цикл переїзду: пакування, винесення, транспортування та розміщення на новому місці.",
  },
  {
    icon: Building2,
    title: "Офісний переїзд",
    description:
      "Переїзд офісу будь-якого розміру з мінімальним простоєм для вашого бізнесу.",
  },
  {
    icon: Truck,
    title: "Навантаження / розвантаження",
    description:
      "Професійне навантаження та розвантаження вантажних автомобілів, фур та контейнерів.",
  },
  {
    icon: Package,
    title: "Пакування речей",
    description:
      "Акуратне пакування побутових речей, техніки та крихкого обладнання для безпечного транспортування.",
  },
  {
    icon: Sofa,
    title: "Перенесення меблів",
    description:
      "Підйом та спуск важких меблів, холодильників, піаніно та іншого обладнання.",
  },
  {
    icon: Wrench,
    title: "Збирання / розбирання",
    description:
      "Демонтаж та складання меблів перед переїздом та після доставки на нове місце.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Наші послуги
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-[family-name:var(--font-heading)] lg:text-4xl text-balance">
            Повний спектр послуг вантажників
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Від простого перенесення речей до складних комерційних переїздів — ми
            вирішимо будь-яке завдання.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-foreground font-[family-name:var(--font-heading)]">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Image Row */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-2xl md:h-80">
            <Image
              src="/images/apartment-moving.jpg"
              alt="Квартирний переїзд"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-64 overflow-hidden rounded-2xl md:h-80">
            <Image
              src="/images/office-moving.jpg"
              alt="Офісний переїзд"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
