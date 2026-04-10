import React, { createContext, useState, useEffect, useContext } from 'react';
import { translations } from './i18n/translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

// Theme Context
export const ThemeContext = createContext();

// Language Context
export const LanguageContext = createContext();

function App() {
  const [theme, setTheme] = useState('light');
  const [lang, setLang] = useState('uz');

  // Initialize theme from system or local storage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const changeLanguage = (newLang) => {
    setLang(newLang);
  };

  const t = translations[lang];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
        <div className="app-wrapper">
          <Navbar />
          <main>
            <Hero />
            <Features />
          </main>
          <Footer />
        </div>
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;