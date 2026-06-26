import React from 'react';
import portfolioData from '../data.json';
import { FaGithub, FaInstagram } from 'react-icons/fa';


const Footer = () => {
  const { personal_info } = portfolioData;

  return (
    <footer className="border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 mt-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-text dark:text-gray-400">
        <p>© {new Date().getFullYear()}. All Rights Reserved</p>
        <p>Designed by {personal_info.name}</p>
        <div className="flex items-center gap-3">
          <a href={personal_info.links.github} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark transition-colors" aria-label="GitHub">
            <FaGithub size={16} />
          </a>
          <a href={personal_info.links.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark transition-colors" aria-label="Instagram">
            <FaInstagram size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
