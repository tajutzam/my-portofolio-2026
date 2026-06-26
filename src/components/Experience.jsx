import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import portfolioData from '../data.json';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-slate-950 dark:to-slate-900 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Blob */}
      <div className="absolute top-40 left-0 w-[600px] h-[600px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 text-primary text-sm font-bold tracking-wide mb-6 transition-colors">
            <Briefcase size={16} /> Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-dark dark:text-white transition-colors">
            Perjalanan <span className="text-primary relative inline-block">
              Karir Saya
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-green-200 dark:text-primary/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none"/></svg>
            </span>
          </h2>
          <p className="text-gray-text dark:text-gray-400 max-w-2xl mx-auto text-lg transition-colors">
            Garis waktu pengalaman profesional saya dan peran yang telah saya jalankan dalam membangun solusi perangkat lunak yang berdampak.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-6 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-primary/10 before:via-primary/30 before:to-transparent before:rounded-full">
          
          {experience.map((item, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group" data-aos={index % 2 === 0 ? "fade-right" : "fade-left"} data-aos-delay={index * 100}>
              
              {/* Timeline Dot/Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-primary text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_rgba(0,185,118,0.1)] group-hover:shadow-[0_0_0_6px_rgba(0,185,118,0.2)] group-hover:scale-110 transition-all duration-300 z-10 ml-0 md:ml-auto md:mr-auto">
                <Briefcase size={20} />
              </div>
              
              {/* Experience Card */}
              <div className="w-[calc(100%-4.5rem)] md:w-[calc(50%-3rem)] bg-white dark:bg-slate-800 p-7 sm:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 dark:border-slate-700 hover:shadow-[0_20px_40px_rgb(0,185,118,0.08)] dark:hover:shadow-[0_20px_40px_rgb(0,185,118,0.15)] hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 relative">
                
                {/* Arrow pointer for desktop */}
                <div className="hidden md:block absolute top-6 w-4 h-4 bg-white dark:bg-slate-800 border-t border-r border-gray-100 dark:border-slate-700 group-hover:border-primary/20 transition-colors transform rotate-45 group-odd:-right-2 group-odd:border-l-0 group-odd:border-b-0 group-even:-left-2 group-even:border-r-0 group-even:border-t-0 group-even:border-l group-even:border-b"></div>

                <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-4 gap-3">
                  <h3 className="font-bold text-dark dark:text-white text-xl sm:text-2xl group-hover:text-primary transition-colors">{item.role}</h3>
                  <span className="inline-flex items-center gap-1.5 text-primary dark:text-primary text-sm font-semibold px-4 py-1.5 bg-green-50 dark:bg-primary/10 rounded-full shrink-0 border border-green-100 dark:border-primary/20 w-fit">
                    <Calendar size={14} />
                    {item.period}
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-dark dark:text-gray-200 font-medium text-sm mb-5 transition-colors">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-dark/20 dark:bg-white/20"></span>
                    {item.company}
                  </div>
                  <div className="hidden sm:block text-gray-300 dark:text-gray-600">•</div>
                  <div className="flex items-center gap-1.5 text-gray-text dark:text-gray-400">
                    <MapPin size={16} />
                    {item.location}
                  </div>
                </div>
                
                <p className="text-gray-text dark:text-gray-400 text-base leading-relaxed transition-colors">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
