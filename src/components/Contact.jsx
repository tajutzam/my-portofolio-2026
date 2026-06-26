import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import portfolioData from '../data.json';

const Contact = () => {
  const { personal_info } = portfolioData;
  return (
    <section id="contact" className="py-20 relative bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="text-center mb-16" data-aos="fade-up">
        <div className="inline-block px-4 py-1.5 rounded-full bg-green-50 dark:bg-primary/10 text-primary text-sm font-medium mb-4">
          Contact
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-dark dark:text-white transition-colors">
          Let's Discuss Your <span className="text-primary">Project</span>
        </h2>
        <p className="text-gray-text dark:text-gray-400 max-w-xl mx-auto transition-colors">
          Let's make something new, different and more meaningful or make thing more visual or conceptual
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Contact Info */}
        <div className="lg:col-span-5 flex flex-col gap-8" data-aos="fade-right">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <Phone className="text-white w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-1 transition-colors">Call me</p>
              <p className="font-bold text-dark dark:text-white transition-colors">+62 812-3456-7890</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <Mail className="text-white w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-1 transition-colors">Email me</p>
              <p className="font-bold text-dark dark:text-white transition-colors">contact@example.com</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <MapPin className="text-white w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-1 transition-colors">Address</p>
              <p className="font-bold text-dark dark:text-white transition-colors">{personal_info.location}</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7" data-aos="fade-left" data-aos-delay="200">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <input 
                type="text" 
                placeholder="Full name" 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:border-primary dark:focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white dark:bg-slate-800 text-dark dark:text-white text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:border-primary dark:focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white dark:bg-slate-800 text-dark dark:text-white text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Phone number" 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:border-primary dark:focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white dark:bg-slate-800 text-dark dark:text-white text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Budget" 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:border-primary dark:focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white dark:bg-slate-800 text-dark dark:text-white text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
            </div>
            <div className="md:col-span-2">
              <textarea 
                placeholder="Message" 
                rows="4"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:border-primary dark:focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white dark:bg-slate-800 text-dark dark:text-white text-sm resize-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
              ></textarea>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button 
                type="submit" 
                className="px-8 py-3 bg-primary text-white font-medium rounded-lg shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors"
              >
                Submit Message
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
