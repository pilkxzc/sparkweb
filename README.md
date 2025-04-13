# Spark - Мобільний сайт для знайомств

Spark — це мобільний сайт-застосунок для знайомств нового покоління. Його головна особливість — відсутність вбудованих чатів. Замість цього користувачі можуть додавати одне одного в Telegram та продовжувати спілкування там.

## Особливості

- Проста авторизація через Telegram username
- Свайп-інтерфейс для перегляду профілів
- Взаємні лайки та матчі
- Інтеграція з Telegram для спілкування
- Мобільна адаптація (PWA)
- Сучасний дизайн

## Технічний стек

- React
- Firebase (Authentication, Firestore, Storage)
- Tailwind CSS
- Framer Motion

## Встановлення

1. Клонуйте репозиторій:
```bash
git clone https://github.com/yourusername/spark.git
cd spark
```

2. Встановіть залежності:
```bash
npm install
```

3. Створіть файл `.env` з наступними змінними:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. Запустіть проект:
```bash
npm run dev
```

## Налаштування Firebase

1. Створіть проект у Firebase Console
2. Увімкніть Authentication з підтримкою Email/Password
3. Створіть Firestore базу даних
4. Налаштуйте Storage для зберігання фото
5. Додайте правила безпеки для Firestore та Storage

## Структура проекту

```
src/
  ├── components/     # React компоненти
  ├── contexts/       # React контексти
  ├── pages/          # Сторінки додатку
  ├── firebase.js     # Конфігурація Firebase
  ├── App.jsx         # Головний компонент
  └── main.jsx        # Точка входу
```

## Ліцензія

MIT 