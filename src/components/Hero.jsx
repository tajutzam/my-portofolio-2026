import React, { useMemo } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import portfolioData from '../data.json';
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const Hero = () => {
  const { personal_info } = portfolioData;

  const particlesOptions = useMemo(() => ({
    background: {
      color: { value: "transparent" },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
        onClick: { enable: true, mode: "push" },
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.8 } },
        push: { quantity: 4 },
      },
    },
    particles: {
      color: { value: "#00B976" },
      links: {
        color: "#00B976",
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1.5,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "bounce" },
        random: false,
        speed: 1.5,
        straight: false,
      },
      number: {
        density: { enable: true, area: 800 },
        value: 50,
      },
      opacity: { value: 0.5 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  }), []);

  return (
    <section id="about" className="pt-32 pb-20 relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 z-0">
        <ParticlesProvider init={loadSlim}>
          <Particles id="tsparticles" options={particlesOptions} className="w-full h-full" />
        </ParticlesProvider>
      </div>

      {/* Decorative Blur blobs */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Text Content */}
        <div className="order-2 lg:order-1 relative z-10" data-aos="fade-right">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-50 dark:bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles size={16} /> Welcome!
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-dark dark:text-white transition-colors">
            I am a <span className="text-primary">{personal_info.role.split(' / ')[1] || 'Developer'}</span>
          </h1>
          <p className="text-gray-text dark:text-gray-400 text-base sm:text-lg mb-8 max-w-lg leading-relaxed transition-colors">
            {personal_info.bio}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a 
              href="#contact" 
              className="px-8 py-3.5 bg-primary text-white font-medium rounded-lg shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors"
            >
              Contact Me
            </a>
            <a 
              href="#portfolio" 
              className="flex items-center gap-2 text-dark dark:text-gray-300 font-medium hover:text-primary dark:hover:text-primary transition-colors"
            >
              View Portfolio <ArrowUpRight size={20} className="text-primary" />
            </a>
          </div>
        </div>

        {/* Image Content */}
        <div className="order-1 lg:order-2 relative mx-auto lg:ml-auto w-full max-w-md" data-aos="fade-left" data-aos-delay="200">
          <div className="absolute top-8 -left-8 w-full h-[90%] border-2 border-dark dark:border-gray-600 rounded-none z-0 transition-colors"></div>
          
          <div className="relative z-10 bg-primary pt-2 px-2 flex justify-center items-end h-[450px] overflow-hidden rounded-none shadow-xl">
            <img
              src="/me.jpeg"
              alt={personal_info.nickname}
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          {/* Side vertical text - decorative */}
          <div className="absolute top-1/2 -right-12 -translate-y-1/2 rotate-90 text-xs tracking-[0.2em] text-gray-400 dark:text-gray-500 font-medium uppercase whitespace-nowrap transition-colors">
            {personal_info.role.split(' / ')[0]}
          </div>
          
          {/* Side social icons */}
          <div className="absolute bottom-0 -right-8 flex flex-col gap-4 text-primary">
             <div className="w-6 h-6 flex items-center justify-center rounded-full bg-green-50 dark:bg-primary/10 cursor-pointer hover:bg-primary hover:text-white transition-colors">f</div>
             <div className="w-6 h-6 flex items-center justify-center rounded-full bg-green-50 dark:bg-primary/10 cursor-pointer hover:bg-primary hover:text-white transition-colors">t</div>
             <div className="w-6 h-6 flex items-center justify-center rounded-full bg-green-50 dark:bg-primary/10 cursor-pointer hover:bg-primary hover:text-white transition-colors">in</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
