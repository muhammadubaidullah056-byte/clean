import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { PricingPlan } from '../types';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  // Frequencies: 'one-time', 'bi-weekly' (15% off), 'weekly' (25% off)
  const [frequency, setFrequency] = useState<'one-time' | 'bi-weekly' | 'weekly'>('bi-weekly');

  const plans: PricingPlan[] = [
    {
      id: 'basic-clean',
      name: 'Basic Clean',
      price: frequency === 'weekly' ? '89' : frequency === 'bi-weekly' ? '99' : '119',
      period: frequency === 'one-time' ? '' : '/visit',
      description: 'Ideal for maintaining already tidy homes that just need a quick refresh.',
      features: [
        'Dusting accessible surfaces',
        'Vacuuming rugs and carpets',
        'Sweeping & mopping hard floors',
        'Basic bathroom sanitizing',
        'Emptying trash cans',
        'Kitchen exterior wipe-down',
      ],
    },
    {
      id: 'standard-clean',
      name: 'Standard Clean',
      price: frequency === 'weekly' ? '142' : frequency === 'bi-weekly' ? '161' : '189',
      period: frequency === 'one-time' ? '' : '/visit',
      description: 'Our most popular service. A comprehensive, detailed clean for busy households.',
      features: [
        'All Basic Clean features included',
        'Full kitchen deep sanitization',
        'Deep scrubbing of tubs & showers',
        'Wiping down of baseboards',
        'Dusting light fixtures & ceiling fans',
        'Wiping cabinet exteriors',
        'Making beds (linen change by request)',
      ],
      isPopular: true,
    },
    {
      id: 'premium-deep',
      name: 'Premium Deep',
      price: frequency === 'weekly' ? '187' : frequency === 'bi-weekly' ? '212' : '249',
      period: frequency === 'one-time' ? '' : '/visit',
      description: 'An exhaustive top-to-bottom sanitize of your home. Perfect for first-time cleans.',
      features: [
        'All Standard Clean features included',
        'Inside oven and microwave cleaning',
        'Inside refrigerator cleaning',
        'Detailing of window tracks & sills',
        'Scrubbing grout lines in bathroom',
        'Air vent vacuuming and sanitizing',
        'Behind and under light furniture',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-sans text-xs font-bold text-teal-600 tracking-wider uppercase mb-3">
            Simple Pricing
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Affordable Rates with No Hidden Fees
          </h3>
          <p className="font-sans text-slate-600 text-lg">
            Choose a cleaning plan that matches your space and budget. Switch or cancel your recurring plans at any time.
          </p>
        </div>

        {/* Frequency Toggle Switch */}
        <div className="flex justify-center items-center mb-16">
          <div className="bg-slate-200/70 p-1.5 rounded-2xl flex items-center space-x-1 shadow-inner">
            <button
              onClick={() => setFrequency('one-time')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                frequency === 'one-time'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              One-Time
            </button>
            <button
              onClick={() => setFrequency('bi-weekly')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center space-x-1.5 ${
                frequency === 'bi-weekly'
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Bi-Weekly</span>
              <span className="bg-teal-500/15 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none uppercase">
                Save 15%
              </span>
            </button>
            <button
              onClick={() => setFrequency('weekly')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center space-x-1.5 ${
                frequency === 'weekly'
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Weekly</span>
              <span className="bg-teal-500/15 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none uppercase">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col justify-between rounded-3xl p-8 bg-white border shadow-xs transition-all duration-300 ${
                plan.isPopular
                  ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-xl lg:scale-105 z-10'
                  : 'border-slate-100 hover:border-slate-200 hover:shadow-lg'
              }`}
            >
              {/* Popular Ribbon */}
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-teal-600 text-white font-sans text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase shadow-md shadow-teal-600/10">
                  Most Popular Choice
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="mb-6">
                  <h4 className="font-display font-bold text-2xl text-slate-900 mb-2">
                    {plan.name}
                  </h4>
                  <p className="font-sans text-slate-500 text-sm leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                {/* Pricing Number */}
                <div className="flex items-baseline mb-8">
                  <span className="font-display font-bold text-5xl text-slate-900 tracking-tight">
                    ${plan.price}
                  </span>
                  <span className="font-sans text-slate-500 text-base font-semibold ml-2">
                    {plan.period}
                  </span>
                </div>

                {/* Features Checklist */}
                <div className="border-t border-slate-100 pt-8 mb-8">
                  <span className="block font-sans text-xs font-bold text-slate-900 tracking-wider uppercase mb-4">
                    What is included:
                  </span>
                  <ul className="space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <div className="bg-teal-50 text-teal-600 rounded-full p-0.5 mr-3 shrink-0 mt-0.5">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                        <span className="font-sans text-sm text-slate-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => onSelectPlan(`${plan.name} (${frequency === 'one-time' ? 'One-time' : frequency === 'bi-weekly' ? 'Bi-Weekly' : 'Weekly'})`)}
                className={`w-full py-3.5 rounded-xl font-sans font-bold text-sm transition-all duration-200 cursor-pointer ${
                  plan.isPopular
                    ? 'bg-teal-600 hover:bg-teal-500 text-white shadow-md shadow-teal-600/15 hover:shadow-lg'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                Select {plan.name}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Disclaimer */}
        <div className="flex items-center justify-center space-x-2 mt-12 text-xs text-slate-500">
          <Info className="w-4 h-4 text-teal-500 shrink-0" />
          <span>Rates are general estimates based on a standard square footage. Custom estimates are sent via email instantly.</span>
        </div>

      </div>
    </section>
  );
}
