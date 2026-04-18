import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home/Home.jsx';
import Layout from './components/Layout/Layout.jsx';
import Navigation from './components/Navigation/Navigation.jsx';
import Quality from './pages/Quality/Quality.jsx';
import Uv from './pages/Uv/Uv.jsx';
import Details from './pages/Details/Details.jsx';
import Compare from './pages/Compare/Compare.jsx';
import Health from './pages/Health/Health.jsx';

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
        <div className="container mx-auto px-4 pt-6">
          <Navigation />
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/uv" element={<Uv />} />
          <Route path="/details" element={<Details />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/health" element={<Health />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;