import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home/Home';
import Layout from './components/Layout/Layout';
import HourlyForecast from './pages/HourlyForecast/HourlyForecast';
import DailyForecast from './pages/DailyForecast/DailyForecast';
import CompareCities from './pages/CompareCities/CompareCities';
import Favorites from './pages/Favorites/Favorites';
import WeatherNews from './pages/WeatherNews/WeatherNews';
import Settings from './pages/Settings/Settings';
import About from './pages/About/About.jsx';

function App() {
  return (
    <Router>
      <Layout>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
              backdropFilter: 'blur(10px)',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hourly" element={<HourlyForecast />} />
          <Route path="/daily" element={<DailyForecast />} />
          <Route path="/compare" element={<CompareCities />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/news" element={<WeatherNews />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;