import React from 'react';
import { Home, Building2, Sparkles, Truck, Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const services: (Service & { features: string[] })[] = [
    {
      id: 'home-cleaning',
      title: 'Home Cleaning',
      description: 'Regular cleaning to keep your living spaces fresh, neat, and healthy for you and your family.',
      icon: 'Home',
      priceEstimate: 'Starts at $119',
      features: ['Dusting & vacuuming', 'Bathroom sanitization', 'Kitchen countertops', 'Mopping & trash removal'],
    },
    {
      id: 'office-cleaning',
      title: 'Office Cleaning',
      description: 'Professional commercial cleaning tailored to keep your office space clean and highly productive.',
      icon: 'Building2',
      priceEstimate: 'Starts at $189',
      features: ['Desk & workspace sanitization', 'Breakroom cleaning', 'Trash & recycling disposal', 'Floor care & polishing'],
    },
    {
      id: 'deep-cleaning',
      title: 'Deep Cleaning',
      description: 'A comprehensive, heavy-duty cleaning focusing on hidden dust, grime, and forgotten corners.',
      icon: 'Sparkles',
      priceEstimate: 'Starts at $249',
      features: ['Inside cabinets & oven', 'Baseboards & window tracks', 'Under furniture detailing', 'Air vent dusting'],
    },
    {
      id: 'move-cleaning',
      title: 'Move-In/Out Cleaning',
      description: 'Bespoke cleaning to prepare your home for moving in, or to ensure you get your security deposit back.',
      icon: 'Truck',
      priceEstimate: 'Starts at $299',
      features: ['All appliance interiors', 'Wall washing & spot cleaning', 'Cabinet deep scrub', 'Full property sanitization'],
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-6 h-6 text-teal-600" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-teal-600" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-teal-600" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-teal-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-teal-600" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-xs font-bold text-teal-600 tracking-wider uppercase mb-3">
            Our Services
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            What We Offer
          </h3>
          <p className="font-sans text-slate-600 text-lg">
            We provide a complete range of professional cleaning services, customized to fit your specific schedule, property size, and aesthetic expectations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col justify-between bg-slate-50 hover:bg-white border border-slate-100 hover:border-teal-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                  <div className="group-hover:scale-110 group-hover:text-white transition-transform duration-300">
                    {getIcon(service.icon)}
                  </div>
                </div>

                {/* Title & Desc */}
                <h4 className="font-display font-semibold text-xl text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
                  {service.title}
                </h4>
                <p className="font-sans text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start text-xs font-medium text-slate-500">
                      <Check className="w-4 h-4 text-teal-500 mr-2 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Estimate & CTA */}
              <div className="pt-6 border-t border-slate-100 mt-auto">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-slate-900 text-base">
                    {service.priceEstimate}
                  </span>
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="flex items-center space-x-1 text-xs font-bold text-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
