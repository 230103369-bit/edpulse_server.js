# EdPulse Backend Server

Node.js backend server for EdPulse mobile learning platform.

## 🚀 Features

- RESTful API для мобильного приложения
- Аутентификация пользователей
- Управление курсами и видео
- HLS видео стриминг
- JSON база данных для хранения курсов

## 📋 Требования

- Node.js 14+
- npm или yarn

## 🛠 Установка

```bash
# Клонировать репозиторий
git clone https://github.com/230103369-bit/edpulse_server.js.git
cd edpulse_server.js

# Установить зависимости
npm install

# Запустить сервер
node server.js
```

Сервер запустится на `http://localhost:3000`

## 📁 Структура проекта

```
flutter_course_server/
├── server.js           # Основной файл сервера
├── courses.json        # База данных курсов
├── hls/               # HLS видео файлы
├── uploads/           # Загруженные изображения
└── videos/            # Исходные MP4 видео
```

## 🔌 API Endpoints

### Аутентификация
- `POST /api/login` - Вход пользователя
- `POST /api/register` - Регистрация

### Курсы
- `GET /api/courses` - Получить все курсы
- `GET /api/courses/:id` - Получить курс по ID

### Видео
- `GET /hls/:videoName/playlist.m3u8` - HLS плейлист
- `GET /videos/:filename` - MP4 видео
- `GET /uploads/:filename` - Изображения курсов

## 🎥 Конвертация видео в HLS

```bash
# Установить FFmpeg
brew install ffmpeg  # macOS
# или
sudo apt install ffmpeg  # Linux

# Конвертировать MP4 в HLS
ffmpeg -i videos/input.mp4 \
  -codec: copy \
  -start_number 0 \
  -hls_time 10 \
  -hls_list_size 0 \
  -f hls \
  hls/video_name/playlist.m3u8
```

## 🔧 Настройка

Для подключения мобильного приложения:

1. Узнай свой локальный IP:
```bash
# macOS/Linux
ifconfig | grep "inet "
```

2. Обнови `serverIp` в мобильном приложении (`lib/config.dart`):
```dart
static const String serverIp = 'YOUR_IP_HERE';
```

3. Убедись что устройство и сервер в одной сети Wi-Fi

## 📱 Связь с мобильным приложением

Этот сервер работает вместе с Flutter приложением:
- Frontend: https://github.com/230103369-bit/edpulse

## 👨‍💻 Автор

Alisher Kudaibergen - 230103369@sdu.edu.kz

## 📄 Лицензия

Этот проект создан для Capstone Project в SDU.
