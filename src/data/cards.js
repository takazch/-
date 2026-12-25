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
  // --- НОВЫЕ ВОПРОСЫ ---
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
