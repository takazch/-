window.CARDS = [
  {
    id: 1,
    role: "Министр финансов",
    image: "assets/images/placeholder.svg",
    text: "Предлагаем переименовать дефицит бюджета в «отрицательный рост». Напечатаем брошюры?",
    left: {
      label: "НЕТ",
      effects: { rating: -5, treasury: 0, security: 0, people: 5 }
    },
    right: {
      label: "ДА",
      effects: { rating: 10, treasury: -15, security: 0, people: -5 }
    }
  },
  {
    id: 2,
    role: "Начальник пресс-службы",
    image: "assets/images/placeholder.svg",
    text: "Оппозиция шутит про дороги. Запустим конкурс на самый патриотичный асфальт?",
    left: {
      label: "ЗАБИТЬ",
      effects: { rating: -10, treasury: 5, security: 0, people: 5 }
    },
    right: {
      label: "ЗАПУСТИТЬ",
      effects: { rating: 12, treasury: -20, security: 5, people: -5 }
    }
  },
  {
    id: 3,
    role: "Главный силовик",
    image: "assets/images/placeholder.svg",
    text: "Нам нужно больше служебных самокатов — для оперативного контроля набережной.",
    left: {
      label: "ОТКАЗАТЬ",
      effects: { rating: 0, treasury: 10, security: -18, people: 5 }
    },
    right: {
      label: "ВЫДАТЬ",
      effects: { rating: -5, treasury: -15, security: 20, people: -10 }
    }
  },
  {
    id: 4,
    role: "Мэр столицы",
    image: "assets/images/placeholder.svg",
    text: "Поставим памятник голубю из чистого золота. Туристы будут в восторге!",
    left: {
      label: "СНЕСТИ ИДЕЮ",
      effects: { rating: -5, treasury: 15, security: 0, people: 10 }
    },
    right: {
      label: "ОТЛИВАЕМ",
      effects: { rating: 15, treasury: -30, security: 0, people: -15 }
    }
  },
  {
    id: 5,
    role: "Советник по инновациям",
    image: "assets/images/placeholder.svg",
    text: "Внедрим нейросеть, которая сама отвечает на жалобы граждан: «Спасибо, мы подумаем».",
    left: {
      label: "РУЧНОЙ ТРУД",
      effects: { rating: 0, treasury: -10, security: 0, people: 12 }
    },
    right: {
      label: "ВНЕДРИТЬ",
      effects: { rating: 8, treasury: 12, security: 5, people: -18 }
    }
  },
  {
    id: 6,
    role: "Министр здравоохранения",
    image: "assets/images/placeholder.svg",
    text: "В больницах закончились бинты. Предлагаем лечить подорожником и объявлять это «возвратом к истокам».",
    left: {
      label: "ЗАКУПИТЬ БИНТЫ",
      effects: { rating: -5, treasury: -20, security: 0, people: 10 }
    },
    right: {
      label: "ПОДОРОЖНИК",
      effects: { rating: 10, treasury: 10, security: 0, people: -15 }
    }
  },
  {
    id: 7,
    role: "Главный пропагандист",
    image: "assets/images/placeholder.svg",
    text: "Рейтинги падают, люди выключают телек. Может, введём обязательный просмотр новостей с проверкой по камере ноутбука?",
    left: {
      label: "НЕ НАДО",
      effects: { rating: -10, treasury: 0, security: -5, people: 5 }
    },
    right: {
      label: "ВКЛЮЧАЕМ",
      effects: { rating: 20, treasury: -15, security: 10, people: -20 }
    }
  },
  {
    id: 8,
    role: "Начальник спецслужб",
    image: "assets/images/placeholder.svg",
    text: "Некий Мистер Н. снова шутит про какую-то «свободу» и снимает видосы про чьи-то дворцы. Закроем YouTube или просто заблокируем ему микрофон?",
    left: {
      label: "ПУСТЬ ПИЗДИТ",
      effects: { rating: -15, treasury: 0, security: -10, people: 15 }
    },
    right: {
      label: "ЗАБЛОКИРОВАТЬ ВСЁ",
      effects: { rating: 5, treasury: -10, security: 15, people: -15 }
    }
  },
  {
    id: 9,
    role: "Советник по имиджу",
    image: "assets/images/placeholder.svg",
    text: "Вы уже давно у руля, пора менять статус. Предлагаем скромный титул «Мистер П. — Повелитель Стабильности».",
    left: {
      label: "Я ПРОСТО МЕНЕДЖЕР",
      effects: { rating: -5, treasury: 0, security: 0, people: 10 }
    },
    right: {
      label: "ЗВУЧИТ СОЛИДНО",
      effects: { rating: 15, treasury: -10, security: 0, people: -5 }
    }
  },
  {
    id: 10,
    role: "Предыдущий президент",
    image: "assets/images/placeholder.svg",
    text: "Мистер П. заскучал на пенсии и хочет вернуться из отставки. Говорит, без него всё развалится. Уберём его по-тихому или дадим портфель?",
    left: {
      label: "НА ПЕНСИЮ, ДЕД",
      effects: { rating: 10, treasury: 0, security: -15, people: 5 }
    },
    right: {
      label: "ПУСТЬ РУЛИТ ИЗ ТЕНИ",
      effects: { rating: -10, treasury: -10, security: 15, people: 0 }
    }
  },
  {
    id: 11,
    role: "Министр образования",
    image: "assets/images/placeholder.svg",
    text: "Школьники стали слишком умные, задают неудобные вопросы. Добавим в расписание ежедневный урок «Как правильно любить начальство»?",
    left: {
      label: "ПУСТЬ УЧАТ МАТАН",
      effects: { rating: -5, treasury: 0, security: 0, people: 10 }
    },
    right: {
      label: "ОДОБРЯЮ",
      effects: { rating: 10, treasury: -10, security: 10, people: -10 }
    }
  },
  {
    id: 12,
    role: "Министр транспорта",
    image: "assets/images/placeholder.svg",
    text: "Асфальт сошёл вместе со снегом. Скажем народу, что это специальные ямы для снижения скорости и заботы о безопасности?",
    left: {
      label: "ЧИНИТЬ ДОРОГИ",
      effects: { rating: 0, treasury: -25, security: 0, people: 15 }
    },
    right: {
      label: "ЭТО ФИЧА, А НЕ БАГ",
      effects: { rating: -10, treasury: 5, security: 5, people: -15 }
    }
  },
  {
    id: 13,
    role: "Министр культуры",
    image: "assets/images/placeholder.svg",
    text: "Народ почему-то не любит Макана. Говорят, однотипная хуйня про пацанов и тачки. Отправим его на телевидение, чтобы крутили 24/7 вместо новостей?",
    left: {
      label: "ПОЩАДИТЬ УШИ",
      effects: { rating: 5, treasury: -5, security: 0, people: 15 }
    },
    right: {
      label: "ПУСТЬ КАЧАЕТ",
      effects: { rating: -10, treasury: -10, security: 10, people: -20 }
    }
  },
  {
    id: 14,
    role: "Глава Роскомнадзора",
    image: "assets/images/placeholder.svg",
    text: "Мы уже заблокировали всё, кроме мессенджера «Макс», но люди там тухнут и ноют. Запустить конвейер патриотических мемов от нейросети?",
    left: {
      label: "ПУСТЬ САМИ ШУТЯТ",
      effects: { rating: -10, treasury: 0, security: -5, people: 10 }
    },
    right: {
      label: "ШТАМПУЕМ КРИНЖ",
      effects: { rating: 15, treasury: -15, security: 10, people: -18 }
    }
  },
  {
    id: 15,
    role: "Министр пропаганды",
    image: "assets/images/placeholder.svg",
    text: "Люди жалуются на скучный телек. Добавим бегущую строку «ВСЁ СТАБИЛЬНО» поверх всех передач, даже прогноза погоды?",
    left: {
      label: "ОСТАВИТЬ КАК ЕСТЬ",
      effects: { rating: -5, treasury: 0, security: 0, people: 5 }
    },
    right: {
      label: "ЛЕПИМ НА ЭКРАН",
      effects: { rating: 10, treasury: -5, security: 0, people: -10 }
    }
  },
  {
    id: 16,
    role: "Глава Роскосмоса",
    image: "assets/images/placeholder.svg",
    text: "Ракета опять упала в океан. Объявим, что это была секретная подводная лодка для поиска Атлантиды?",
    left: {
      label: "ПРИЗНАТЬ ФЕЙЛ",
      effects: { rating: -15, treasury: -10, security: 0, people: 5 }
    },
    right: {
      label: "МЫ ТАК И ЗАДУМАЛИ",
      effects: { rating: 10, treasury: -5, security: 0, people: -10 }
    }
  },
  {
    id: 17,
    role: "Министр цифрового развития",
    image: "assets/images/placeholder.svg",
    text: "Хакеры слили базу данных всех граждан в даркнет. Скажем, что это новая открытая социальная сеть без регистрации?",
    left: {
      label: "ЧИНИТЬ ДЫРЫ",
      effects: { rating: 0, treasury: -20, security: 15, people: 5 }
    },
    right: {
      label: "ЭТО ИННОВАЦИЯ",
      effects: { rating: -5, treasury: 0, security: -20, people: -15 }
    }
  },
  {
    id: 18,
    role: "Главный по ЖКХ",
    image: "assets/images/placeholder.svg",
    text: "Летом снова отключили горячую воду на месяц. Назовём это «общенациональным марафоном закаливания»?",
    left: {
      label: "ВЕРНУТЬ ВОДУ",
      effects: { rating: 0, treasury: -20, security: 0, people: 15 }
    },
    right: {
      label: "ЗАКАЛЯЕМСЯ, БЛЯДЬ",
      effects: { rating: -5, treasury: 10, security: 0, people: -20 }
    }
  },
  {
    id: 19,
    role: "Министр экономики",
    image: "assets/images/placeholder.svg",
    text: "Цены на яйца улетели в стратосферу. Запретим продавать их поштучно и введём талоны на омлет?",
    left: {
      label: "СУБСИДИРОВАТЬ ФЕРМЕРОВ",
      effects: { rating: 0, treasury: -25, security: 0, people: 15 }
    },
    right: {
      label: "ЕШЬТЕ МАКАРОНЫ",
      effects: { rating: -15, treasury: 10, security: 0, people: -20 }
    }
  },
  {
    id: 20,
    role: "Глава ЦИК",
    image: "assets/images/placeholder.svg",
    text: "На выборах проголосовало 146% населения. Поздравить страну с высокой явкой или тихо поменять калькулятор?",
    left: {
      label: "ПЕРЕСЧИТАТЬ",
      effects: { rating: -20, treasury: 0, security: -10, people: 15 }
    },
    right: {
      label: "РЕКОРД, НАХУЙ!",
      effects: { rating: 25, treasury: 0, security: 10, people: -15 }
    }
  },
  {
    id: 21,
    role: "Министр спорта",
    image: "assets/images/placeholder.svg",
    text: "Наши футболисты опять проиграли команде из деревни. Запретим футбол и объявим национальным спортом перетягивание бюджета?",
    left: {
      label: "НАНЯТЬ ТРЕНЕРА",
      effects: { rating: 0, treasury: -15, security: 0, people: 10 }
    },
    right: {
      label: "ОТМЕНИТЬ ФУТБОЛ",
      effects: { rating: -10, treasury: 15, security: 0, people: -10 }
    }
  },
  {
    id: 22,
    role: "Министр экологии",
    image: "assets/images/placeholder.svg",
    text: "Река в промышленном городе стала кислотно-зелёной. Скажем туристам, что это тархун бьёт из-под земли?",
    left: {
      label: "ШТРАФОВАТЬ ЗАВОД",
      effects: { rating: -5, treasury: -10, security: 0, people: 20 }
    },
    right: {
      label: "ПРОДАВАТЬ В БУТЫЛКАХ",
      effects: { rating: 0, treasury: 20, security: -5, people: -25 }
    }
  },
  {
    id: 23,
    role: "Министр труда",
    image: "assets/images/placeholder.svg",
    text: "Молодёжь не хочет работать на заводе за копейки. Повысим зарплаты или введём налог на безделье и сидение в TikTok?",
    left: {
      label: "ПОДНЯТЬ ЗАРПЛАТЫ",
      effects: { rating: 0, treasury: -25, security: 0, people: 20 }
    },
    right: {
      label: "НАЛОГ НА БЕЗДЕЛЬЕ",
      effects: { rating: -10, treasury: 20, security: 10, people: -25 }
    }
  },
  {
    id: 24,
    role: "Советник по демографии",
    image: "assets/images/placeholder.svg",
    text: "Рождаемость падает. Отключим интернет после 22:00, чтобы людям больше нечем было заняться?",
    left: {
      label: "ДАТЬ ИПОТЕКУ",
      effects: { rating: 0, treasury: -30, security: 0, people: 20 }
    },
    right: {
      label: "РУБИМ ИНТЕРНЕТ",
      effects: { rating: -15, treasury: 0, security: 10, people: -30 }
    }
  },
  {
    id: 25,
    role: "Министр обороны",
    image: "assets/images/placeholder.svg",
    text: "На параде сломался новейший танк прямо на главной площади. Скажем, что это стелс-режим — он просто прикинулся памятником?",
    left: {
      label: "УТАЩИТЬ ТРАКТОРОМ",
      effects: { rating: -10, treasury: 0, security: -5, people: 0 }
    },
    right: {
      label: "ЭТО СТЕЛС-ТАНК",
      effects: { rating: 5, treasury: -5, security: 10, people: -10 }
    }
  }
];
