import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import ThemeToggle from './Components/ThemeToggle';
import './index.css';

// Theme initializer - runs before React renders to prevent flash
function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

// Initialize theme immediately
initTheme();

function App() {
  // Also run on mount to ensure consistency
  useEffect(() => {
    initTheme();
  }, []);

  return (
    <Router>
      {/* Global Theme Toggle - appears on all pages */}
      <ThemeToggle />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/results" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;
