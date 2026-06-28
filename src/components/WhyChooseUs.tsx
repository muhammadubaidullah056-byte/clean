import React from 'react';
import { Leaf, Award, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const highlights = [
    {
      id: 'eco',
      title: 'Eco-Friendly Products',
      description: 'We care about your health and the environment. We use certified non-toxic, pet-safe, and biodegradable cleaning products that leave no harsh fumes or chemical residues.',
      icon: 'Leaf',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      id: 'trained',
      title: 'Trained Professionals',
      description: 'Our cleaning professionals are background-checked, fully vetted, rigorously trained, and insured. They arrive in full uniform with state-of-the-art cleaning equipment.',
      icon: 'Award',
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      id: 'guaranteed',
      title: 'Satisfaction Guaranteed',
      description: 'Your happiness is our goal. If you are not absolutely thrilled with any area of your cleaning, let us know within 24 hours and we will return to re-clean it for free.',
      icon: 'ShieldCheck',
      color: 'bg-teal-50 text-teal-600 border-teal-100',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf className="w-6 h-6" />;
      case 'Award':
        return <Award className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      default:
        return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Left Column: About & Visual Accents */}
          <div className="lg:col-span-5 mb-16 lg:mb-0">
            <h2 className="font-sans text-xs font-bold text-teal-600 tracking-wider uppercase mb-3">
              About Clean Company
            </h2>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-6">
              Setting the Gold Standard in Cleaning Since 2018
            </h3>
            <p className="font-sans text-slate-600 leading-relaxed mb-6">
              At Clean Company, we believe a clean environment is vital for peace of mind, family health, and workplace productivity. What started as a local family-run operation has grown into a premier cleaning service trusted by thousands of residents and business owners alike.
            </p>
            <p className="font-sans text-slate-600 leading-relaxed mb-8">
              We focus on the tiny details that others miss, ensuring consistent, sparkling results every single visit.
            </p>

            {/* Quick trust metrics */}
            <div className="space-y-3">
              {[
                'Eco-friendly and baby/pet-safe cleaning solutions',
                'Transparent pricing with zero hidden convenience fees',
                'Flexible schedules including weekend bookings',
                'Comprehensive checklist provided for every room'
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <div className="bg-teal-500 text-white rounded-full p-1">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-sans text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why Choose Us Features */}
          <div className="lg:col-span-7 space-y-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-start gap-6"
              >
                {/* Icon Container */}
                <div className={`p-4 rounded-xl shrink-0 ${highlight.color} border`}>
                  {getIcon(highlight.icon)}
                </div>

                {/* Content */}
                <div>
                  <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 mb-2">
                    {highlight.title}
                  </h4>
                  <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
