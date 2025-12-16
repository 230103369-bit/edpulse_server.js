const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;


const SERVER_IP = '172.20.10.7';
const BASE_URL = `http://${SERVER_IP}:${PORT}`;

app.use(cors());
app.use(bodyParser.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/videos', express.static(path.join(__dirname, 'videos')));

app.use('/hls', express.static(path.join(__dirname, 'hls'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.m3u8')) {
      res.setHeader('Content-Type', 'application/vnd.apple.mpegurl');
    } else if (filePath.endsWith('.ts')) {
      res.setHeader('Content-Type', 'video/mp2t');
    }
  }
}));

const users = [
  { username: 'aminasdude@sdu.edu.kz', password: '123', token: 'abcd1234' }
];


app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ token: user.token });
  } else {
    res.status(401).json({ error: 'Неверный логин или пароль' });
  }
});

app.get('/courses', (req, res) => {
  const courses = [
    {
      id: "1",
      title: "Основы программирования",
      description: "Курс с примерами и видео для новичков. Изучите ООП, классы, наследование и паттерны проектирования.",
      imageUrl: `${BASE_URL}/uploads/course_1.jpg`,
      rating: 4.8,
      studentCount: 120,
      lessons: [
        { title: "Введение в ООП", videoUrl: `${BASE_URL}/hls/oop_lesson1/playlist.m3u8` },
        { title: "Классы и объекты", videoUrl: `${BASE_URL}/hls/oop_lesson2/playlist.m3u8` },
        { title: "Инкапсуляция", videoUrl: `${BASE_URL}/hls/oop_lesson3/playlist.m3u8` },
        { title: "Наследование", videoUrl: `${BASE_URL}/hls/oop_lesson4/playlist.m3u8` },
        { title: "Полиморфизм", videoUrl: `${BASE_URL}/hls/oop_lesson5/playlist.m3u8` },
        { title: "Принципы SOLID", videoUrl: `${BASE_URL}/hls/oop_lesson6/playlist.m3u8` },
        { title: "Паттерны проектирования", videoUrl: `${BASE_URL}/hls/oop_lesson7/playlist.m3u8` }
      ],
      videos: [
        `${BASE_URL}/hls/oop_lesson1/playlist.m3u8`,
        `${BASE_URL}/hls/oop_lesson2/playlist.m3u8`,
        `${BASE_URL}/hls/oop_lesson3/playlist.m3u8`,
        `${BASE_URL}/hls/oop_lesson4/playlist.m3u8`,
        `${BASE_URL}/hls/oop_lesson5/playlist.m3u8`,
        `${BASE_URL}/hls/oop_lesson6/playlist.m3u8`,
        `${BASE_URL}/hls/oop_lesson7/playlist.m3u8`
      ],
      reviews: [
        { userName: "Алишер", text: "Отличный курс! Наконец-то понял что такое ООП и как правильно писать код.", rating: 5.0, date: new Date('2024-12-01'), profileImageUrl: `profil1.jpeg` },
        { userName: "Айгерим", text: "Очень понятно объясняют, даже для новичка. Рекомендую всем!", rating: 5.0, date: new Date('2024-11-28'), profileImageUrl: `profil2.jpeg` },
        { userName: "Данияр", text: "Хороший курс, но хотелось бы больше практических примеров.", rating: 4.0, date: new Date('2024-11-25'), profileImageUrl: `profil4.jpeg` },
        { userName: "Мадина", text: "Прошла курс за неделю, теперь уверенно пишу на Python!", rating: 5.0, date: new Date('2024-11-20'), profileImageUrl: `profil3.jpeg` },
        { userName: "Арман", text: "Паттерны проектирования - это то, что мне было нужно. Спасибо!", rating: 4.5, date: new Date('2024-11-15'), profileImageUrl: `profil5.jpeg` }
      ]
    },
    {
      id: "2",
      title: "Основы финансовой грамотности",
      description: "Научись управлять своими финансами, создавать бюджет, копить и инвестировать с умом.",
      imageUrl: `${BASE_URL}/uploads/course_2.webp`,
      rating: 5.0,
      studentCount: 85,
      lessons: [
        { title: "Основы личных финансов", videoUrl: `${BASE_URL}/hls/finance_lesson1/playlist.m3u8` },
        { title: "Бюджетирование", videoUrl: `${BASE_URL}/hls/finance_lesson2/playlist.m3u8` },
        { title: "Сбережения и вклады", videoUrl: `${BASE_URL}/hls/finance_lesson3/playlist.m3u8` },
        { title: "Кредиты и долги", videoUrl: `${BASE_URL}/hls/finance_lesson4/playlist.m3u8` },
        { title: "Основы инвестирования", videoUrl: `${BASE_URL}/hls/finance_lesson5/playlist.m3u8` },
        { title: "Финансовые цели", videoUrl: `${BASE_URL}/hls/finance_lesson6/playlist.m3u8` }
      ],
      videos: [
        `${BASE_URL}/hls/finance_lesson1/playlist.m3u8`,
        `${BASE_URL}/hls/finance_lesson2/playlist.m3u8`,
        `${BASE_URL}/hls/finance_lesson3/playlist.m3u8`,
        `${BASE_URL}/hls/finance_lesson4/playlist.m3u8`,
        `${BASE_URL}/hls/finance_lesson5/playlist.m3u8`,
        `${BASE_URL}/hls/finance_lesson6/playlist.m3u8`
      ],
      reviews: [
        { userName: "Марлен", text: "Очень полезный курс! Теперь веду бюджет и откладываю 20% зарплаты.", rating: 5.0, date: new Date('2024-12-05'), profileImageUrl: `profil6.jpeg` },
        { userName: "Камила", text: "Наконец-то разобралась с инвестициями. Уже открыла брокерский счёт!", rating: 5.0, date: new Date('2024-12-02'), profileImageUrl: `profil2.jpeg` },
        { userName: "Нурлан", text: "Курс помог закрыть все кредиты по методу снежного кома. Рекомендую!", rating: 5.0, date: new Date('2024-11-30'), profileImageUrl: `profil5.jpeg` },
        { userName: "Асель", text: "Простым языком о сложных вещах. Теперь понимаю куда уходят деньги.", rating: 4.5, date: new Date('2024-11-27'), profileImageUrl: `profil3.jpeg` },
        { userName: "Бауыржан", text: "Хороший курс для начинающих. Узнал много нового о финансах.", rating: 4.0, date: new Date('2024-11-22'), profileImageUrl: `profil4.jpeg` },
        { userName: "Алишер", text: "Правило 50/30/20 изменило мою жизнь! Спасибо за курс.", rating: 5.0, date: new Date('2024-11-18'), profileImageUrl: `profil1.jpeg` }
      ]
    },
    {
      id: "3",
      title: "Основы Excel",
      description: "Научись работать с таблицами, формулами и диаграммами в Microsoft Excel с нуля.",
      imageUrl: `${BASE_URL}/uploads/course_excel.jpg`,
      rating: 4.9,
      studentCount: 95,
      lessons: [
        { title: "Знакомство с Excel", videoUrl: `${BASE_URL}/hls/excel_lesson1/playlist.m3u8` },
        { title: "Ввод и форматирование", videoUrl: `${BASE_URL}/hls/excel_lesson2/playlist.m3u8` },
        { title: "Основные формулы", videoUrl: `${BASE_URL}/hls/excel_lesson3/playlist.m3u8` },
        { title: "Работа с данными", videoUrl: `${BASE_URL}/hls/excel_lesson4/playlist.m3u8` },
        { title: "Диаграммы и графики", videoUrl: `${BASE_URL}/hls/excel_lesson5/playlist.m3u8` },
        { title: "Полезные функции", videoUrl: `${BASE_URL}/hls/excel_lesson6/playlist.m3u8` }
      ],
      videos: [
        `${BASE_URL}/hls/excel_lesson1/playlist.m3u8`,
        `${BASE_URL}/hls/excel_lesson2/playlist.m3u8`,
        `${BASE_URL}/hls/excel_lesson3/playlist.m3u8`,
        `${BASE_URL}/hls/excel_lesson4/playlist.m3u8`,
        `${BASE_URL}/hls/excel_lesson5/playlist.m3u8`,
        `${BASE_URL}/hls/excel_lesson6/playlist.m3u8`
      ],
      reviews: [
        { userName: "Айгерим", text: "Теперь Excel - мой лучший друг! Делаю отчёты за 10 минут вместо часа.", rating: 5.0, date: new Date('2024-12-08'), profileImageUrl: `profil2.jpeg` },
        { userName: "Ерлан", text: "Функция ВПР - это магия! Раньше искал данные вручную, теперь всё автоматически.", rating: 5.0, date: new Date('2024-12-04'), profileImageUrl: `profil6.jpeg` },
        { userName: "Динара", text: "Отличный курс для офисных работников. Диаграммы получаются красивые!", rating: 4.5, date: new Date('2024-12-01'), profileImageUrl: `profil3.jpeg` },
        { userName: "Тимур", text: "Базовые формулы объяснили очень понятно. Теперь сам учу коллег.", rating: 5.0, date: new Date('2024-11-28'), profileImageUrl: `profil1.jpeg` },
        { userName: "Жанна", text: "Курс супер! Особенно понравился урок про фильтры и сортировку.", rating: 4.5, date: new Date('2024-11-24'), profileImageUrl: `profil2.jpeg` },
        { userName: "Серик", text: "Хороший старт для изучения Excel. Жду продвинутый курс!", rating: 4.0, date: new Date('2024-11-20'), profileImageUrl: `profil5.jpeg` }
      ]
    }
  ];
  res.json(courses);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at ${BASE_URL}`);
});