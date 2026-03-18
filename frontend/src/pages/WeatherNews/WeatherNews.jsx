import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useThemeContext } from '../../context/ThemeContext';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

// Статические новости для демо
const newsData = [
  {
    id: 1,
    title: 'Аномальная жара ожидается в Европе',
    description: 'Синоптики прогнозируют повышение температуры до рекордных значений в ближайшие дни.',
    date: '2024-03-18',
    source: 'Гидрометцентр',
    category: 'Прогноз',
    icon: '🔥',
    image: 'https://images.unsplash.com/photo-1561484930-998b6a7b22e8?w=400&h=200&fit=crop'
  },
  {
    id: 2,
    title: 'Ураган "Эмили" приближается к побережью',
    description: 'Жителям прибрежных районов рекомендуется соблюдать меры предосторожности.',
    date: '2024-03-17',
    source: 'BBC Weather',
    category: 'Штормовое предупреждение',
    icon: '🌪️',
    image: 'https://images.unsplash.com/photo-1611928482473-7b27d24eab80?w=400&h=200&fit=crop'
  },
  {
    id: 3,
    title: 'Изменение климата: новый отчет ученых',
    description: 'Опубликован доклад о влиянии климатических изменений на сельское хозяйство.',
    date: '2024-03-16',
    source: 'Nature',
    category: 'Наука',
    icon: '🌍',
    image: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=400&h=200&fit=crop'
  },
  {
    id: 4,
    title: 'Северное сияние будет видно в средних широтах',
    description: 'Из-за мощной солнечной активности ожидается редкое атмосферное явление.',
    date: '2024-03-15',
    source: 'Space Weather',
    category: 'Космос',
    icon: '✨',
    image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=400&h=200&fit=crop'
  },
  {
    id: 5,
    title: 'Рекордное количество осадков в Азии',
    description: 'Сезон дождей принес небывалое количество влаги в регион.',
    date: '2024-03-14',
    source: 'Reuters',
    category: 'События',
    icon: '☔',
    image: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=400&h=200&fit=crop'
  },
  {
    id: 6,
    title: 'Запуск нового метеоспутника',
    description: 'На орбиту выведен спутник для точного прогнозирования погоды.',
    date: '2024-03-13',
    source: 'NASA',
    category: 'Технологии',
    icon: '🛰️',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=200&fit=crop'
  },
];

const WeatherNews = () => {
  const { theme } = useThemeContext();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      setNews(newsData);
      setLoading(false);
    }, 1000);
  }, []);

  const categories = ['Все', ...new Set(newsData.map(n => n.category))];

  const filteredNews = news.filter(item => {
    const matchesCategory = selectedCategory === 'Все' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return <LoadingSpinner />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        Новости погоды
      </h1>

      {/* Фильтры */}
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Поиск */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Поиск новостей..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Категории */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Новости */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            {/* Изображение */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 px-3 py-1 rounded-full text-sm font-semibold">
                {item.icon} {item.category}
              </div>
            </div>

            {/* Контент */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {item.source}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(item.date).toLocaleDateString('ru-RU')}
                </span>
              </div>

              <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white line-clamp-2">
                {item.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                {item.description}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Читать далее
              </motion.button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Если нет новостей */}
      {filteredNews.length === 0 && (
        <div className="text-center py-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
          <span className="text-6xl block mb-4">📰</span>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
            Новости не найдены
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Попробуйте изменить параметры поиска
          </p>
        </div>
      )}

      {/* RSS подписка */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-xl p-6 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <span className="text-4xl">📡</span>
            <div>
              <h3 className="text-xl font-semibold">Подпишитесь на новости</h3>
              <p className="text-white/80">Получайте свежие новости первыми</p>
            </div>
          </div>
          <button className="px-6 py-3 bg-white text-blue-500 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Подписаться на RSS
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherNews;