const About = () => {
  const technologies = [
    { name: 'React', icon: '⚛️', description: 'Библиотека для пользовательских интерфейсов' },
    { name: 'Vite', icon: '⚡', description: 'Современный сборщик проекта' },
    { name: 'TailwindCSS', icon: '🎨', description: 'Утилитарный CSS-фреймворк' },
    { name: 'React Router', icon: '🔄', description: 'Навигация и роутинг' },
    { name: 'Recharts', icon: '📊', description: 'Библиотека для графиков' },
    { name: 'OpenWeather API', icon: '🌤️', description: 'Данные о погоде' },
  ];

  const features = [
    'Текущая погода по геолокации',
    'Поиск погоды в любом городе',
    '5-дневный прогноз',
    'Почасовой прогноз на 48 часов',
    '10-дневный прогноз',
    'Астрономические данные',
    'Сравнение городов',
    'Избранные города',
    'Тёмная тема',
    'PWA поддержка',
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        О проекте SkyTracker
      </h1>

      {/* Описание */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-6xl">🌤️</span>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              SkyTracker
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Современный прогноз погоды
            </p>
          </div>
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          SkyTracker - это многофункциональное веб-приложение для отслеживания погоды, 
          созданное с использованием современных веб-технологий. Проект демонстрирует 
          возможности React, Vite и TailwindCSS в сочетании с OpenWeather API для 
          предоставления точных и актуальных данных о погоде.
        </p>
      </div>

      {/* Технологии */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          Используемые технологии
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <span className="text-2xl">{tech.icon}</span>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {tech.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Возможности */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          Возможности
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 text-gray-700 dark:text-gray-300"
            >
              <span className="text-green-500">✓</span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Контакты */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          Контакты
        </h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">📧</span>
            <a
              href="mailto:info@skytracker.com"
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400"
            >
              info@skytracker.com
            </a>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">💻</span>
            <a
              href="https://github.com/skytracker"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* API Информация */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300 mb-2">
          📡 Данные предоставлены
        </h3>
        <p className="text-blue-700 dark:text-blue-400">
          OpenWeather One Call API 3.0 - бесплатный тариф (1000 запросов в день)
        </p>
      </div>
    </div>
  );
};

export default About;