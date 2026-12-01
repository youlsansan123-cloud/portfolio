import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import PortfolioLayout from './components/portfolio/PortfolioLayout';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => (
  <ThemeProvider>
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortfolioLayout><Home /></PortfolioLayout>} />
          <Route path="/projects" element={<PortfolioLayout><Projects /></PortfolioLayout>} />
          <Route path="/skills" element={<PortfolioLayout><Skills /></PortfolioLayout>} />
          <Route path="/contact" element={<PortfolioLayout><Contact /></PortfolioLayout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
