window.CARDS = [
  {
    id: 1,
    role: "Министр финансов",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Предлагаем переименовать дефицит бюджета в «отрицательный рост». Напечатаем брошюры?",
    left: {
      label: "ОТКЛОНИТЬ",
      effects: { rating: -5, treasury: 0, security: 0, people: 5, loot: 0 }
    },
    right: {
      label: "ПЕЧАТАЕМ",
      effects: { rating: 10, treasury: -15, security: 0, people: -5, loot: 6 }
    }
  },
  {
    id: 2,
    role: "Начальник пресс-службы",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Оппозиция шутит про дороги. Запустим конкурс на самый патриотичный асфальт?",
    left: {
      label: "ИГНОР",
      effects: { rating: -10, treasury: 0, security: 0, people: 5, loot: 0 }
    },
    right: {
      label: "КОНКУРС",
      effects: { rating: 12, treasury: -20, security: 0, people: -5, loot: 10 }
    }
  },
  {
    id: 3,
    role: "Главный силовик",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Нам нужно больше служебных самокатов — для оперативного контроля набережной.",
    left: {
      label: "ОТКАЗАТЬ",
      effects: { rating: 0, treasury: 0, security: -18, people: 5, loot: 0 }
    },
    right: {
      label: "ВЫДАТЬ",
      effects: { rating: -5, treasury: -15, security: 20, people: -10, loot: 8 }
    }
  },
  {
    id: 4,
    role: "Мэр столицы",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Поставим памятник голубю из чистого золота. Туристы будут в восторге!",
    left: {
      label: "СНЕСТИ ИДЕЮ",
      effects: { rating: -5, treasury: 0, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ОТЛИВАЕМ",
      effects: { rating: 15, treasury: -30, security: 0, people: -15, loot: 18 }
    }
  },
  {
    id: 5,
    role: "Советник по инновациям",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Внедрим нейросеть, которая сама отвечает на жалобы граждан: «Спасибо, мы подумаем».",
    left: {
      label: "РУЧНОЙ ТРУД",
      effects: { rating: 0, treasury: -10, security: 0, people: 12, loot: 0 }
    },
    right: {
      label: "ВНЕДРИТЬ",
      effects: { rating: 8, treasury: 10, security: 0, people: -18, loot: 7 }
    }
  },
  {
    id: 6,
    role: "Министр здравоохранения",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "В больницах закончились бинты. Предлагаем лечить подорожником и объявлять это «возвратом к истокам».",
    left: {
      label: "КУПИТЬ БИНТЫ",
      effects: { rating: -5, treasury: -20, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ПОДОРОЖНИК",
      effects: { rating: 10, treasury: 10, security: 0, people: -15, loot: 6 }
    }
  },
  {
    id: 7,
    role: "Главный пропагандист",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Рейтинги падают, люди выключают телек. Может, введём обязательный просмотр новостей с проверкой по камере ноутбука?",
    left: {
      label: "НЕ ТРОГАТЬ",
      effects: { rating: -10, treasury: 0, security: -5, people: 5, loot: 0 }
    },
    right: {
      label: "ВКЛЮЧАЕМ",
      effects: { rating: 20, treasury: -15, security: 10, people: -20, loot: 5 }
    }
  },
  {
    id: 8,
    role: "Начальник спецслужб",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Некий Мистер Н. снова шутит про какую-то «свободу» и снимает видосы про чьи-то дворцы. Закроем YouTube или просто заблокируем ему микрофон?",
    left: {
      label: "НЕ МЕШАТЬ",
      effects: { rating: -15, treasury: 0, security: -10, people: 15, loot: 0 }
    },
    right: {
      label: "ЗАБЛОКИРОВАТЬ",
      effects: { rating: 5, treasury: -10, security: 15, people: -15, loot: 4 }
    }
  },
  {
    id: 9,
    role: "Советник по имиджу",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Вы уже давно у руля, пора менять статус. Предлагаем скромный титул «Мистер П. — Повелитель Стабильности».",
    left: {
      label: "БЕЗ ТИТУЛА",
      effects: { rating: -5, treasury: 0, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ПРИНЯТЬ ТИТУЛ",
      effects: { rating: 15, treasury: -10, security: 0, people: -5, loot: 5 }
    }
  },
  {
    id: 10,
    role: "Предыдущий президент",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Мистер П. заскучал на пенсии и хочет вернуться из отставки. Говорит, без него всё развалится. Уберём его по-тихому или дадим портфель?",
    left: {
      label: "ОСТАВИТЬ В ТИШИНЕ",
      effects: { rating: 10, treasury: 0, security: -15, people: 5, loot: 0 }
    },
    right: {
      label: "ДАТЬ ПОРТФЕЛЬ",
      effects: { rating: -10, treasury: -10, security: 15, people: 0, loot: 7 }
    }
  },
  {
    id: 11,
    role: "Министр образования",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Школьники стали слишком умные, задают неудобные вопросы. Добавим в расписание ежедневный урок «Как правильно любить начальство»?",
    left: {
      label: "ОСТАВИТЬ МАТАН",
      effects: { rating: -5, treasury: 0, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ВВЕСТИ УРОК",
      effects: { rating: 10, treasury: -10, security: 10, people: -10, loot: 4 }
    }
  },
  {
    id: 12,
    role: "Министр транспорта",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Асфальт сошёл вместе со снегом. Скажем народу, что это специальные ямы для снижения скорости и заботы о безопасности?",
    left: {
      label: "ЧИНИТЬ ДОРОГИ",
      effects: { rating: 0, treasury: -25, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ЭТО ФИЧА",
      effects: { rating: -10, treasury: 5, security: 0, people: -15, loot: 12 }
    }
  },
  {
    id: 13,
    role: "Министр культуры",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Народ почему-то не любит Макана. Говорят, однотипная фигня про пацанов и тачки. Отправим его на телевидение, чтобы крутили 24/7 вместо новостей?",
    left: {
      label: "НЕ СТАВИТЬ",
      effects: { rating: 5, treasury: 0, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "В ЭФИР 24/7",
      effects: { rating: -10, treasury: -10, security: 10, people: -20, loot: 6 }
    }
  },
  {
    id: 14,
    role: "Глава Роскомнадзора",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Мы уже заблокировали всё, кроме мессенджера «Макс», но люди там тухнут и ноют. Запустить конвейер патриотических мемов от нейросети?",
    left: {
      label: "БЕЗ МЕМОВ",
      effects: { rating: -10, treasury: 0, security: -5, people: 10, loot: 0 }
    },
    right: {
      label: "ЗАПУСТИТЬ КОНВЕЙЕР",
      effects: { rating: 15, treasury: -15, security: 10, people: -18, loot: 8 }
    }
  },
  {
    id: 15,
    role: "Министр пропаганды",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Люди жалуются на скучный телек. Добавим бегущую строку «ВСЁ СТАБИЛЬНО» поверх всех передач, даже прогноза погоды?",
    left: {
      label: "НЕ ЛЕПИТЬ",
      effects: { rating: -5, treasury: 0, security: 0, people: 5, loot: 0 }
    },
    right: {
      label: "ДОБАВИТЬ СТРОКУ",
      effects: { rating: 10, treasury: -5, security: 0, people: -10, loot: 3 }
    }
  },
  {
    id: 16,
    role: "Глава Роскосмоса",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Ракета опять упала в океан. Объявим, что это была секретная подводная лодка для поиска Атлантиды?",
    left: {
      label: "ПРИЗНАТЬ СБОЙ",
      effects: { rating: -15, treasury: -10, security: 0, people: 5, loot: 0 }
    },
    right: {
      label: "ПОДВОДНАЯ ЛОДКА",
      effects: { rating: 10, treasury: -5, security: 0, people: -10, loot: 14 }
    }
  },
  {
    id: 17,
    role: "Министр цифрового развития",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Хакеры слили базу данных всех граждан в даркнет. Скажем, что это новая открытая социальная сеть без регистрации?",
    left: {
      label: "ЗАКРЫТЬ ДЫРЫ",
      effects: { rating: 0, treasury: -20, security: 15, people: 5, loot: 0 }
    },
    right: {
      label: "ОТКРЫТАЯ СЕТЬ",
      effects: { rating: -5, treasury: 0, security: -20, people: -15, loot: 5 }
    }
  },
  {
    id: 18,
    role: "Главный по ЖКХ",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Летом снова отключили горячую воду на месяц. Назовём это «общенациональным марафоном закаливания»?",
    left: {
      label: "ВЕРНУТЬ ВОДУ",
      effects: { rating: 0, treasury: -20, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "МАРАФОН ЗАКАЛКИ",
      effects: { rating: -5, treasury: 10, security: 0, people: -20, loot: 9 }
    }
  },
  {
    id: 19,
    role: "Министр экономики",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Цены на яйца улетели в стратосферу. Запретим продавать их поштучно и введём талоны на омлет?",
    left: {
      label: "ПОДДЕРЖАТЬ ФЕРМЕРОВ",
      effects: { rating: 0, treasury: -25, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ТАЛОНЫ НА ОМЛЕТ",
      effects: { rating: -15, treasury: 10, security: 0, people: -20, loot: 7 }
    }
  },
  {
    id: 20,
    role: "Глава ЦИК",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "На выборах проголосовало 146% населения. Поздравить страну с высокой явкой или тихо поменять калькулятор?",
    left: {
      label: "ПЕРЕСЧИТАТЬ",
      effects: { rating: -20, treasury: 0, security: -10, people: 15, loot: 0 }
    },
    right: {
      label: "РЕКОРДНАЯ ЯВКА",
      effects: { rating: 25, treasury: 0, security: 10, people: -15, loot: 6 }
    }
  },
  {
    id: 21,
    role: "Министр спорта",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Наши футболисты опять проиграли команде из деревни. Запретим футбол и объявим национальным спортом перетягивание бюджета?",
    left: {
      label: "НАНЯТЬ ТРЕНЕРА",
      effects: { rating: 0, treasury: -15, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ОТМЕНИТЬ ФУТБОЛ",
      effects: { rating: -10, treasury: 15, security: 0, people: -10, loot: 11 }
    }
  },
  {
    id: 22,
    role: "Министр экологии",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Река в промышленном городе стала кислотно-зелёной. Скажем туристам, что это тархун бьёт из-под земли?",
    left: {
      label: "ОШТРАФОВАТЬ ЗАВОД",
      effects: { rating: -5, treasury: -10, security: 0, people: 20, loot: 0 }
    },
    right: {
      label: "РАЗЛИТЬ ПО БУТЫЛКАМ",
      effects: { rating: 0, treasury: 20, security: -5, people: -25, loot: 15 }
    }
  },
  {
    id: 23,
    role: "Министр труда",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Молодёжь не хочет работать на заводе за копейки. Повысим зарплаты или введём налог на безделье и сидение в TikTok?",
    left: {
      label: "ПОДНЯТЬ ЗАРПЛАТЫ",
      effects: { rating: 0, treasury: -25, security: 0, people: 20, loot: 0 }
    },
    right: {
      label: "НАЛОГ НА TIKTOK",
      effects: { rating: -10, treasury: 20, security: 10, people: -25, loot: 8 }
    }
  },
  {
    id: 24,
    role: "Советник по демографии",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Рождаемость падает. Отключим интернет после 22:00, чтобы людям больше нечем было заняться?",
    left: {
      label: "ДАТЬ ИПОТЕКУ",
      effects: { rating: 0, treasury: -30, security: 0, people: 20, loot: 0 }
    },
    right: {
      label: "ОТКЛЮЧИТЬ СЕТЬ",
      effects: { rating: -15, treasury: 0, security: 10, people: -30, loot: 4 }
    }
  },
  {
    id: 25,
    role: "Министр обороны",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "На параде сломался новейший танк прямо на главной площади. Скажем, что это стелс-режим — он просто прикинулся памятником?",
    left: {
      label: "ОТБУКСИРОВАТЬ",
      effects: { rating: -10, treasury: 0, security: -5, people: 0, loot: 0 }
    },
    right: {
      label: "СТЕЛС-РЕЖИМ",
      effects: { rating: 5, treasury: -5, security: 10, people: -10, loot: 12 }
    }
  },
  {
    id: 26,
    role: "Министр финансов",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Бюджет трещит по швам. Введём налог на дождь, снег и солнечный свет? Типа за пользование погодой.",
    left: {
      label: "НЕ НАГЛЕТЬ",
      effects: { rating: 5, treasury: 0, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ВВОДИМ",
      effects: { rating: -10, treasury: 25, security: 0, people: -20, loot: 0 }
    }
  },
  {
    id: 27,
    role: "Глава МВД",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Камеры на дорогах приносят мало бабла. Настроим их так, чтобы они штрафовали даже за грустное лицо за рулём?",
    left: {
      label: "ОСТАВИТЬ КАК ЕСТЬ",
      effects: { rating: 0, treasury: 0, security: -5, people: 5, loot: 0 }
    },
    right: {
      label: "ШТРАФУЕМ ВСЕХ",
      effects: { rating: 0, treasury: 20, security: 10, people: -18, loot: 0 }
    }
  },
  {
    id: 28,
    role: "Министр ЖКХ",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Поднимем тарифы на свет и воду в два раза, а в квитанциях напишем, что это «добровольный донат на развитие страны»?",
    left: {
      label: "ЗАМОРОЗИТЬ ЦЕНЫ",
      effects: { rating: 0, treasury: -10, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ДОИМ НАСЕЛЕНИЕ",
      effects: { rating: -10, treasury: 30, security: 0, people: -22, loot: 0 }
    }
  },
  {
    id: 29,
    role: "Министр труда",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Люди слишком много отдыхают на майских праздниках. Отменим выходные и заставим всех пахать в пользу государства?",
    left: {
      label: "ПУСТЬ ОТДЫХАЮТ",
      effects: { rating: 5, treasury: 0, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ОТМЕНИТЬ МАЙСКИЕ",
      effects: { rating: -5, treasury: 25, security: 0, people: -18, loot: 0 }
    }
  },
  {
    id: 30,
    role: "Начальник налоговой",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Мы поймали бывшего министра с тремя чемоданами налички. Конфискуем всё в бюджет и покажем по телеку?",
    left: {
      label: "ВЗЯТЬ ОТКАТ",
      effects: { rating: -10, treasury: 0, security: -10, people: 0, loot: 25 }
    },
    right: {
      label: "В КАЗНУ!",
      effects: { rating: 0, treasury: 30, security: -10, people: 15, loot: 0 }
    }
  },
  {
    id: 31,
    role: "Министр природных ресурсов",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Зарубежные инвесторы хотят купить у нас кусок пустой тайги, где даже медведи не живут, за огромные деньги. Продаём?",
    left: {
      label: "НЕ ПРОДАЁТСЯ",
      effects: { rating: 10, treasury: 0, security: 0, people: 5, loot: 0 }
    },
    right: {
      label: "ЗАБИРАЙТЕ",
      effects: { rating: -10, treasury: 35, security: 0, people: 0, loot: 0 }
    }
  },
  {
    id: 32,
    role: "Советник по инновациям",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Государственная крипта неожиданно выросла в цене. Сливаем всё прямо сейчас, пока курс не рухнул?",
    left: {
      label: "ДЕРЖАТЬ ДО КОНЦА",
      effects: { rating: 5, treasury: 0, security: 0, people: 0, loot: 0 }
    },
    right: {
      label: "ФИКСИРУЕМ ПРИБЫЛЬ",
      effects: { rating: 0, treasury: 25, security: 0, people: 5, loot: 0 }
    }
  },
  {
    id: 33,
    role: "Мэр столицы",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Мы нашли на складе кучу старых, но золотых памятников прошлой эпохи. Переплавим их в слитки и закинем в бюджет?",
    left: {
      label: "В МУЗЕЙ",
      effects: { rating: 10, treasury: -5, security: 0, people: 0, loot: 0 }
    },
    right: {
      label: "В ПЛАВИЛЬНЮ!",
      effects: { rating: 0, treasury: 15, security: 0, people: 5, loot: 0 }
    }
  },
  {
    id: 34,
    role: "Министр культуры",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Зарубежный стриминг хочет купить права на наш сериал про будни чиновников. Им смешно, а нам деньги. Продаём?",
    left: {
      label: "СТЫДНО ПРОДАВАТЬ",
      effects: { rating: 5, treasury: 0, security: 5, people: 0, loot: 0 }
    },
    right: {
      label: "ДЕНЬГИ НЕ ПАХНУТ",
      effects: { rating: -10, treasury: 20, security: 0, people: 10, loot: 0 }
    }
  }
];
