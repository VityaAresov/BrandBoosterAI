import { Accordion } from "./components/Accordion";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Section } from "./components/Section";

const faqItems = [
  {
    id: "works",
    question: "Это точно работает?",
    answer:
      "Результат зависит от регулярности, ниши и исполнения. Мы даём проверенные референсы и крючки, а съёмка и публикация за тобой.",
  },
  {
    id: "editing",
    question: "Мне нужно уметь монтировать?",
    answer:
      "Достаточно базовых навыков. Мы даём простые шаблоны и структуру, можно собрать ролик в CapCut или редакторе Reels.",
  },
  {
    id: "niche",
    question: "Подходит для любой ниши?",
    answer: "Да. AI адаптирует подборку под выбранную нишу и формат контента.",
  },
  {
    id: "time",
    question: "Сколько времени в день нужно?",
    answer: "На выбор идеи и сценария уходит 20–40 минут. Съёмка может занять больше, рекомендуем снимать партиями.",
  },
  {
    id: "grey",
    question: "Это серые методы или накрутка?",
    answer: "Нет. Никаких ботов и накруток — только исследование трендов и креативные подсказки.",
  },
  {
    id: "cancel",
    question: "Можно отменить подписку?",
    answer: "Да, в любой момент. Доступ сохраняется до конца оплаченного периода.",
  },
  {
    id: "limited",
    question: "Почему места ограничены?",
    answer: "Чтобы поддерживать качество сопровождения и онбординга, а также не перегружать WhatsApp-поддержку.",
  },
  {
    id: "speed",
    question: "Как быстро я увижу результат?",
    answer: "Обычно в течение 2–4 недель при регулярном постинге. У кого-то быстрее, у кого-то дольше — зависит от дисциплины.",
  },
];

const trendItems = [
  {
    title: "AI Storytime",
    hook: "«Что будет, если…» с неожиданной развязкой",
    format: "Reels 30-45s",
    level: "Легко",
  },
  {
    title: "Дуэт с трендом",
    hook: "Реакция + свой инсайт за 8 секунд",
    format: "TikTok 15s",
    level: "Средне",
  },
  {
    title: "Миф/Факт",
    hook: "Разбиваем миф по цифрам",
    format: "Shorts 20s",
    level: "Легко",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Growth />
      <HowItWorks />
      <Credibility />
      <Pricing />
      <FAQ />
      <LeadForm />
      <Footer />
    </main>
  );
}

