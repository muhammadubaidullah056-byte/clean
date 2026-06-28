import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Calendar, CheckCircle2, ClipboardCheck, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingSubmission } from '../types';

interface ContactFormProps {
  selectedService: string;
}

export default function ContactForm({ selectedService }: ContactFormProps) {
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Standard Clean');
  const [message, setMessage] = useState('');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<BookingSubmission | null>(null);
  const [savedBookings, setSavedBookings] = useState<BookingSubmission[]>([]);

  // Pre-fill service type when prop changes
  useEffect(() => {
    if (selectedService) {
      setServiceType(selectedService);
      // Scroll to form smoothly
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [selectedService]);

  // Load existing bookings from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('clean_company_bookings');
    if (stored) {
      try {
        setSavedBookings(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const newBooking: BookingSubmission = {
        id: 'booking_' + Date.now(),
        name,
        email,
        phone,
        serviceType,
        message,
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'pending',
      };

      const updated = [newBooking, ...savedBookings];
      setSavedBookings(updated);
      localStorage.setItem('clean_company_bookings', JSON.stringify(updated));

      setSubmittedBooking(newBooking);
      setIsSubmitting(false);

      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 1200);
  };

  const deleteBooking = (id: string) => {
    const filtered = savedBookings.filter((b) => b.id !== id);
    setSavedBookings(filtered);
    localStorage.setItem('clean_company_bookings', JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-xs font-bold text-teal-600 tracking-wider uppercase mb-3">
            Get Started
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Book Your Free Quote Today
          </h3>
          <p className="font-sans text-slate-600 text-lg">
            Ready for a spotless space? Fill out the quick booking form below, and our team will send a custom estimated quote and scheduling proposal in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact Information Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-8">
              <h4 className="font-display font-bold text-xl text-slate-900">
                Contact Information
              </h4>
              <p className="font-sans text-slate-600 text-sm leading-relaxed">
                Have specific questions regarding customized cleaning plans, industrial workspace rates, or ongoing cleaning contracts? Connect with us directly.
              </p>

              {/* Info Items */}
              <div className="space-y-6">
                <a 
                  href="tel:1-800-555-0199" 
                  className="flex items-start space-x-4 group"
                >
                  <div className="bg-teal-50 text-teal-600 p-3 rounded-xl border border-teal-100 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      Phone Number
                    </span>
                    <span className="font-sans font-bold text-slate-800 text-base group-hover:text-teal-600 transition-colors">
                      (800) 555-0199
                    </span>
                  </div>
                </a>

                <a 
                  href="mailto:hello@cleancompany.com" 
                  className="flex items-start space-x-4 group"
                >
                  <div className="bg-teal-50 text-teal-600 p-3 rounded-xl border border-teal-100 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      Email Address
                    </span>
                    <span className="font-sans font-bold text-slate-800 text-base group-hover:text-teal-600 transition-colors">
                      hello@cleancompany.com
                    </span>
                  </div>
                </a>

                <div className="flex items-start space-x-4">
                  <div className="bg-teal-50 text-teal-600 p-3 rounded-xl border border-teal-100 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      Our Head Office
                    </span>
                    <span className="font-sans font-medium text-slate-800 text-base">
                      100 Sparkling Way, Suite 400<br />
                      Seattle, WA 98101
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-teal-50 text-teal-600 p-3 rounded-xl border border-teal-100 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      Working Hours
                    </span>
                    <span className="font-sans font-medium text-slate-800 text-sm">
                      Monday – Friday: 7:00 AM – 8:00 PM<br />
                      Saturday – Sunday: 8:00 AM – 5:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro Map Mock */}
            <div className="relative h-44 rounded-3xl bg-slate-100 overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 flex flex-col items-center text-center p-6">
                <MapPin className="w-8 h-8 text-teal-600 mb-2 animate-bounce" />
                <span className="font-display font-bold text-slate-800 text-sm">Serving Greater Seattle Area</span>
                <span className="font-sans text-xs text-slate-500 mt-1">Bellevue, Redmond, Tacoma, & surrounds</span>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form / Success Screen */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-xs h-full flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!submittedBooking ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="font-display font-bold text-2xl text-slate-900 mb-2">
                        Get a Free Estimate
                      </h4>
                      <p className="font-sans text-slate-500 text-sm">
                        Please provide your coordinates and selected cleaning type.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div>
                        <label htmlFor="user-name" className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-2">
                          Your Full Name
                        </label>
                        <input
                          id="user-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 rounded-xl px-4 py-3 font-sans text-slate-800 text-sm outline-hidden transition-all placeholder:text-slate-400"
                        />
                      </div>

                      {/* Email input */}
                      <div>
                        <label htmlFor="user-email" className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-2">
                          Email Address
                        </label>
                        <input
                          id="user-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 rounded-xl px-4 py-3 font-sans text-slate-800 text-sm outline-hidden transition-all placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone input */}
                      <div>
                        <label htmlFor="user-phone" className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-2">
                          Phone Number
                        </label>
                        <input
                          id="user-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(555) 000-0000"
                          className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 rounded-xl px-4 py-3 font-sans text-slate-800 text-sm outline-hidden transition-all placeholder:text-slate-400"
                        />
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label htmlFor="service-select" className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-2">
                          Service Needed
                        </label>
                        <select
                          id="service-select"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 rounded-xl px-4 py-3 font-sans text-slate-800 text-sm outline-hidden transition-all appearance-none cursor-pointer"
                        >
                          <option value="Home Cleaning">Home Cleaning</option>
                          <option value="Office Cleaning">Office Cleaning</option>
                          <option value="Deep Cleaning">Deep Cleaning</option>
                          <option value="Move-In/Out Cleaning">Move-In/Out Cleaning</option>
                          <option value="Basic Clean (One-time)">Basic Clean (One-time)</option>
                          <option value="Basic Clean (Bi-Weekly)">Basic Clean (Bi-Weekly)</option>
                          <option value="Basic Clean (Weekly)">Basic Clean (Weekly)</option>
                          <option value="Standard Clean (One-time)">Standard Clean (One-time)</option>
                          <option value="Standard Clean (Bi-Weekly)">Standard Clean (Bi-Weekly)</option>
                          <option value="Standard Clean (Weekly)">Standard Clean (Weekly)</option>
                          <option value="Premium Deep (One-time)">Premium Deep (One-time)</option>
                          <option value="Premium Deep (Bi-Weekly)">Premium Deep (Bi-Weekly)</option>
                          <option value="Premium Deep (Weekly)">Premium Deep (Weekly)</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="user-message" className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-2">
                        Message & Custom Requests (Optional)
                      </label>
                      <textarea
                        id="user-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your home size, preferred dates, key points of focus, or pets..."
                        className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 rounded-xl px-4 py-3 font-sans text-slate-800 text-sm outline-hidden transition-all placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    <button
                      id="submit-booking-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-teal-400 text-white font-sans font-bold py-4 rounded-xl shadow-md shadow-teal-600/15 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          <span>Generating Estimate...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Request</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Success Ticket screen */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-6"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 text-teal-600 mb-6">
                      <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                    </div>

                    <h4 className="font-display font-bold text-2xl text-slate-900 mb-2">
                      Estimate Generated!
                    </h4>
                    <p className="font-sans text-slate-500 text-sm max-w-sm mx-auto mb-8">
                      Thank you, {submittedBooking.name}! We've saved your request. Check your inbox at <span className="font-semibold text-slate-800">{submittedBooking.email}</span> for your custom proposal.
                    </p>

                    {/* Booking Ticket Details */}
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs max-w-sm mx-auto text-left space-y-4 mb-8">
                      <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                        <span className="text-xs font-bold text-slate-400 uppercase">Quote Ticket</span>
                        <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {submittedBooking.status}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400 font-medium">Service Requested:</span>
                          <span className="text-slate-800 font-semibold">{submittedBooking.serviceType}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400 font-medium">Customer:</span>
                          <span className="text-slate-800 font-semibold">{submittedBooking.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400 font-medium">Phone number:</span>
                          <span className="text-slate-800 font-semibold">{submittedBooking.phone}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400 font-medium">Submitted At:</span>
                          <span className="text-slate-500">{submittedBooking.submittedAt}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSubmittedBooking(null)}
                      className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-6 py-2.5 rounded-xl text-sm transition-all cursor-pointer"
                    >
                      Book Another Service
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Local Storage Saved Bookings Tracker */}
        {savedBookings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-slate-50/50 border border-slate-100 rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center space-x-2.5">
                <ClipboardCheck className="w-5.5 h-5.5 text-teal-600" />
                <h4 className="font-display font-bold text-lg text-slate-800">
                  Your Booking Tracker ({savedBookings.length})
                </h4>
              </div>
              <span className="text-xs text-slate-500 font-medium">Syncing live in browser</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs relative flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-display font-semibold text-sm text-slate-900 leading-tight">
                          {booking.serviceType}
                        </h5>
                        <p className="font-sans text-[10px] text-slate-400 mt-1">
                          Ref: {booking.id.split('_')[1]}
                        </p>
                      </div>
                      <span className="text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        estimating
                      </span>
                    </div>

                    <div className="space-y-1 mt-4">
                      <p className="font-sans text-xs text-slate-600 flex justify-between">
                        <span className="text-slate-400">Date Logged:</span> {booking.submittedAt.split(',')[0]}
                      </p>
                      <p className="font-sans text-xs text-slate-600 flex justify-between">
                        <span className="text-slate-400">Phone Contact:</span> {booking.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-5">
                    <span className="text-[10px] text-teal-600 font-semibold flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Booking recorded
                    </span>
                    <button
                      onClick={() => deleteBooking(booking.id)}
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                      title="Cancel submission"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
