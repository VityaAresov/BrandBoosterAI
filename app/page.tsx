"use client";

import { useMemo, useState } from "react";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Section } from "./components/Section";
import { Accordion } from "./components/Accordion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface TrendItem {
  title: string;
  hook: string;
  format: string;
  difficulty: string;
}

const trendFeed: TrendItem[] = [
  {
    title: "AI POV challenge",
    hook: "Сравниваем ожидание vs реальность",
    format: "Reels, 20–25 сек",
    difficulty: "Просто"
  },
  {
    title: "Скрытый герой",
    hook: "Покажи продукт только в финале",
    format: "TikTok, 15 сек",
    difficulty: "Средне"
  },
  {
    title: "Дуэт с экспертом",
    hook: "Разбираем миф за 30 секунд",
    format: "Shorts, 30 сек",
    difficulty: "Просто"
  }
];

const faqs = [
  {
    question: "Это точно работает?",
    answer:
      "Результат зависит от регулярности и качества съёмки. Мы даём проверенные референсы и цепкие ходы, а ты снимаешь и постишь по расписанию."
  },
  {
    question: "Мне нужно уметь монтировать?",
    answer:
      "Достаточно базового монтажа. Мы даём понятные шаблоны и структуру ролика — можно собирать в CapCut или встроенном редакторе Reels."
  },
  {
    question: "Подходит для любой ниши?",
    answer: "Да, AI адаптирует подборку под выбранную нишу и формат контента."
  },
  {
    question: "Сколько времени в день нужно?",
    answer:
      "20–40 минут на выбор идеи и сценария, чуть больше на съёмку. Рекомендуем батчить — снять несколько роликов за один подход."
  },
  {
    question: "Это “серые” методы или накрутка?",
    answer: "Никаких ботов и накруток. Только исследование трендов, сильные референсы и креативные подсказки."
  },
  {
    question: "Можно отменить подписку?",
    answer: "Да, можно отменить в любой момент. Доступ сохранится до конца оплаченного периода."
  },
  {
    question: "Почему места ограничены?",
    answer: "Так мы сохраняем качество поддержки, онбординг и не перегружаем WhatsApp."
  },
  {
    question: "Как быстро я увижу результат?",
    answer: "Обычно 2–4 недели при регулярных публикациях. У кого-то быстрее, у кого-то дольше — важна дисциплина."
  }
];

