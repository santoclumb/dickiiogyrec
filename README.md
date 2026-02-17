# EduFlow — Портал онлайн-курсов
React-приложение: 6 страниц, аутентификация, LocalStorage, маршрутизация.

## Запуск
npm install
npm start

## Структура
src/
├── components/
│   ├── Navbar.js       — шапка с навигацией
│   ├── Footer.js       — подвал
│   └── CourseCard.js   — карточка курса (переиспользуемый)
├── context/
│   └── AuthContext.js  — глобальное состояние (вход/выход/регистрация)
├── pages/
│   ├── HomePage.js     — главная
│   ├── CoursesPage.js  — каталог с поиском и фильтром
│   ├── BlogPage.js     — блог с поиском и лайками
│   ├── LoginPage.js    — вход
│   ├── RegisterPage.js — регистрация
│   └── ProfilePage.js  — личный кабинет (защищённая страница)
├── data.js             — данные курсов и статей
├── App.js              — маршруты + PrivateRoute
└── index.js            — точка входа

## Что реализовано
- **6 страниц** — Home, Courses, Blog, Login, Register, Profile
- **Аутентификация** — регистрация и вход через LocalStorage
- **PrivateRoute** — /profile недоступен без входа
- **Сессия** — сохраняется при перезагрузке страницы
- **useState / useEffect / useContext** — во всех страницах
- **Поиск** — на странице курсов и блога
- **Фильтр** — по категориям на странице курсов
- **Лайки** — сохраняются в LocalStorage
- **Адаптивность** — desktop + mobile
- **Навигация** — React Router v6, активные ссылки
