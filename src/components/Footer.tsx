import React from 'react';
import { Sparkles, Facebook, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { name: 'Facebook', icon: <Facebook className="w-5 h-5" />, href: 'https://facebook.com' },
    { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, href: 'https://instagram.com' },
    { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com' },
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: 'https://linkedin.com' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#why-choose-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Pricing Tiers', href: '#pricing' },
    { name: 'Book / Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 font-sans border-t border-slate-800">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Logo / Tagline Column */}
          <div className="md:col-span-5 space-y-6">
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="bg-teal-500 text-slate-950 p-2 rounded-xl group-hover:bg-teal-400 transition-colors">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Clean<span className="text-teal-400">Company</span>
              </span>
            </a>
            
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Professional cleaning services for residential homes, corporate workspaces, and apartment condos across Seattle. Done right, every time, with certified eco-friendly products and certified professionals.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-slate-400 p-2.5 rounded-xl transition-all duration-200"
                  aria-label={`Follow us on ${social.name}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 md:col-start-7 space-y-6">
            <h4 className="font-display font-semibold text-white text-base tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Brief */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-display font-semibold text-white text-base tracking-wide uppercase">
              Support Center
            </h4>
            <div className="space-y-4 text-sm">
              <p>
                Got questions? We are here to support your cleaning needs 7 days a week.
              </p>
              <div className="space-y-2 font-medium">
                <p className="text-white">
                  Call: <a href="tel:1-800-555-0199" className="text-teal-400 hover:underline">(800) 555-0199</a>
                </p>
                <p className="text-white">
                  Email: <a href="mailto:hello@cleancompany.com" className="text-teal-400 hover:underline">hello@cleancompany.com</a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright bar */}
      <div className="bg-slate-950 py-8 border-t border-slate-800/40 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2025 Clean Company. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-teal-500 fill-teal-500" /> for pristine living environments.
          </p>
        </div>
      </div>
    </footer>
  );
}
