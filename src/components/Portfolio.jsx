import React from 'react';
import { Lock } from 'lucide-react';
import portfolioData from '../data.json';

const Portfolio = () => {
  const { projects } = portfolioData;

  return (
    <section id="portfolio" className="py-20 bg-gray-50/50 dark:bg-slate-900 transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Text Column */}
        <div className="lg:col-span-4" data-aos="fade-up">
          <div className="inline-block px-4 py-1.5 rounded-full bg-green-50 dark:bg-primary/10 text-primary text-sm font-medium mb-6">
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-dark dark:text-white transition-colors">
            My Creative Works Latest <span className="text-primary">Projects</span>
          </h2>
          <p className="text-gray-text dark:text-gray-400 mb-8 transition-colors">
            I have selected and mentioned here some of my latest projects to share with you.
          </p>
          <a 
            href="#portfolio" 
            className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-lg shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors"
          >
            Show More
          </a>
        </div>

        {/* Portfolio Slider/Grid */}
        <div className="lg:col-span-8 overflow-hidden">
           <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
              {projects.map((project, index) => {
                const isPrivate = project.url.includes('zam') && project.url.includes('vercel');
                
                return (
                  <a 
                    key={index} 
                    href={isPrivate ? '#' : project.url} 
                    target={isPrivate ? '_self' : '_blank'}
                    rel="noreferrer"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="relative min-w-[280px] md:min-w-[320px] max-w-[320px] snap-center shrink-0 rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 group hover:shadow-md hover:border-primary/30 dark:hover:border-primary/30 transition-all flex flex-col p-6 hover:-translate-y-1"
                  >
                    {isPrivate && (
                      <div className="absolute top-4 right-4 bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-300 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded flex items-center gap-1 border border-gray-200 dark:border-slate-600">
                        <Lock size={10} /> Private
                      </div>
                    )}
                    <div className="text-xs font-bold text-primary mb-2 pr-16">{project.role}</div>
                    <h3 className="text-xl font-bold text-dark dark:text-white mb-3 line-clamp-2 transition-colors pr-8">{project.title}</h3>
                    <p className="text-sm text-gray-text dark:text-gray-400 mb-4 line-clamp-4 transition-colors">{project.description}</p>
                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-700 text-sm font-medium text-gray-500 dark:text-gray-400 transition-colors">
                      Client: {project.client}
                    </div>
                  </a>
                );
              })}
           </div>
           
           {/* Slider Controls (Decorative) */}
           <div className="flex items-center gap-4 mt-2">
             <div className="w-3 h-3 rounded-sm bg-primary outline outline-offset-2 outline-primary outline-1"></div>
             <div className="w-3 h-3 rounded-sm bg-gray-300 dark:bg-slate-600 transition-colors"></div>
             <div className="w-3 h-3 rounded-sm bg-gray-300 dark:bg-slate-600 transition-colors"></div>
             <div className="ml-auto flex gap-2">
               <button className="w-10 h-10 rounded-full border border-gray-200 dark:border-slate-700 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary hover:border-primary dark:hover:border-primary transition-colors">
                 &lt;
               </button>
               <button className="w-10 h-10 rounded-full border border-gray-200 dark:border-slate-700 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary hover:border-primary dark:hover:border-primary transition-colors">
                 &gt;
               </button>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
