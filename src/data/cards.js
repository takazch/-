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
  }
];
