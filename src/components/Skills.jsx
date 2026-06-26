import React from 'react';
import { Code2 } from 'lucide-react';
import portfolioData from '../data.json';
import heroImg from '../assets/me-2.jpeg';

const iconMap = {
  "PHP": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  "Laravel": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
  "Flutter": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
  "Express JS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "Bootstrap 5": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
  "Spring Boot": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  "CodeIgniter": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
};

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Column */}
          <div className="relative z-10 order-2 lg:order-1 text-center lg:text-left" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-green-50 dark:bg-primary/10 text-primary text-sm font-bold tracking-wide mb-6 shadow-sm border border-green-100 dark:border-primary/20">
              <Code2 size={16} /> Tech Stack & Skills
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-dark dark:text-white transition-colors">
              Teknologi yang <span className="text-primary">Saya Gunakan</span>
            </h2>
            <p className="text-gray-text dark:text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0 text-lg leading-relaxed transition-colors">
              Saya berspesialisasi dalam Backend Development. Membangun arsitektur server yang andal, API yang cepat, serta integrasi sistem yang efisien adalah hal yang saya lakukan setiap hari.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-white font-medium rounded-xl shadow-[0_8px_30px_rgb(0,185,118,0.3)] hover:bg-primary-dark hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,185,118,0.5)] transition-all duration-300"
            >
              Mari Bekerja Sama
            </a>
          </div>

          {/* Circular Skills Visualization */}
          <div className="order-1 lg:order-2 relative h-[380px] sm:h-[450px] flex items-center justify-center w-full max-w-[450px] mx-auto" data-aos="zoom-in" data-aos-delay="200">
            
            {/* Center Photo */}
            <div className="relative z-20 w-36 h-36 sm:w-44 sm:h-44 rounded-full border-[6px] border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-primary group transition-colors">
              <img src={heroImg} alt="Zam" className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500" />
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.2)]"></div>
            </div>
            
            {/* Pulsing Backglow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 bg-primary/40 rounded-full blur-2xl animate-pulse"></div>

            {/* Orbiting Icons */}
            <div className="absolute inset-0 w-full h-full animate-[spin_60s_linear_infinite]">
              {skills.map((skill, index) => {
                const angle = (index / skills.length) * 360;
                // Fixed radius safe for mobile, looks good on desktop
                const radius = 150; 

                return (
                  <div 
                    key={index} 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group z-30"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`,
                    }}
                  >
                    {/* The Icon bubble */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white dark:bg-slate-800 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-slate-700 flex items-center justify-center hover:scale-125 hover:shadow-[0_8px_25px_rgba(0,185,118,0.3)] hover:border-primary/30 transition-all duration-300 cursor-pointer relative animate-[spin_60s_linear_infinite_reverse]">
                      {iconMap[skill] ? (
                        <img src={iconMap[skill]} alt={skill} className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
                      ) : (
                        <div className="text-[10px] sm:text-xs font-bold text-dark dark:text-gray-200 text-center leading-tight px-1 transition-colors">{skill}</div>
                      )}
                      
                      {/* Tooltip */}
                      <div className="absolute -bottom-10 opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300 bg-dark dark:bg-white text-white dark:text-dark text-xs px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none shadow-xl font-medium">
                        {skill}
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-dark dark:bg-white rotate-45"></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Decorative Dashed Circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-dashed border-gray-300/80 dark:border-gray-600/80 -z-10 animate-[spin_40s_linear_infinite_reverse] transition-colors"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full border border-dashed border-primary/20 -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
