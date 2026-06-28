import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      id: 'rev-1',
      name: 'Sarah Jenkins',
      role: 'Homeowner in Westside',
      quote: "Clean Company has been a lifesaver for my busy household. They are incredibly thorough, punctual, and use eco-friendly products that don't trigger my children's allergies. Coming home to a sparkling, fresh-scented house every Thursday is the absolute highlight of my week!",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
    },
    {
      id: 'rev-2',
      name: 'David Mercer',
      role: 'Operations Director at TechHub',
      quote: "We hired Clean Company for our 5,000 sq ft office workspace, and the results have been impeccable. Our clients consistently comment on how clean and professional our office feels. Their staff is friendly, efficient, and operates late at night so our workflow remains undisturbed.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
    },
    {
      id: 'rev-3',
      name: 'Elena Rostova',
      role: 'Condo Resident',
      quote: "The deep cleaning service they provided when I moved into my new apartment was worth every single penny. They cleaned inside the ovens, behind the fridge, and even the dust on the high vents. It literally felt like a brand new home. I cannot recommend them highly enough!",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120&h=120',
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background blobs for visual rhythm */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-teal-500/5 rounded-full filter blur-3xl" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-sky-500/5 rounded-full filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-xs font-bold text-teal-600 tracking-wider uppercase mb-3">
            Client Testimonials
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Hear From Our Happy Clients
          </h3>
          <p className="font-sans text-slate-600 text-lg">
            We take immense pride in the quality of our work and the long-term trust we build with our residential and commercial clients.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-slate-50/60 border border-slate-100 rounded-3xl p-8 shadow-xs hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between"
            >
              <div>
                {/* Quotes Decorator */}
                <div className="absolute top-6 right-8 text-teal-600/10">
                  <Quote className="w-12 h-12 stroke-[4]" />
                </div>

                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed italic mb-8 relative z-10">
                  "{review.quote}"
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center space-x-4 border-t border-slate-100/80 pt-6 mt-auto">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-base">
                    {review.name}
                  </h4>
                  <p className="font-sans text-xs text-teal-600 font-semibold">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
