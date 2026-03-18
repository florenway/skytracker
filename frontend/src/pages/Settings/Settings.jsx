import { useState, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const [unit, setUnit] = useState('celsius');
  const [language, setLanguage] = useState('ru');
  const [notifications, setNotifications] = useState(false);

  // Загрузка настроек из localStorage
  useEffect(() => {
    const savedUnit = localStorage.getItem('weatherUnit');
    const savedLanguage = localStorage.getItem('weatherLanguage');
    const savedNotifications = localStorage.getItem('weatherNotifications');

    if (savedUnit) setUnit(savedUnit);
    if (savedLanguage) setLanguage(savedLanguage);
    if (savedNotifications) setNotifications(savedNotifications === 'true');
  }, []);

  // Сохранение настроек
  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    localStorage.setItem('weatherUnit', newUnit);
    // Можно добавить событие для обновления в других компонентах
    window.dispatchEvent(new Event('unitChange'));
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('weatherLanguage', newLanguage);
  };

  const handleNotificationsChange = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    localStorage.setItem('weatherNotifications', newValue);
    
    if (newValue && 'Notification' in window) {
      Notification.requestPermission();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        Настройки
      </h1>

      {/* Единицы измерения */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Единицы измерения
        </h2>
        <div className="flex space-x-4">
          <button
            onClick={() => handleUnitChange('celsius')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              unit === 'celsius'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="text-lg mb-1">🌡️ Цельсий (°C)</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Метрическая система
            </div>
          </button>
          <button
            onClick={() => handleUnitChange('fahrenheit')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              unit === 'fahrenheit'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="text-lg mb-1">🌡️ Фаренгейт (°F)</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Имперская система
            </div>
          </button>
        </div>
      </div>

      {/* Тема */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Тема оформления
        </h2>
        <div className="flex space-x-4">
          <button
            onClick={() => theme === 'dark' && toggleTheme()}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              theme === 'light'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="text-lg mb-1">☀️ Светлая</div>
          </button>
          <button
            onClick={() => theme === 'light' && toggleTheme()}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              theme === 'dark'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="text-lg mb-1">🌙 Тёмная</div>
          </button>
        </div>
      </div>

      {/* Язык */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Язык
        </h2>
        <div className="flex space-x-4">
          <button
            onClick={() => handleLanguageChange('ru')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              language === 'ru'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="text-lg mb-1">🇷🇺 Русский</div>
          </button>
          <button
            onClick={() => handleLanguageChange('en')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              language === 'en'
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="text-lg mb-1">🇬🇧 English</div>
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          * Полная локализация в разработке
        </p>
      </div>

      {/* Уведомления */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Уведомления
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-700 dark:text-gray-300">
              Получать уведомления о смене погоды
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Для работы требуется разрешение
            </p>
          </div>
          <button
            onClick={handleNotificationsChange}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              notifications ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* О приложении */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Информация
        </h2>
        <div className="space-y-2 text-gray-600 dark:text-gray-400">
          <p>Версия: 1.0.0</p>
          <p>Последнее обновление: Март 2024</p>
          <p>API: OpenWeather One Call 3.0</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;