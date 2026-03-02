"use client"

import { useState } from "react"
import { Phone, MapPin, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: Info */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Контакти
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-[family-name:var(--font-heading)] lg:text-4xl text-balance">
              Зв&apos;яжіться з нами
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-muted-foreground">
              Залиште заявку або зателефонуйте — ми відповімо протягом 15 хвилин
              та надамо безкоштовну оцінку вартості.
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Телефон</p>
                  <a
                    href="tel:+380991234567"
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    +38 (099) 123-45-67
                  </a>
                  <br />
                  <a
                    href="tel:+380671234567"
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    +38 (067) 123-45-67
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Адреса</p>
                  <p className="text-sm text-muted-foreground">
                    м. Дніпро та Дніпропетровська область
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Графік роботи</p>
                  <p className="text-sm text-muted-foreground">
                    Щоденно, 24/7 без вихідних
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-2xl border border-border bg-card p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Send className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground font-[family-name:var(--font-heading)]">
                  Заявку відправлено!
                </h3>
                <p className="text-sm text-muted-foreground">
                  Ми зателефонуємо вам протягом 15 хвилин.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="mb-2 text-xl font-bold text-foreground font-[family-name:var(--font-heading)]">
                  Залишити заявку
                </h3>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    {"Ваше ім'я"}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Олександр"
                    className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    Номер телефону
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+38 (0__) ___-__-__"
                    className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-sm font-medium text-foreground">
                    Тип послуги
                  </label>
                  <select
                    id="service"
                    required
                    className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Оберіть послугу
                    </option>
                    <option value="apartment">Квартирний переїзд</option>
                    <option value="office">Офісний переїзд</option>
                    <option value="loading">Навантаження / розвантаження</option>
                    <option value="furniture">Перенесення меблів</option>
                    <option value="packing">Пакування речей</option>
                    <option value="other">Інше</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Опишіть завдання
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Наприклад: потрібен переїзд з 2-кімнатної квартири, 3-й поверх без ліфта..."
                    className="resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>

                <Button type="submit" size="lg" className="mt-2 gap-2">
                  <Send className="h-4 w-4" />
                  Відправити заявку
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