function Header() {
  const nav = [
    { href: "#how", label: "Как это работает" },
    { href: "#growth", label: "Примеры роста" },
    { href: "#cases", label: "Кейсы" },
    { href: "#pricing", label: "Подписка" },
    { href: "#faq", label: "FAQ" },
    { href: "#lead", label: "Заявка" },
  ];

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 md:py-4">
        <div className="flex items-center gap-3 font-semibold text-lg">
          <span className="rounded-full bg-slate-900 px-3 py-1 text-white shadow-soft">BrandBooster</span>
          <span className="rounded-full border border-accent/40 bg-accent/20 px-2 text-xs font-bold text-slate-900">AI</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-slate-900">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button href="#lead" variant="primary" size="md">
            Получить буст
          </Button>
        </div>
        <div className="md:hidden">
          <Button href="#lead" variant="primary" size="md">
            Буст
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">BrandBooster AI</p>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">Хочешь буст в соцсетях?</h1>
          <p className="text-lg leading-relaxed text-slate-700">
            Наш AI выбирает лучшие тренды и референсы вирусных видео, которые ты с лёгкостью сможешь повторить.
          </p>
          <ul className="grid gap-3 text-slate-700 md:grid-cols-2">
            {[
              "Ежедневные идеи + референсы",
              "Под твою нишу и стиль",
              "Экономит часы на поиске трендов",
            ].map((text) => (
              <li key={text} className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 shadow-soft">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/30 text-xs font-bold text-slate-900">
                  ✓
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button href="#pricing" size="lg">
              Оформить подписку
            </Button>
            <Button href="#growth" variant="secondary" size="lg">
              Посмотреть примеры
            </Button>
          </div>
        </div>
        <TrendFeed />
      </div>
    </section>
  );
}

function TrendFeed() {
  return (
    <div className="card-surface fade-in relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-white to-transparent" aria-hidden />
      <div className="relative space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent">AI Flow</p>
            <h3 className="text-2xl font-semibold">Trend Feed</h3>
            <p className="text-sm text-slate-600">Ежедневные подсказки под твою нишу</p>
          </div>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white shadow-soft">Live</span>
        </div>
        <div className="space-y-3">
          {trendItems.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">{item.title}</h4>
                <span className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold text-slate-900">{item.level}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{item.hook}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-1">{item.format}</span>
                <span className="rounded-full bg-slate-100 px-2 py-1">Референсы в 1 клик</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Growth() {
  const items = [
    { before: "205 подписчиков", after: "360 000", caption: "Пример результата при регулярном повторении вирусных форматов" },
    { before: "409 просмотров", after: "7 000 000", caption: "Пример результата при регулярном повторении вирусных форматов" },
  ];

  return (
    <Section id="growth" title="Наглядные примеры роста" subtitle="Growth">
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.after}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-white to-accent/20 p-6 shadow-soft ring-1 ring-slate-100 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-700">До</p>
              <p className="text-2xl font-bold text-slate-900">{item.before}</p>
            </div>
            <div className="my-4 flex items-center gap-3 text-accent">
              <span className="h-0.5 flex-1 rounded-full bg-accent" />
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-slate-900 shadow-soft">→</span>
              <span className="h-0.5 flex-1 rounded-full bg-accent" />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-700">После</p>
              <p className="text-3xl font-bold text-slate-900">{item.after}</p>
            </div>
            <div className="mt-6 h-28 rounded-xl bg-gradient-to-r from-slate-100 via-white to-accent/20" />
            <p className="mt-4 text-sm text-slate-600">{item.caption}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Выбираешь нишу и формат",
      text: "Укажи тематику и формат: Reels, Shorts или TikTok",
    },
    {
      title: "Получаешь тренды и референсы",
      text: "Ежедневная выдача свежих идей, скриптов и примеров",
    },
    {
      title: "Снимаешь по шаблону и растёшь",
      text: "Повторяй структуру, добавляя свой стиль, и ускоряй рост",
    },
  ];

  return (
    <Section id="how" title="Как это работает" subtitle="Process">
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, idx) => (
          <Card key={step.title} className="relative overflow-hidden">
            <span className="absolute right-4 top-4 rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold text-slate-900">
              {idx + 1}
            </span>
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-slate-600">{step.text}</p>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-600">Никакой магии — только правильные референсы и дисциплина.</p>
    </Section>
  );
}

function Credibility() {
  const cases = [
    { client: "Fashion Studio", result: "+1.2M views", desc: "Ролики по трендам с подбором референсов" },
    { client: "Crypto Blogger", result: "+35k followers", desc: "Форматы Q&A и реакций под нишу" },
    { client: "Fitness Coach", result: "+620k views", desc: "Серии челленджей и прогресс-видео" },
    { client: "Food Startup", result: "+410k views", desc: "Рецепты по трендовым аудио" },
  ];

  return (
    <Section id="cases" title="Мы видеопродакшн из США" subtitle="Cases">
      <div className="max-w-3xl space-y-3 text-lg text-slate-700">
        <p>Мы создаём вирусный контент больше 10 лет и знаем толк в медиа.</p>
        <p>Более 1000 довольных клиентов говорят сами за себя.</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {cases.map((item) => (
          <Card key={item.client} className="hover:-translate-y-1 transition duration-200">
            <p className="text-sm uppercase tracking-[0.15em] text-accent">{item.client}</p>
            <h4 className="mt-2 text-xl font-semibold text-slate-900">{item.result}</h4>
            <p className="mt-2 text-slate-600">{item.desc}</p>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <Button href="https://viksproduction.com" variant="secondary" target="_blank" rel="noreferrer">
          Сайт продакшна
        </Button>
      </div>
    </Section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Базовый",
      price: "$39 / месяц",
      perks: ["5 идей в день", "Референсы под нишу", "Шаблоны сценариев"],
    },
    {
      name: "Про",
      price: "$79 / месяц",
      perks: ["Все из Базового", "Готовые хук-листы", "Персональный трекер публикаций"],
    },
    {
      name: "Команда",
      price: "$129 / месяц",
      perks: ["Все из Про", "Доступ для 3 участников", "Поддержка запуска рубрик"],
    },
  ];

  return (
    <Section id="pricing" title="ContentBooster AI — месяц роста по цене обеда" subtitle="Подписка">
      <div className="max-w-3xl space-y-3 text-lg text-slate-700">
        <p>
          Наш проект ContentBooster AI даёт возможность любому человеку растить свой блог целый месяц по цене обеда в фастфуде.
        </p>
        <p>Количество мест ограничено.</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className="flex h-full flex-col gap-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{plan.name}</p>
                <h3 className="text-2xl font-semibold text-slate-900">{plan.price}</h3>
              </div>
              <span className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold text-slate-900">Limited spots</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <Button href="#lead" className="mt-auto" variant="primary">
              Получить доступ
            </Button>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-600">Цены и условия могут обновляться.</p>
    </Section>
  );
}

function FAQ() {
  return (
    <Section id="faq" title="FAQ — частые вопросы" subtitle="FAQ">
      <Accordion items={faqItems} />
    </Section>
  );
}

function LeadForm() {
  return (
    <Section id="lead" title="Оставь заявку — пришлём доступ в WhatsApp" subtitle="Заявка">
      <LeadFormCard />
    </Section>
  );
}

function LeadFormCard() {
  return (
    <Card className="max-w-3xl">
      <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const formData = new FormData(form);
          const name = String(formData.get("name") || "");
          const phone = String(formData.get("phone") || "").trim();
          const niche = String(formData.get("niche") || "");
          const consent = formData.get("consent") === "on";

          if (!phone) {
            alert("Пожалуйста, укажите номер WhatsApp.");
            return;
          }
          if (!consent) {
            alert("Необходимо согласие на обработку данных.");
            return;
          }

          const text = encodeURIComponent(
            `Привет! Хочу доступ к BrandBooster AI. Имя: ${name || "—"}. Ниша: ${niche || "—"}.`
          );
          const link = `https://wa.me/10000000000?text=${text}`;
          alert("Заявка отправлена! Открываем WhatsApp...");
          window.open(link, "_blank");

          fetch("/api/lead", {
            method: "POST",
            body: JSON.stringify({ name, phone, niche, consent }),
          }).catch(() => {});
        }}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold" htmlFor="name">
              Имя (необязательно)
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Алекс"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold" htmlFor="phone">
              WhatsApp номер *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="+1 000 000 0000"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold" htmlFor="niche">
            Ниша (необязательно)
          </label>
          <select
            id="niche"
            name="niche"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            defaultValue=""
          >
            <option value="" disabled>
              Выбери нишу
            </option>
            <option value="Личный бренд">Личный бренд</option>
            <option value="Образование">Образование</option>
            <option value="Бьюти">Бьюти</option>
            <option value="Фитнес">Фитнес</option>
            <option value="Крипто/финансы">Крипто / финансы</option>
            <option value="Другое">Другое</option>
          </select>
        </div>
        <label className="flex items-start gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-5 w-5 rounded border-slate-300 text-accent focus:ring-accent"
            required
          />
          <span>Я согласен(а) на обработку данных и получение сообщений в WhatsApp.</span>
        </label>
        <Button type="submit" className="w-full justify-center" size="lg">
          Отправить заявку
        </Button>
        <p className="text-xs text-slate-500">* Поля с обязательной отметкой должны быть заполнены.</p>
      </form>
    </Card>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <p className="text-sm text-slate-600">© {new Date().getFullYear()} BrandBooster AI</p>
        <div className="flex gap-4 text-sm text-slate-600">
          <a href="#faq">FAQ</a>
          <a href="#lead">Заявка</a>
        </div>
      </div>
    </footer>
  );
}
