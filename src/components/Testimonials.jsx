import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: 'Amir Uddin',
      role: 'UX Designer',
      text: 'We will also facilitate the business marketing of these products with our SEO experts so that they become a ready to use website & help sell product from company.',
      avatar: 'https://i.pravatar.cc/150?u=1'
    },
    {
      name: 'Salim Ahmed',
      role: 'UI Designer',
      text: 'We will also facilitate the business marketing of these products with our SEO experts so that they become a ready to use website & help sell product from company.',
      avatar: 'https://i.pravatar.cc/150?u=2'
    },
    {
      name: 'Guy Hawkins',
      role: 'UX Designer',
      text: 'We will also facilitate the business marketing of these products with our SEO experts so that they become a ready to use website & help sell product from company.',
      avatar: 'https://i.pravatar.cc/150?u=3'
    }
  ];

  return (
    <section id="testimonial" className="py-20 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <div className="inline-block px-4 py-1.5 rounded-full bg-green-50 text-primary text-sm font-medium mb-4">
            Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight max-w-md">
            Our Customer Say Something <span className="text-primary">About Us</span>
          </h2>
        </div>
        <div className="flex gap-2 mt-6 md:mt-0">
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-dark hover:border-dark transition-colors">
            &larr;
          </button>
          <button className="w-10 h-10 rounded-full border border-dark flex items-center justify-center text-dark hover:bg-dark hover:text-white transition-colors">
            &rarr;
          </button>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
              ))}
            </div>
            <p className="text-gray-text text-sm leading-relaxed mb-6">
              {review.text}
            </p>
            <div className="flex items-center gap-4">
              <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-dark text-sm">{review.name}</h4>
                <p className="text-gray-text text-xs">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Decorative Dots */}
      <div className="absolute left-0 bottom-0 grid grid-cols-2 gap-1 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`w-1 h-1 rounded-full ${i % 2 === 0 ? 'bg-primary' : 'bg-red-400'}`}></div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
