window.CARDS = [
  {
    id: 1,
    role: "Министр финансов",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Предлагаем переименовать дефицит бюджета в «отрицательный рост». Напечатаем брошюры?",
    left: {
      label: "ОТКЛОНИТЬ",
      effects: { rating: -6, treasury: 8, security: 0, people: 12, loot: 0 }
    },
    right: {
      label: "ПЕЧАТАЕМ",
      effects: { rating: 12, treasury: -10, security: 0, people: -6, loot: 8 }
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
      effects: { rating: -8, treasury: 8, security: 0, people: 9, loot: 0 }
    },
    right: {
      label: "КОНКУРС",
      effects: { rating: 15, treasury: -12, security: 0, people: -5, loot: 9 }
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
      effects: { rating: 0, treasury: 9, security: -10, people: 9, loot: 0 }
    },
    right: {
      label: "ВЫДАТЬ",
      effects: { rating: -4, treasury: -10, security: 18, people: -8, loot: 8 }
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
      effects: { rating: -5, treasury: 12, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ОТЛИВАЕМ",
      effects: { rating: 15, treasury: -16, security: 0, people: -10, loot: 12 }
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
      effects: { rating: 0, treasury: -8, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ВНЕДРИТЬ",
      effects: { rating: 9, treasury: 12, security: 0, people: -12, loot: 8 }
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
      effects: { rating: 6, treasury: -14, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ПОДОРОЖНИК",
      effects: { rating: 9, treasury: 15, security: 0, people: -12, loot: 6 }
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
      effects: { rating: -8, treasury: 0, security: -4, people: 12, loot: 0 }
    },
    right: {
      label: "ВКЛЮЧАЕМ",
      effects: { rating: 21, treasury: -10, security: 12, people: -14, loot: 0 }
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
      effects: { rating: -10, treasury: 0, security: -8, people: 18, loot: 0 }
    },
    right: {
      label: "ЗАБЛОКИРОВАТЬ",
      effects: { rating: 9, treasury: -6, security: 18, people: -10, loot: 0 }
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
      effects: { rating: -4, treasury: 0, security: 0, people: 12, loot: 0 }
    },
    right: {
      label: "ПРИНЯТЬ ТИТУЛ",
      effects: { rating: 15, treasury: -6, security: 0, people: -6, loot: 0 }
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
      effects: { rating: 12, treasury: 0, security: -10, people: 9, loot: 0 }
    },
    right: {
      label: "ДАТЬ ПОРТФЕЛЬ",
      effects: { rating: -8, treasury: -6, security: 18, people: 0, loot: 0 }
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
      effects: { rating: -6, treasury: 0, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ВВЕСТИ УРОК",
      effects: { rating: 12, treasury: -8, security: 12, people: -10, loot: 0 }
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
      effects: { rating: 6, treasury: -16, security: 0, people: 18, loot: 0 }
    },
    right: {
      label: "ЭТО ФИЧА",
      effects: { rating: -8, treasury: 12, security: 0, people: -12, loot: 9 }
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
      effects: { rating: 6, treasury: 0, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "В ЭФИР 24/7",
      effects: { rating: -6, treasury: -6, security: 12, people: -14, loot: 0 }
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
      effects: { rating: -8, treasury: 0, security: -4, people: 12, loot: 0 }
    },
    right: {
      label: "ЗАПУСТИТЬ КОНВЕЙЕР",
      effects: { rating: 15, treasury: -10, security: 12, people: -12, loot: 0 }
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
      effects: { rating: -4, treasury: 0, security: 0, people: 9, loot: 0 }
    },
    right: {
      label: "ДОБАВИТЬ СТРОКУ",
      effects: { rating: 12, treasury: -4, security: 0, people: -8, loot: 0 }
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
      effects: { rating: -10, treasury: -8, security: 0, people: 9, loot: 0 }
    },
    right: {
      label: "ПОДВОДНАЯ ЛОДКА",
      effects: { rating: 12, treasury: -6, security: 0, people: -8, loot: 11 }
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
      effects: { rating: 6, treasury: -12, security: 15, people: 9, loot: 0 }
    },
    right: {
      label: "ОТКРЫТАЯ СЕТЬ",
      effects: { rating: -6, treasury: 0, security: -12, people: -10, loot: 0 }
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
      effects: { rating: 6, treasury: -14, security: 0, people: 18, loot: 0 }
    },
    right: {
      label: "МАРАФОН ЗАКАЛКИ",
      effects: { rating: -6, treasury: 15, security: 0, people: -14, loot: 8 }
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
      effects: { rating: 6, treasury: -16, security: 0, people: 18, loot: 0 }
    },
    right: {
      label: "ТАЛОНЫ НА ОМЛЕТ",
      effects: { rating: -10, treasury: 15, security: 0, people: -14, loot: 6 }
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
      effects: { rating: -12, treasury: 0, security: -6, people: 15, loot: 0 }
    },
    right: {
      label: "РЕКОРДНАЯ ЯВКА",
      effects: { rating: 21, treasury: 0, security: 12, people: -12, loot: 0 }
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
      effects: { rating: 6, treasury: -10, security: 0, people: 12, loot: 0 }
    },
    right: {
      label: "ОТМЕНИТЬ ФУТБОЛ",
      effects: { rating: -8, treasury: 18, security: 0, people: -10, loot: 9 }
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
      effects: { rating: -4, treasury: -8, security: 0, people: 21, loot: 0 }
    },
    right: {
      label: "РАЗЛИТЬ ПО БУТЫЛКАМ",
      effects: { rating: -4, treasury: 21, security: -4, people: -16, loot: 11 }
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
      effects: { rating: 6, treasury: -16, security: 0, people: 21, loot: 0 }
    },
    right: {
      label: "НАЛОГ НА TIKTOK",
      effects: { rating: -8, treasury: 21, security: 12, people: -16, loot: 8 }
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
      effects: { rating: 6, treasury: -16, security: 0, people: 21, loot: 0 }
    },
    right: {
      label: "ОТКЛЮЧИТЬ СЕТЬ",
      effects: { rating: -10, treasury: 0, security: 12, people: -16, loot: 0 }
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
      effects: { rating: -8, treasury: -4, security: -4, people: 6, loot: 0 }
    },
    right: {
      label: "СТЕЛС-РЕЖИМ",
      effects: { rating: 9, treasury: -6, security: 12, people: -8, loot: 9 }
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
      effects: { rating: 9, treasury: -4, security: 0, people: 12, loot: 0 }
    },
    right: {
      label: "ВВОДИМ",
      effects: { rating: -8, treasury: 24, security: 0, people: -14, loot: 6 }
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
      effects: { rating: 3, treasury: -4, security: -4, people: 9, loot: 0 }
    },
    right: {
      label: "ШТРАФУЕМ ВСЕХ",
      effects: { rating: -4, treasury: 21, security: 12, people: -14, loot: 6 }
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
      effects: { rating: 6, treasury: -10, security: 0, people: 18, loot: 0 }
    },
    right: {
      label: "ДОИМ НАСЕЛЕНИЕ",
      effects: { rating: -8, treasury: 27, security: 0, people: -16, loot: 8 }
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
      effects: { rating: 9, treasury: -4, security: 0, people: 15, loot: 0 }
    },
    right: {
      label: "ОТМЕНИТЬ МАЙСКИЕ",
      effects: { rating: -6, treasury: 21, security: 0, people: -12, loot: 0 }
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
      effects: { rating: -8, treasury: -4, security: -8, people: -4, loot: 18 }
    },
    right: {
      label: "В КАЗНУ!",
      effects: { rating: 6, treasury: 27, security: -8, people: 15, loot: 0 }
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
      effects: { rating: 12, treasury: -4, security: 0, people: 9, loot: 0 }
    },
    right: {
      label: "ЗАБИРАЙТЕ",
      effects: { rating: -8, treasury: 27, security: 0, people: -6, loot: 8 }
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
      effects: { rating: 6, treasury: -6, security: 0, people: 3, loot: 0 }
    },
    right: {
      label: "ФИКСИРУЕМ ПРИБЫЛЬ",
      effects: { rating: 3, treasury: 21, security: 0, people: 6, loot: 6 }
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
      effects: { rating: 12, treasury: -6, security: 0, people: 6, loot: 0 }
    },
    right: {
      label: "В ПЛАВИЛЬНЮ!",
      effects: { rating: -4, treasury: 18, security: 0, people: 6, loot: 8 }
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
      effects: { rating: 9, treasury: -4, security: 9, people: -2, loot: 0 }
    },
    right: {
      label: "ДЕНЬГИ НЕ ПАХНУТ",
      effects: { rating: -6, treasury: 21, security: 0, people: 12, loot: 6 }
    }
  },
  {
    id: 35,
    role: "Министр обороны",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Нам нужно построить новый супер-бункер на случай конца света. Бюджет — космический.",
    left: {
      label: "НЕ СТРОИТЬ",
      effects: { rating: -5, treasury: 15, security: -10, people: 0, loot: 0 }
    },
    right: {
      label: "СТРОИМ НА СОВЕСТЬ",
      effects: { rating: 10, treasury: -20, security: 20, people: 0, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "вырыли яму, сказали — это элитный бункер",
      effects: { rating: -8, treasury: -20, security: -15, people: -10, loot: 15 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "сделали из картона, но стоит",
      effects: { rating: 0, treasury: -14, security: 6, people: -5, loot: 8 }
    }
  },
  {
    id: 36,
    role: "Министр здравоохранения",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Нужно закупить новые машины скорой помощи в регионы, старые уже разваливаются на ходу.",
    left: {
      label: "ПОТЕРПЯТ",
      effects: { rating: -5, treasury: 12, security: 0, people: -12, loot: 0 }
    },
    right: {
      label: "КУПИТЬ НОВЫЕ",
      effects: { rating: 8, treasury: -18, security: 0, people: 20, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "купили только мигалки, носите больных на руках",
      effects: { rating: -10, treasury: -18, security: 0, people: -18, loot: 14 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "купили б/у «Газели» без тормозов",
      effects: { rating: 0, treasury: -12, security: 0, people: 6, loot: 7 }
    }
  },
  {
    id: 37,
    role: "Министр образования",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Школы просят закупить новые компьютеры для уроков информатики.",
    left: {
      label: "ПУСТЬ НА СЧЁТАХ СЧИТАЮТ",
      effects: { rating: -5, treasury: 10, security: 0, people: -10, loot: 0 }
    },
    right: {
      label: "ЗАКУПИТЬ ТОПОВЫЕ ПК",
      effects: { rating: 10, treasury: -15, security: 0, people: 18, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "завезли только коробки от компов",
      effects: { rating: -8, treasury: -15, security: 0, people: -14, loot: 12 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "купили калькуляторы с экраном, зато с наклейкой «Сделано у нас»",
      effects: { rating: 0, treasury: -10, security: 0, people: -4, loot: 6 }
    }
  },
  {
    id: 38,
    role: "Мэр столицы",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Нужно переложить плитку на главной площади. Прошлогодняя ещё нормальная, но хочется свежую.",
    left: {
      label: "ОСТАВИТЬ СТАРУЮ",
      effects: { rating: -5, treasury: 12, security: 0, people: 10, loot: 0 }
    },
    right: {
      label: "ПЕРЕЛОЖИТЬ КРАСИВО",
      effects: { rating: 12, treasury: -15, security: 0, people: 5, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "расковыряли площадь и бросили",
      effects: { rating: -10, treasury: -15, security: 0, people: -14, loot: 13 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "положили криво, зимой отвалится",
      effects: { rating: 4, treasury: -10, security: 0, people: -5, loot: 7 }
    }
  },
  {
    id: 39,
    role: "Глава Роскосмоса",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Хотим запустить спутник для бесплатного интернета в деревнях.",
    left: {
      label: "И ТАК СОЙДЁТ",
      effects: { rating: -5, treasury: 10, security: 0, people: -10, loot: 0 }
    },
    right: {
      label: "ЗАПУСКАЕМ!",
      effects: { rating: 18, treasury: -20, security: 0, people: 20, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "сказали, что спутник слишком секретный, его просто не видно",
      effects: { rating: -14, treasury: -20, security: 0, people: -8, loot: 16 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "интернет ловит только по вторникам и только сайт госуслуг",
      effects: { rating: -4, treasury: -14, security: 0, people: 6, loot: 8 }
    }
  },
  {
    id: 40,
    role: "Главный по спорту",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "К нам едет международная комиссия. Надо срочно построить огромный стадион.",
    left: {
      label: "ОТМЕНИТЬ ВСЁ",
      effects: { rating: -12, treasury: 15, security: 0, people: -5, loot: 0 }
    },
    right: {
      label: "СТРОИМ АРЕНУ",
      effects: { rating: 20, treasury: -22, security: 0, people: 12, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "поставили два стула в поле",
      effects: { rating: -16, treasury: -22, security: 0, people: -12, loot: 16 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "крыша течёт, но с пивом потянет",
      effects: { rating: 6, treasury: -15, security: 0, people: -5, loot: 9 }
    }
  },
  {
    id: 41,
    role: "Начальник пресс-службы",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Оппозиция нашла вашу старую фотку, где вы в смешной шапке. Как реагируем?",
    left: {
      label: "ЗАБЛОКИРОВАТЬ ФОТКУ",
      effects: { rating: -6, treasury: 0, security: 10, people: -10, loot: 0 }
    },
    right: {
      label: "СДЕЛАТЬ МЕМ И ПРОДАВАТЬ МЕРЧ",
      effects: { rating: 15, treasury: 12, security: -8, people: 12, loot: 0 }
    }
  },
  {
    id: 42,
    role: "Глава МВД",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Народ вышел на митинг с требованием вернуть нормальный YouTube. Разгоняем или выходим поболтать?",
    left: {
      label: "ВЫЙТИ ПОГОВОРИТЬ",
      effects: { rating: 12, treasury: 0, security: -14, people: 18, loot: 0 }
    },
    right: {
      label: "САМОКАТЧИКИ, ФАС!",
      effects: { rating: -8, treasury: 0, security: 20, people: -18, loot: 0 }
    }
  },
  {
    id: 43,
    role: "Министр транспорта",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Надо построить мост через реку, люди на лодках переправляются.",
    left: {
      label: "ПУСТЬ ГРЕБУТ",
      effects: { rating: -5, treasury: 12, security: 0, people: -12, loot: 0 }
    },
    right: {
      label: "СТРОИМ МОСТ",
      effects: { rating: 14, treasury: -20, security: 0, people: 20, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "натянули верёвку, сказали «держитесь»",
      effects: { rating: -10, treasury: -20, security: 0, people: -18, loot: 15 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "мост шатается, но проехать можно",
      effects: { rating: 0, treasury: -14, security: 0, people: 6, loot: 8 }
    }
  },
  {
    id: 44,
    role: "Министр цифрового развития",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Выделяем бюджет на создание отечественного смартфона, чтобы не хуже айфона.",
    left: {
      label: "ЗАБИТЬ И КУПИТЬ КИТАЙСКИЕ",
      effects: { rating: -5, treasury: 12, security: -5, people: 5, loot: 0 }
    },
    right: {
      label: "ДЕЛАЕМ СВОЙ ФЛАГМАН",
      effects: { rating: 15, treasury: -20, security: 10, people: 12, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "выпустили кирпич с нарисованным экраном",
      effects: { rating: -14, treasury: -20, security: 0, people: -14, loot: 15 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "переклеили логотип на старую нокию",
      effects: { rating: -4, treasury: -12, security: 5, people: -6, loot: 8 }
    }
  },
  {
    id: 45,
    role: "Начальник налоговой",
    image: "assets/images/placeholder.svg",
    canLoot: false,
    text: "Блогеры и стримеры зарабатывают слишком дохуя, а налоги платят через раз. Прижмём их?",
    left: {
      label: "НЕ ТРОГАТЬ МОЛОДЁЖЬ",
      effects: { rating: 5, treasury: -8, security: -5, people: 14, loot: 0 }
    },
    right: {
      label: "ОБЛОЖИТЬ НАЛОГОМ",
      effects: { rating: -5, treasury: 22, security: 8, people: -15, loot: 0 }
    }
  },
  {
    id: 46,
    role: "Министр энергетики",
    image: "assets/images/placeholder.svg",
    canLoot: true,
    text: "Зима близко, нужно срочно обновить трубы отопления в спальных районах.",
    left: {
      label: "ПОТЕРПЯТ В КУРТКАХ",
      effects: { rating: -8, treasury: 14, security: 0, people: -16, loot: 0 }
    },
    right: {
      label: "МЕНЯЕМ ТРУБЫ",
      effects: { rating: 10, treasury: -18, security: 0, people: 20, loot: 0 }
    },
    up: {
      label: "СПИЗДИТЬ ВСЁ",
      note: "покрасили старые ржавые трубы в белый цвет",
      effects: { rating: -12, treasury: -18, security: 0, people: -20, loot: 15 }
    },
    down: {
      label: "ПОПИЛИТЬ",
      note: "поменяли только в доме тёщи",
      effects: { rating: -4, treasury: -12, security: 0, people: -4, loot: 8 }
    }
  }
];