export default function Page() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [niche, setNiche] = useState("");
  const [consent, setConsent] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const whatsappLink = useMemo(() => {
    const message = `Привет! Хочу доступ к BrandBooster AI. Имя: ${name || "не указано"}. Ниша: ${niche || "не выбрана"}.`;
    return `https://wa.me/10000000000?text=${encodeURIComponent(message)}`;
  }, [name, niche]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!phone.trim()) {
      setError("Укажи номер WhatsApp в международном формате.");
      return;
    }

    if (!consent) {
      setError("Нужно согласие на обработку данных.");
      return;
    }

    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, niche })
      });
      setSuccessMessage("Спасибо! Ссылка на WhatsApp готова — нажми, чтобы написать нам.");
    } catch (err) {
      console.error(err);
      setError("Что-то пошло не так. Попробуй ещё раз.");
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-white to-[#eaf3e1]" aria-hidden />

      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-semibold">
            <span className="text-lg">BrandBooster AI</span>
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold uppercase text-dark">AI</span>
          </div>
          <nav className="hidden items-center gap-5 text-sm font-medium sm:flex">
            {[
              { label: "Как это работает", href: "#how" },
              { label: "Примеры роста", href: "#growth" },
              { label: "Кейсы", href: "#cases" },
              { label: "Подписка", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
              { label: "Заявка", href: "#lead" }
            ].map((item) => (
              <a
                key={item.href}
                className="transition hover:text-dark/60"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button href="#lead" className="hidden sm:inline-flex">
            Получить буст
          </Button>
        </div>
      </header>

      <Section className="section-bg pb-10 pt-12 sm:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 sm:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-dark/70 shadow-soft">
              <Sparkles className="h-4 w-4 text-accent" /> BrandBooster AI — всё гениальное просто.
            </p>
            <div className="space-y-4">
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Хочешь буст в соцсетях?
              </h1>
              <p className="max-w-2xl text-lg text-black/70">
                Наш AI выбирает лучшие тренды и референсы вирусных видео, которые ты с лёгкостью сможешь повторить.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {["Ежедневные идеи + референсы", "Под твою нишу и стиль", "Экономит часы на поиске трендов"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-semibold text-dark">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button href="#pricing">Оформить подписку</Button>
              <Button href="#growth" variant="secondary">
                Посмотреть примеры
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-10 -top-10 h-24 w-24 rounded-full bg-accent/30 blur-3xl" aria-hidden />
            <div className="gradient-border">
              <Card className="hero-grid relative overflow-hidden rounded-2xl border-0 bg-white/80 p-6 shadow-soft">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.08em] text-dark/60">AI Trend Feed</p>
                    <p className="text-xl font-bold">Сегодняшние референсы</p>
                  </div>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold">Обновляется ежедневно</span>
                </div>
                <div className="space-y-3">
                  {trendFeed.map((trend, index) => (
                    <Card key={trend.title} className="blur-card border-black/10 bg-white/70 p-4 transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg">
                      <div className="flex items-center justify-between text-xs text-dark/60">
                        <span>#{index + 1}</span>
                        <span>{trend.difficulty}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-semibold">{trend.title}</h3>
                      <p className="text-sm text-black/70">{trend.hook}</p>
                      <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-dark/5 px-3 py-1 text-xs font-medium text-dark">
                        {trend.format}
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      <Section id="growth">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Наглядные примеры роста</h2>
          <p className="text-black/70">Результаты при регулярном повторении вирусных форматов.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {[{ before: "205 подписчиков", after: "360 000" }, { before: "409 просмотров", after: "7 000 000" }].map(
            (item, idx) => (
              <Card
                key={idx}
                className="group relative overflow-hidden border-black/5 bg-white/90 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-white opacity-0 transition group-hover:opacity-100" />
                <div className="space-y-4">
                  <div className="h-40 rounded-xl bg-gradient-to-br from-dark/80 via-dark to-black/80 opacity-90" />
                  <p className="text-sm text-black/70">Пример результата при регулярном повторении вирусных форматов</p>
                  <div className="flex items-center gap-3 text-3xl font-black sm:text-4xl">
                    <span>{item.before}</span>
                    <ArrowRight className="h-7 w-7 text-accent" />
                    <span className="text-accent">{item.after}</span>
                  </div>
                </div>
              </Card>
            )
          )}
        </div>
      </Section>

      <Section id="how" className="bg-white/80">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold sm:text-3xl">Как это работает</h2>
          <p className="text-black/70">Никакой магии — только правильные референсы и дисциплина.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Выбираешь нишу и формат",
              text: "Укажи, что снимаешь и где публикуешь. AI собирает релевантные паттерны."
            },
            {
              title: "Получаешь тренды и референсы",
              text: "Каждый день — свежие идеи, ходы, хук, структура и пример ролика."
            },
            {
              title: "Снимаешь по шаблону и растёшь",
              text: "Повторяешь формат под свой стиль и публикуешь. Мы подсказываем, как ускорить рост."
            }
          ].map((step, index) => (
            <Card
              key={step.title}
              className="flex flex-col gap-3 border-black/5 p-5 shadow-soft transition hover:-translate-y-1 hover:border-accent/70"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-sm font-bold text-dark">
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-black/70">{step.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="cases" className="bg-light">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold sm:text-3xl">Мы видеопродакшн из США</h2>
          <div className="space-y-1 text-black/70">
            <p>Мы создаём вирусный контент больше 10 лет и знаем толк в медиа.</p>
            <p>Более 1000 довольных клиентов говорят сами за себя.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { client: "BeautyLab", result: "+1.2M views", description: "Серия ревью с нативными офферами." },
            { client: "EduPro", result: "+35k followers", description: "Учебные мини-курсы в Reels." },
            { client: "FitCrew", result: "+780k views", description: "Вирусные челленджи и POV тренировки." },
            { client: "SaaSly", result: "+4.3x MRR", description: "Тизерные ролики с демо продукта." },
            { client: "Cafe Uno", result: "+120% foot traffic", description: "Трендовые скетчи с блюдами дня." },
            { client: "GameHub", result: "+2.1M views", description: "Реакции на новинки и микро-обзоры." }
          ].map((item) => (
            <Card key={item.client} className="border-black/5 p-5 shadow-soft">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-dark/60">
                <span>Клиент</span>
                <span className="rounded-full bg-accent/30 px-3 py-1 text-dark">{item.result}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold">{item.client}</h3>
              <p className="text-sm text-black/70">{item.description}</p>
            </Card>
          ))}
        </div>
        <div>
          <Button
            href="https://viksproduction.com"
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="inline-flex"
          >
            Сайт продакшна
          </Button>
        </div>
      </Section>

      <Section id="pricing" className="bg-white">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold sm:text-3xl">ContentBooster AI — месяц роста по цене обеда</h2>
          <div className="space-y-1 text-black/70">
            <p>
              Наш проект ContentBooster AI даёт возможность любому человеку растить свой блог целый месяц по цене обеда в
              фастфуде.
            </p>
            <p>Количество мест ограничено.</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-dark">
            Limited spots
          </span>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              name: "Базовый",
              price: "Ежемесячно",
              features: ["Подбор трендов по нише", "5 референсов в день", "Скрипты и хуки"],
              highlighted: false
            },
            {
              name: "Про",
              price: "Ежемесячно",
              features: ["Всё из Базового", "10 референсов в день", "Поддержка в WhatsApp"],
              highlighted: true
            },
            {
              name: "Команда",
              price: "Ежемесячно",
              features: ["Общий дашборд", "Роли для команды", "Онбординг и разборы"],
              highlighted: false
            }
          ].map((plan) => (
            <Card
              key={plan.name}
              className={`relative flex h-full flex-col gap-4 p-6 ${
                plan.highlighted ? "border-accent/70 shadow-xl" : "border-black/5"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute right-4 top-4 rounded-full bg-accent/80 px-3 py-1 text-[11px] font-semibold uppercase text-dark">
                  Топ выбор
                </span>
              )}
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-sm text-black/60">{plan.price}</p>
              </div>
              <ul className="flex flex-1 flex-col gap-2 text-sm text-black/70">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button href="#lead" variant={plan.highlighted ? "primary" : "secondary"}>
                Выбрать
              </Button>
            </Card>
          ))}
        </div>
        <p className="text-xs text-black/50">Цены и условия могут обновляться.</p>
      </Section>

      <Section id="faq" className="bg-light">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold sm:text-3xl">FAQ — частые вопросы</h2>
          <p className="text-black/70">Коротко и по делу.</p>
        </div>
        <Accordion items={faqs} />
      </Section>

      <Section id="lead" className="bg-white pb-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-dark">
              Оставь заявку — пришлём доступ в WhatsApp
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Мы ответим лично</h2>
            <p className="text-black/70">Заполни форму, и мы пришлём доступ в WhatsApp, поможем выбрать формат и стартовать быстрее.</p>
          </div>
          <Card className="border-black/5 p-6 shadow-soft">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <label className="text-sm font-semibold" htmlFor="name">
                  Имя (необязательно)
                </label>
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-accent/40 transition focus:ring"
                  placeholder="Алекс"
                  autoComplete="name"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold" htmlFor="phone">
                  Номер WhatsApp*
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-accent/40 transition focus:ring"
                  placeholder="+1 000 000 0000"
                  autoComplete="tel"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold" htmlFor="niche">
                  Ниша (необязательно)
                </label>
                <select
                  id="niche"
                  name="niche"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-accent/40 transition focus:ring"
                >
                  <option value="">Выбери нишу</option>
                  <option value="Бьюти">Бьюти</option>
                  <option value="Образование">Образование</option>
                  <option value="Фитнес">Фитнес</option>
                  <option value="IT/Стартап">IT / Стартап</option>
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Другая">Другая</option>
                </select>
              </div>
              <label className="flex items-start gap-3 text-sm text-black/80">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-black/20 text-accent focus:ring-accent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                />
                <span>Я согласен(а) на обработку данных и получение сообщений в WhatsApp.</span>
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
              {successMessage && (
                <Card className="border-accent/40 bg-accent/10 p-4 text-sm text-dark">
                  {successMessage}
                  <div className="mt-3">
                    <Button href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full">
                      Написать в WhatsApp
                    </Button>
                  </div>
                </Card>
              )}
              <Button type="submit" className="w-full">
                Отправить заявку
              </Button>
            </form>
          </Card>
        </div>
      </Section>
    </main>
  );
}
