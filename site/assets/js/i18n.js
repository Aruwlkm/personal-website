/*
 * All website text lives here, in three languages: kk (Kazakh), ru (Russian), en (English).
 * HTML pages only hold the English fallback and data-i18n="key" markers.
 * To change any text: edit it here in ALL THREE languages and keep the same keys.
 * The name is set once per language in "person".
 */
window.I18N = {
  en: {
    person: { name: "Your Name", initials: "YN" },
    nav: {
      home: "Home", education: "Education", portfolio: "Portfolio",
      activities: "Activities", plans: "Plans", contact: "Contact",
      skip: "Skip to main content", menu: "Menu", language: "Language"
    },
    footer: {
      line: "© 2026 {name}. Personal website built for TSIS #01, Software Engineering, KBTU.",
      privacy: "Privacy statement", top: "Back to top"
    },
    meta: {
      home: { title: "{name} — IT student at KBTU", desc: "Personal website of {name}, 3rd-year Information Technology student at KBTU (SITE)." },
      education: { title: "Education — {name}", desc: "Education of {name}: KBTU School of Information Technology and Engineering and Dostyq School, Kyzylorda." },
      portfolio: { title: "Portfolio — {name}", desc: "Completed subjects and projects of {name}, including the Smart Campus project." },
      activities: { title: "Activities — {name}", desc: "Hobbies, KBTU women's futsal team and milestones of {name}." },
      plans: { title: "Future plans — {name}", desc: "Study and career plans of {name}." },
      contact: { title: "Contact — {name}", desc: "How to contact {name} and the privacy statement of this website." },
      notfound: { title: "Page not found — {name}", desc: "This page does not exist." }
    },
    home: {
      hello: "Hi, I'm",
      role: "3rd-year Information Technology student at KBTU",
      intro: "I study at the School of Information Technology and Engineering (SITE) at Kazakh-British Technical University. I am interested in software engineering and cybersecurity, I play for the KBTU women's futsal team, and I love learning new languages.",
      ctaPortfolio: "See my portfolio", ctaContact: "Contact me",
      statusTitle: "Right now",
      status1: "Studying: 3rd year, Information Technology",
      status2: "Learning: Turkish and secure web development",
      status3: "Playing: futsal for KBTU",
      exploreTitle: "Explore the site",
      cardEducation: "KBTU, my major and my school in Kyzylorda.",
      cardPortfolio: "Completed subjects and the Smart Campus project.",
      cardActivities: "Music, football, languages and the futsal team.",
      cardPlans: "Where I want to grow in the next years."
    },
    education: {
      title: "Education",
      lead: "Where I study now and where my path started.",
      kbtuName: "Kazakh-British Technical University (KBTU), Almaty",
      kbtuSchool: "School of Information Technology and Engineering (SITE)",
      kbtuMajor: "Major: Information Technology",
      kbtuStatus: "3rd year — studying now",
      kbtuText: "My program covers programming, software engineering, information systems and information security. I like that most courses combine theory with practical assignments and team projects.",
      schoolName: "Dostyq School, Kyzylorda",
      schoolStatus: "Secondary education — completed",
      schoolText: "I finished my secondary education here before moving to Almaty to study at KBTU.",
      langTitle: "Languages I use",
      langKk: "Kazakh", langRu: "Russian", langEn: "English", langTr: "Turkish — learning"
    },
    portfolio: {
      title: "Portfolio",
      lead: "Subjects I have completed and things I have built.",
      subjectsTitle: "Completed subjects",
      seName: "Software Engineering",
      seText: "Software development life cycle, requirements, UML modelling, Agile planning and testing. The course assignments became my Smart Campus project.",
      eaName: "Enterprise Architecture",
      eaText: "How an organisation connects its business, data, applications and technology. We worked with architecture frameworks such as TOGAF and analysed real company cases.",
      trName: "Turkish",
      trText: "Turkish grammar, everyday vocabulary and simple conversation.",
      csName: "Cybersecurity",
      csText: "Confidentiality, integrity and availability, common threats and attacks, authentication and basic protection of systems and networks.",
      projectsTitle: "Projects",
      scName: "Smart Campus",
      scTag: "Software Engineering course project",
      scText: "A web application for booking rooms at the university: users can see which rooms are free, book a room and manage their bookings. I worked through requirements, design and implementation step by step.",
      siteName: "This website",
      siteTag: "TSIS #01 — vibe-coded with AI, verified by me",
      siteText: "A trilingual personal website made with HTML, CSS, JavaScript and a small PHP form. I wrote the requirements, reviewed every AI suggestion, tested it and published it on InfinityFree.",
      sourceLink: "Source code on GitHub"
    },
    activities: {
      title: "Activities",
      lead: "What I do when I am not studying.",
      hobbiesTitle: "Hobbies",
      musicName: "Music", musicText: "Listening to music helps me focus when I study and relax after a long day.",
      footballName: "Football", footballText: "I love playing football — it keeps me active and teaches me teamwork.",
      langsName: "New languages", langsText: "I enjoy learning languages. After Kazakh, Russian and English, I am now learning Turkish.",
      extraTitle: "Extracurricular",
      futsalName: "KBTU Women's Futsal Team",
      futsalText: "I play for the women's futsal team of our university. Trainings and games taught me discipline, communication and how to support each other.",
      milestonesTitle: "Milestones",
      milestonesNote: "I show real steps here, not invented awards.",
      m1: "Reached the 3rd year of the Information Technology program at KBTU",
      m2: "Joined the KBTU women's futsal team",
      m3: "Built the Smart Campus project in the Software Engineering course",
      m4: "Launched this website in three languages"
    },
    plans: {
      title: "Future plans",
      lead: "Where I want to grow.",
      shortTitle: "Next 1–2 years",
      short1: "Finish my bachelor's degree in Information Technology with strong projects in my portfolio.",
      short2: "Go deeper into software engineering and cybersecurity — how to build systems that are both useful and safe.",
      short3: "Get my first internship in an IT company and learn how real teams build products.",
      longTitle: "Long term",
      long1: "Become a software engineer who builds secure and user-friendly products.",
      long2: "Consider a master's degree, possibly abroad, to grow professionally and see how technology is taught in other countries.",
      long3: "Keep learning languages — Turkish now, and more later.",
      quote: "I want technology to make everyday life easier for people around me. Smart Campus was my first small step in that direction."
    },
    contact: {
      title: "Contact",
      lead: "The best way to reach me is GitHub or the form below. I do not publish my phone number or home address.",
      githubTitle: "GitHub", githubText: "My projects and code.",
      formTitle: "Send me a message",
      name: "Your name", email: "Your email (only to reply to you)", message: "Message",
      send: "Send message", sending: "Sending…",
      errName: "Please enter your name (2–60 characters).",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please write a message (10–1000 characters).",
      success: "Thank you! Your message has been saved. I will reply by email.",
      error: "Sorry, something went wrong. Please try again later or contact me on GitHub.",
      tooMany: "Please wait a minute before sending another message.",
      privacyTitle: "Privacy statement",
      privacy1: "This website does not use analytics, ads or tracking cookies.",
      privacy2: "The language you choose is saved only in your own browser (localStorage).",
      privacy3: "Messages from the form are stored on the hosting server only so that I can reply. They are never shared and are deleted after I answer. The form uses one technical session cookie to stop spam.",
      privacy4: "The hosting provider (InfinityFree) may set its own technical cookie to protect the site from bots.",
      privacy5: "I do not publish my phone number, address, grades or personal documents."
    },
    notfound: {
      title: "Page not found",
      text: "This page does not exist or was moved.",
      back: "Go to the home page"
    }
  },

  ru: {
    person: { name: "Ваше Имя", initials: "ВИ" },
    nav: {
      home: "Главная", education: "Образование", portfolio: "Портфолио",
      activities: "Увлечения", plans: "Планы", contact: "Контакты",
      skip: "Перейти к основному содержимому", menu: "Меню", language: "Язык"
    },
    footer: {
      line: "© 2026 {name}. Личный сайт, созданный для TSIS #01 по Software Engineering, КБТУ.",
      privacy: "Политика конфиденциальности", top: "Наверх"
    },
    meta: {
      home: { title: "{name} — студентка IT в КБТУ", desc: "Личный сайт {name}, студентки 3 курса по специальности «Информационные технологии» в КБТУ (SITE)." },
      education: { title: "Образование — {name}", desc: "Образование: Школа информационных технологий и инженерии КБТУ и Dostyq School, Кызылорда." },
      portfolio: { title: "Портфолио — {name}", desc: "Пройденные предметы и проекты, включая проект Smart Campus." },
      activities: { title: "Увлечения — {name}", desc: "Хобби, женская сборная КБТУ по футзалу и важные шаги." },
      plans: { title: "Планы на будущее — {name}", desc: "Планы по учёбе и карьере." },
      contact: { title: "Контакты — {name}", desc: "Как со мной связаться и политика конфиденциальности сайта." },
      notfound: { title: "Страница не найдена — {name}", desc: "Такой страницы нет." }
    },
    home: {
      hello: "Привет, я",
      role: "Студентка 3 курса, «Информационные технологии», КБТУ",
      intro: "Я учусь в Школе информационных технологий и инженерии (SITE) Казахстанско-Британского технического университета. Меня интересуют программная инженерия и кибербезопасность, я играю за женскую команду КБТУ по футзалу и люблю изучать новые языки.",
      ctaPortfolio: "Моё портфолио", ctaContact: "Связаться со мной",
      statusTitle: "Сейчас",
      status1: "Учусь: 3 курс, информационные технологии",
      status2: "Изучаю: турецкий язык и безопасную веб-разработку",
      status3: "Играю: футзал за КБТУ",
      exploreTitle: "Что есть на сайте",
      cardEducation: "КБТУ, моя специальность и школа в Кызылорде.",
      cardPortfolio: "Пройденные предметы и проект Smart Campus.",
      cardActivities: "Музыка, футбол, языки и команда по футзалу.",
      cardPlans: "Куда я хочу расти в ближайшие годы."
    },
    education: {
      title: "Образование",
      lead: "Где я учусь сейчас и с чего начинался мой путь.",
      kbtuName: "Казахстанско-Британский технический университет (КБТУ), Алматы",
      kbtuSchool: "Школа информационных технологий и инженерии (SITE)",
      kbtuMajor: "Специальность: информационные технологии",
      kbtuStatus: "3 курс — учусь сейчас",
      kbtuText: "Программа включает программирование, программную инженерию, информационные системы и информационную безопасность. Мне нравится, что почти каждый курс сочетает теорию с практическими заданиями и командными проектами.",
      schoolName: "Dostyq School, Кызылорда",
      schoolStatus: "Среднее образование — завершено",
      schoolText: "Здесь я окончила среднюю школу, а потом переехала в Алматы, чтобы учиться в КБТУ.",
      langTitle: "Языки, которыми я пользуюсь",
      langKk: "Казахский", langRu: "Русский", langEn: "Английский", langTr: "Турецкий — изучаю"
    },
    portfolio: {
      title: "Портфолио",
      lead: "Предметы, которые я прошла, и то, что я сделала.",
      subjectsTitle: "Пройденные предметы",
      seName: "Software Engineering (Программная инженерия)",
      seText: "Жизненный цикл разработки ПО, требования, UML-моделирование, Agile-планирование и тестирование. Задания этого курса стали моим проектом Smart Campus.",
      eaName: "Enterprise Architecture (Архитектура предприятия)",
      eaText: "Как организация связывает бизнес, данные, приложения и технологии. Мы работали с фреймворками архитектуры, например TOGAF, и разбирали реальные кейсы компаний.",
      trName: "Турецкий язык",
      trText: "Грамматика турецкого языка, повседневная лексика и простые диалоги.",
      csName: "Cybersecurity (Кибербезопасность)",
      csText: "Конфиденциальность, целостность и доступность, типичные угрозы и атаки, аутентификация и базовая защита систем и сетей.",
      projectsTitle: "Проекты",
      scName: "Smart Campus",
      scTag: "Проект по курсу Software Engineering",
      scText: "Веб-приложение для бронирования аудиторий в университете: пользователь видит, какие аудитории свободны, бронирует аудиторию и управляет своими бронями. Я прошла путь от требований и дизайна до реализации шаг за шагом.",
      siteName: "Этот сайт",
      siteTag: "TSIS #01 — сделан с помощью ИИ, проверен мной",
      siteText: "Трёхъязычный личный сайт на HTML, CSS, JavaScript и небольшой PHP-форме. Я написала требования, проверила каждое предложение ИИ, протестировала сайт и опубликовала его на InfinityFree.",
      sourceLink: "Исходный код на GitHub"
    },
    activities: {
      title: "Увлечения",
      lead: "Чем я занимаюсь вне учёбы.",
      hobbiesTitle: "Хобби",
      musicName: "Музыка", musicText: "Музыка помогает мне сосредоточиться во время учёбы и отдохнуть после длинного дня.",
      footballName: "Футбол", footballText: "Я люблю играть в футбол — он держит меня в форме и учит командной работе.",
      langsName: "Новые языки", langsText: "Мне нравится изучать языки. После казахского, русского и английского сейчас я учу турецкий.",
      extraTitle: "Внеучебная деятельность",
      futsalName: "Женская сборная КБТУ по футзалу",
      futsalText: "Я играю в женской команде нашего университета по футзалу. Тренировки и игры научили меня дисциплине, общению и умению поддерживать друг друга.",
      milestonesTitle: "Важные шаги",
      milestonesNote: "Здесь я показываю реальные шаги, а не придуманные награды.",
      m1: "Дошла до 3 курса программы «Информационные технологии» в КБТУ",
      m2: "Вошла в женскую команду КБТУ по футзалу",
      m3: "Сделала проект Smart Campus на курсе Software Engineering",
      m4: "Запустила этот сайт на трёх языках"
    },
    plans: {
      title: "Планы на будущее",
      lead: "Куда я хочу расти.",
      shortTitle: "Ближайшие 1–2 года",
      short1: "Окончить бакалавриат по информационным технологиям с сильными проектами в портфолио.",
      short2: "Глубже изучить программную инженерию и кибербезопасность — как создавать системы, которые одновременно полезны и безопасны.",
      short3: "Пройти первую стажировку в IT-компании и увидеть, как настоящие команды создают продукты.",
      longTitle: "В долгосрочной перспективе",
      long1: "Стать инженером-программистом, который создаёт безопасные и удобные продукты.",
      long2: "Рассмотреть магистратуру, возможно за рубежом, чтобы расти профессионально и увидеть, как преподают технологии в других странах.",
      long3: "Продолжать изучать языки — сейчас турецкий, а дальше и другие.",
      quote: "Я хочу, чтобы технологии делали повседневную жизнь людей вокруг меня проще. Smart Campus стал моим первым маленьким шагом в эту сторону."
    },
    contact: {
      title: "Контакты",
      lead: "Связаться со мной лучше всего через GitHub или форму ниже. Я не публикую номер телефона и домашний адрес.",
      githubTitle: "GitHub", githubText: "Мои проекты и код.",
      formTitle: "Написать мне",
      name: "Ваше имя", email: "Ваш email (только чтобы ответить вам)", message: "Сообщение",
      send: "Отправить", sending: "Отправка…",
      errName: "Введите имя (от 2 до 60 символов).",
      errEmail: "Введите корректный адрес электронной почты.",
      errMessage: "Напишите сообщение (от 10 до 1000 символов).",
      success: "Спасибо! Ваше сообщение сохранено. Я отвечу вам по email.",
      error: "Извините, что-то пошло не так. Попробуйте позже или напишите мне на GitHub.",
      tooMany: "Пожалуйста, подождите минуту перед следующим сообщением.",
      privacyTitle: "Политика конфиденциальности",
      privacy1: "Этот сайт не использует аналитику, рекламу и отслеживающие cookie.",
      privacy2: "Выбранный язык сохраняется только в вашем браузере (localStorage).",
      privacy3: "Сообщения из формы хранятся на сервере хостинга только для того, чтобы я могла ответить. Я никому их не передаю и удаляю после ответа. Форма использует один технический cookie сессии для защиты от спама.",
      privacy4: "Хостинг-провайдер (InfinityFree) может устанавливать свой технический cookie для защиты сайта от ботов.",
      privacy5: "Я не публикую номер телефона, адрес, оценки и личные документы."
    },
    notfound: {
      title: "Страница не найдена",
      text: "Такой страницы нет или она была перемещена.",
      back: "На главную"
    }
  },

  kk: {
    person: { name: "Есіміңіз", initials: "ЕС" },
    nav: {
      home: "Басты бет", education: "Білім", portfolio: "Портфолио",
      activities: "Қызығушылықтар", plans: "Жоспарлар", contact: "Байланыс",
      skip: "Негізгі мазмұнға өту", menu: "Мәзір", language: "Тіл"
    },
    footer: {
      line: "© 2026 {name}. Жеке сайт ҚБТУ-дағы Software Engineering пәнінің TSIS #01 тапсырмасы үшін жасалды.",
      privacy: "Құпиялылық саясаты", top: "Жоғарыға"
    },
    meta: {
      home: { title: "{name} — ҚБТУ-дағы IT студенті", desc: "{name} — ҚБТУ (SITE), «Ақпараттық технологиялар» мамандығының 3-курс студентінің жеке сайты." },
      education: { title: "Білім — {name}", desc: "Білімім: ҚБТУ Ақпараттық технологиялар және инженерия мектебі және Қызылордадағы Dostyq School." },
      portfolio: { title: "Портфолио — {name}", desc: "Өткен пәндер мен жобалар, соның ішінде Smart Campus жобасы." },
      activities: { title: "Қызығушылықтар — {name}", desc: "Хоббилер, ҚБТУ-дың әйелдер футзал командасы және маңызды қадамдар." },
      plans: { title: "Болашақ жоспарлар — {name}", desc: "Оқу мен мансапқа қатысты жоспарлар." },
      contact: { title: "Байланыс — {name}", desc: "Менімен қалай байланысуға болады және сайттың құпиялылық саясаты." },
      notfound: { title: "Бет табылмады — {name}", desc: "Мұндай бет жоқ." }
    },
    home: {
      hello: "Сәлем, мен",
      role: "ҚБТУ, «Ақпараттық технологиялар» мамандығының 3-курс студентімін",
      intro: "Мен Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде (SITE) оқимын. Бағдарламалық инженерия мен киберқауіпсіздікке қызығамын, ҚБТУ-дың әйелдер футзал командасында ойнаймын және жаңа тілдерді үйренгенді жақсы көремін.",
      ctaPortfolio: "Портфолиомды қарау", ctaContact: "Маған жазу",
      statusTitle: "Қазір",
      status1: "Оқимын: 3-курс, ақпараттық технологиялар",
      status2: "Үйреніп жүрмін: түрік тілі және қауіпсіз веб-әзірлеу",
      status3: "Ойнаймын: ҚБТУ атынан футзал",
      exploreTitle: "Сайтта не бар",
      cardEducation: "ҚБТУ, мамандығым және Қызылордадағы мектебім.",
      cardPortfolio: "Өткен пәндер және Smart Campus жобасы.",
      cardActivities: "Музыка, футбол, тілдер және футзал командасы.",
      cardPlans: "Алдағы жылдары қай бағытта дамығым келеді."
    },
    education: {
      title: "Білім",
      lead: "Қазір қайда оқимын және жолым неден басталды.",
      kbtuName: "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
      kbtuSchool: "Ақпараттық технологиялар және инженерия мектебі (SITE)",
      kbtuMajor: "Мамандығы: ақпараттық технологиялар",
      kbtuStatus: "3-курс — қазір оқып жатырмын",
      kbtuText: "Бағдарламаға бағдарламалау, бағдарламалық инженерия, ақпараттық жүйелер және ақпараттық қауіпсіздік кіреді. Көп пәнде теория практикалық тапсырмалармен және топтық жобалармен ұштасатыны маған ұнайды.",
      schoolName: "Dostyq School, Қызылорда",
      schoolStatus: "Орта білім — аяқталды",
      schoolText: "Орта мектепті осында бітіріп, кейін ҚБТУ-да оқу үшін Алматыға көштім.",
      langTitle: "Мен қолданатын тілдер",
      langKk: "Қазақ тілі", langRu: "Орыс тілі", langEn: "Ағылшын тілі", langTr: "Түрік тілі — үйреніп жүрмін"
    },
    portfolio: {
      title: "Портфолио",
      lead: "Мен өткен пәндер және жасаған жұмыстарым.",
      subjectsTitle: "Өткен пәндер",
      seName: "Software Engineering (Бағдарламалық инженерия)",
      seText: "Бағдарламалық қамтамасыз етуді әзірлеудің өмірлік циклі, талаптар, UML модельдеу, Agile жоспарлау және тестілеу. Осы пәннің тапсырмалары менің Smart Campus жобама айналды.",
      eaName: "Enterprise Architecture (Кәсіпорын архитектурасы)",
      eaText: "Ұйым өз бизнесін, деректерін, қосымшаларын және технологияларын қалай байланыстырады. TOGAF сияқты архитектуралық фреймворктармен жұмыс істеп, нақты компаниялардың кейстерін талдадық.",
      trName: "Түрік тілі",
      trText: "Түрік тілінің грамматикасы, күнделікті сөздік қор және қарапайым диалогтар.",
      csName: "Cybersecurity (Киберқауіпсіздік)",
      csText: "Құпиялылық, тұтастық және қолжетімділік, жиі кездесетін қауіптер мен шабуылдар, аутентификация және жүйелер мен желілерді қорғаудың негіздері.",
      projectsTitle: "Жобалар",
      scName: "Smart Campus",
      scTag: "Software Engineering пәні бойынша жоба",
      scText: "Университеттегі аудиторияларды брондауға арналған веб-қосымша: пайдаланушы қай аудитория бос екенін көріп, оны брондай алады және өз брондарын басқарады. Талаптардан бастап дизайн мен іске асыруға дейін қадам-қадаммен өттім.",
      siteName: "Осы сайт",
      siteTag: "TSIS #01 — ЖИ көмегімен жасалды, мен тексердім",
      siteText: "HTML, CSS, JavaScript және шағын PHP формасымен жасалған үш тілді жеке сайт. Талаптарды өзім жаздым, ЖИ-дің әр ұсынысын тексердім, сайтты тестілеп, InfinityFree-ге жарияладым.",
      sourceLink: "GitHub-тағы бастапқы код"
    },
    activities: {
      title: "Қызығушылықтар",
      lead: "Оқудан тыс уақытта немен айналысамын.",
      hobbiesTitle: "Хоббилер",
      musicName: "Музыка", musicText: "Музыка оқып отырғанда зейінімді жинауға және ұзақ күннен кейін демалуға көмектеседі.",
      footballName: "Футбол", footballText: "Футбол ойнағанды жақсы көремін — ол мені сергек ұстайды және командамен жұмыс істеуге үйретеді.",
      langsName: "Жаңа тілдер", langsText: "Тіл үйренген ұнайды. Қазақ, орыс және ағылшын тілдерінен кейін қазір түрік тілін үйреніп жүрмін.",
      extraTitle: "Оқудан тыс белсенділік",
      futsalName: "ҚБТУ-дың әйелдер футзал командасы",
      futsalText: "Университетіміздің әйелдер футзал командасында ойнаймын. Жаттығулар мен ойындар мені тәртіпке, қарым-қатынасқа және бір-бірімізді қолдауға үйретті.",
      milestonesTitle: "Маңызды қадамдар",
      milestonesNote: "Мұнда ойдан шығарылған марапаттарды емес, нақты қадамдарымды көрсетемін.",
      m1: "ҚБТУ-дағы «Ақпараттық технологиялар» бағдарламасының 3-курсына жеттім",
      m2: "ҚБТУ-дың әйелдер футзал командасына қосылдым",
      m3: "Software Engineering пәнінде Smart Campus жобасын жасадым",
      m4: "Осы сайтты үш тілде іске қостым"
    },
    plans: {
      title: "Болашақ жоспарлар",
      lead: "Қай бағытта дамығым келеді.",
      shortTitle: "Алдағы 1–2 жыл",
      short1: "Ақпараттық технологиялар бойынша бакалавриатты портфолиодағы мықты жобалармен бітіру.",
      short2: "Бағдарламалық инженерия мен киберқауіпсіздікті тереңірек үйрену — әрі пайдалы, әрі қауіпсіз жүйелерді қалай құруға болатынын білу.",
      short3: "IT компаниясында алғашқы тағылымдамадан өтіп, нақты командалар өнімді қалай жасайтынын көру.",
      longTitle: "Ұзақ мерзімді жоспар",
      long1: "Қауіпсіз әрі ыңғайлы өнімдер жасайтын бағдарламалық инженер болу.",
      long2: "Кәсіби тұрғыда өсу және басқа елдерде технологияның қалай оқытылатынын көру үшін магистратураны, мүмкін шетелде, қарастыру.",
      long3: "Тіл үйренуді жалғастыру — қазір түрік тілі, кейін басқа тілдер.",
      quote: "Технология айналамдағы адамдардың күнделікті өмірін жеңілдетсе деймін. Smart Campus — осы бағыттағы алғашқы кішкентай қадамым."
    },
    contact: {
      title: "Байланыс",
      lead: "Маған GitHub арқылы немесе төмендегі форма арқылы жазған дұрыс. Телефон нөмірім мен үй мекенжайымды жарияламаймын.",
      githubTitle: "GitHub", githubText: "Менің жобаларым мен кодым.",
      formTitle: "Маған хат жазу",
      name: "Атыңыз", email: "Email-ыңыз (тек сізге жауап беру үшін)", message: "Хабарлама",
      send: "Жіберу", sending: "Жіберіліп жатыр…",
      errName: "Атыңызды енгізіңіз (2–60 таңба).",
      errEmail: "Дұрыс email мекенжайын енгізіңіз.",
      errMessage: "Хабарлама жазыңыз (10–1000 таңба).",
      success: "Рақмет! Хабарламаңыз сақталды. Сізге email арқылы жауап беремін.",
      error: "Кешіріңіз, бірдеңе дұрыс болмады. Кейінірек қайталап көріңіз немесе маған GitHub арқылы жазыңыз.",
      tooMany: "Келесі хабарламаны жібермес бұрын бір минут күтіңіз.",
      privacyTitle: "Құпиялылық саясаты",
      privacy1: "Бұл сайт аналитиканы, жарнаманы және бақылау cookie файлдарын қолданбайды.",
      privacy2: "Сіз таңдаған тіл тек өз браузеріңізде (localStorage) сақталады.",
      privacy3: "Формадан келген хабарламалар маған жауап беру үшін ғана хостинг серверінде сақталады. Оларды ешкімге бермеймін және жауап бергеннен кейін өшіремін. Форма спамнан қорғау үшін бір техникалық сессия cookie файлын қолданады.",
      privacy4: "Хостинг провайдері (InfinityFree) сайтты боттардан қорғау үшін өзінің техникалық cookie файлын орната алады.",
      privacy5: "Телефон нөмірімді, мекенжайымды, бағаларымды және жеке құжаттарымды жарияламаймын."
    },
    notfound: {
      title: "Бет табылмады",
      text: "Мұндай бет жоқ немесе басқа жерге көшірілген.",
      back: "Басты бетке өту"
    }
  }
};
