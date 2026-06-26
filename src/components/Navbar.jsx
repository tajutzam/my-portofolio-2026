import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import portfolioData from '../data.json';

const Navbar = () => {
  const { personal_info } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial dark mode state
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="relative py-6 z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-1 text-2xl font-bold font-heading">
          <span className="text-primary text-3xl leading-none">{personal_info.nickname[0]}</span>
          <span className="text-dark dark:text-white transition-colors">{personal_info.nickname.slice(1)} Dev</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-800 dark:text-gray-200">
          <a href="#about" className="hover:text-primary dark:hover:text-primary transition-colors">About</a>
          <a href="#skills" className="hover:text-primary dark:hover:text-primary transition-colors">Skills</a>
          <a href="#experience" className="hover:text-primary dark:hover:text-primary transition-colors">Experience</a>
          <a href="#portfolio" className="hover:text-primary dark:hover:text-primary transition-colors">Portfolio</a>
        </div>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a
            target='_blank'
            href="https://drive.google.com/file/d/1xrokGDbqT7mN3urH5q-BO87P8yQsS07H/preview"
            className="inline-flex items-center justify-center px-6 py-2.5 border border-primary text-primary font-medium rounded-md hover:bg-primary hover:text-white transition-colors duration-300 text-sm"
          >
            Download CV
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-dark dark:text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xl rounded-2xl p-6 flex flex-col gap-4 md:hidden mt-2 animate-in slide-in-from-top-5 fade-in">
          <a href="#about" onClick={() => setIsOpen(false)} className="text-dark dark:text-gray-200 font-medium hover:text-primary transition-colors">About</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="text-dark dark:text-gray-200 font-medium hover:text-primary transition-colors">Skills</a>
          <a href="#experience" onClick={() => setIsOpen(false)} className="text-dark dark:text-gray-200 font-medium hover:text-primary transition-colors">Experience</a>
          <a href="#portfolio" onClick={() => setIsOpen(false)} className="text-dark dark:text-gray-200 font-medium hover:text-primary transition-colors">Portfolio</a>
          <hr className="border-gray-100 dark:border-slate-800 my-2" />
          <a
            href="#download"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-white font-medium rounded-md hover:bg-primary-dark transition-colors duration-300 text-sm"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
