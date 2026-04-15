import { motion } from 'framer-motion';

export default function TelegramLaunchPresentationSite() {
  const whatsappLink = 'https://wa.me/996555177130';

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7 },
  };

  const steps = [
    {
      title: 'Упаковка эксперта',
      text: 'Помогаем эксперту превратить знания в продаваемый продукт: закрытый канал, курс, консультации, подписка или клуб.',
    },
    {
      title: 'Монетизация Telegram',
      text: 'Подключаем удобную оплату для Кыргызстана, Казахстана и Узбекистана, включая местные карты и MBank.',
    },
    {
      title: 'Запуск трафика',
      text: 'Создаем воронку: Instagram + Telegram + реклама, чтобы эксперт получал стабильные заявки и продажи.',
    },
  ];

  const stats = [
    { value: '$2K / мес', label: 'при базе всего 700 подписчиков' },
    { value: '10 дней', label: 'до первого платного канала' },
    { value: '85%', label: 'автоматизации процессов' },
  ];

  const products = [
    'Закрытый VIP Telegram-канал',
    'Ежемесячная подписка',
    'Программы тренировок / питания',
    'Консультации и созвоны',
    'Мини-курсы и интенсивы',
    'Закрытый клуб по интересам',
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/10 blur-3xl rounded-full pointer-events-none" />

      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-16 lg:px-24 py-4 flex items-center justify-between">
          <div className="text-sm uppercase tracking-[0.3em] text-white/70">
            Telegram Launch Studio
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-2xl border border-white/20 text-sm hover:bg-white hover:text-black transition-all duration-300"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <motion.section {...fadeInUp} className="px-6 pt-32 pb-20 md:px-16 lg:px-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Запускаем <span className="text-white/70">экспертов и блогеров</span> в Telegram под ключ
            </h1>
            <p className="text-lg text-white/70 mt-6 leading-8 max-w-xl">
              Упаковываем продукт, создаем платный Telegram-канал, подключаем удобную оплату и строим систему продаж через Instagram и рекламу.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold inline-block"
              >
                Получить консультацию
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-2xl border border-white/20 inline-block"
              >
                Узнать подробнее
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur">
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5">✔ Прием оплат с местных карт и MBank</div>
              <div className="p-4 rounded-2xl bg-white/5">✔ Автодоступ в закрытый канал</div>
              <div className="p-4 rounded-2xl bg-white/5">✔ Ежемесячные подписки</div>
              <div className="p-4 rounded-2xl bg-white/5">✔ Полная упаковка продукта</div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...fadeInUp} className="px-6 py-16 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8 text-center hover:bg-white/10 transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
              <div className="text-white/60 mt-3">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeInUp} className="px-6 py-20 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-12">Что мы делаем</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="text-sm text-white/50 mb-4">0{i + 1}</div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-white/70 leading-7">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section {...fadeInUp} className="px-6 py-20 md:px-16 lg:px-24 border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-10">Какие продукты можно запускать</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {products.map((item, i) => (
              <div key={i} className="rounded-2xl border border-white/10 p-5 text-lg text-white/80">
                {item}
              </div>
            ))}
          </div>
        </div>
      </motion.section>
      <motion.section {...fadeInUp} className="px-6 py-24 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Monetization System</p>
            <h2 className="text-3xl md:text-5xl font-bold">Как растет доход внутри вашей Telegram-экосистемы</h2>
          </div>

          <div className="relative">
            <div className="absolute left-2 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent opacity-60" />

            <div className="space-y-8">
              <div className="ml-4 md:ml-16 rounded-[2rem] border border-white/10 bg-gradient-to-r from-white/10 to-white/[0.03] p-8 backdrop-blur">
                <div className="text-sm text-white/50 uppercase tracking-[0.25em] mb-3">01 • Recurring Revenue</div>
                <h3 className="text-2xl md:text-4xl font-bold mb-4">Ежемесячная подписка</h3>
                <p className="text-white/70 text-lg leading-8">Автоматические списания формируют стабильный MRR, который растет вместе с вашей аудиторией.</p>
              </div>

              <div className="mr-4 md:mr-16 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
                <div className="text-sm text-white/50 uppercase tracking-[0.25em] mb-3">02 • Upsells</div>
                <h3 className="text-2xl md:text-4xl font-bold mb-4">Разовые эксклюзивные продажи</h3>
                <p className="text-white/70 text-lg leading-8">Продавайте VIP-посты, premium-материалы, разборы, доступы и собирайте донаты от лояльной аудитории.</p>
              </div>

              <div className="ml-4 md:ml-16 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
                <div className="text-sm text-white/50 uppercase tracking-[0.25em] mb-3">03 • Managed Service</div>
                <h3 className="text-2xl md:text-4xl font-bold mb-4">Мы ведем канал за вас</h3>
                <p className="text-white/70 text-lg leading-8">От вас только контент. Публикация, доступы, платежи и техническая часть полностью на нашей стороне.</p>
              </div>

              <div className="mr-4 md:mr-16 rounded-[2rem] border border-white/10 bg-gradient-to-r from-white/[0.06] to-white/[0.03] p-8 backdrop-blur">
                <div className="text-sm text-white/50 uppercase tracking-[0.25em] mb-3">04 • Cash Out</div>
                <h3 className="text-2xl md:text-4xl font-bold mb-4">Вывод прибыли на карту</h3>
                <p className="text-white/70 text-lg leading-8">Помогаем безопасно и удобно выводить доход с подписок, донатов и разовых продаж.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...fadeInUp} className="px-6 py-20 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center rounded-[2rem] border border-white/10 bg-white/5 p-10">
          <h2 className="text-3xl md:text-5xl font-bold">Есть блог, аудитория или экспертность?</h2>
          <p className="text-white/70 text-lg mt-6 leading-8 max-w-3xl mx-auto">
            Мы превратим это в понятный продукт и систему продаж через Telegram. Вы зарабатываете на знаниях, мы — с результата.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 px-8 py-4 rounded-2xl bg-white text-black font-semibold text-lg inline-block"
          >
            Обсудить запуск
          </a>
        </div>
      </motion.section>
    </div>
  );
}
