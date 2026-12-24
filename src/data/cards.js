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
  }
];
