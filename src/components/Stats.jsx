import React from 'react';

const Stats = () => {
  return (
    <section className="py-10 border-y border-gray-100 my-10 relative">
      {/* Decorative dots on the right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 grid grid-cols-2 gap-1 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`w-1 h-1 rounded-full ${i % 2 === 0 ? 'bg-primary' : 'bg-red-400'}`}></div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
        
        <div className="flex flex-col items-center justify-center px-12 py-6 md:py-0 w-full md:w-auto">
          <h3 className="text-4xl font-bold text-primary mb-2">80+</h3>
          <p className="text-gray-text font-medium text-lg">Satisfied clients</p>
        </div>

        <div className="flex flex-col items-center justify-center px-12 py-6 md:py-0 w-full md:w-auto">
          <h3 className="text-4xl font-bold text-primary mb-2">200+</h3>
          <p className="text-gray-text font-medium text-lg">Projects completed</p>
        </div>

        <div className="flex flex-col items-center justify-center px-12 py-6 md:py-0 w-full md:w-auto">
          <h3 className="text-4xl font-bold text-primary mb-2">99+</h3>
          <p className="text-gray-text font-medium text-lg">Reviews given</p>
        </div>

      </div>
    </section>
  );
};

export default Stats;
