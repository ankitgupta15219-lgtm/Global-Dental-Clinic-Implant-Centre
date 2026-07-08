import React from 'react';
import { CLINIC_INFO, SERVICES } from '../data';
import { LucideIcon } from './LucideIcon';

export const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Procedure', href: '#procedure' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const footerServices = SERVICES.slice(0, 6); // Take first 6 services for clean list

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-500 flex items-center justify-center text-white shadow-md">
                <LucideIcon name="HeartPulse" size={22} />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg leading-tight block">
                  Global Dental
                </span>
                <span className="text-xs text-slate-400 font-semibold tracking-wide uppercase block -mt-1">
                  &amp; Implant Centre
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Top-rated modern implantology, micro-root canal, and cosmetic smile correction in Lalpur, Ranchi. Dedicated to safe, clinical precision and comfortable dental experiences.
            </p>

            {/* Rating trust */}
            <div className="flex items-center gap-2 pt-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <LucideIcon key={i} name="Star" className="fill-current text-yellow-400" size={12} />
                ))}
              </div>
              <span className="text-xs text-slate-300 font-bold">
                {CLINIC_INFO.gRating}/5 Rating ({CLINIC_INFO.reviewCount} Reviews)
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-white text-xs sm:text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-white hover:underline transition-colors block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-xs sm:text-sm uppercase tracking-wider">
              Clinical Specialities
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {footerServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, '#services')}
                    className="hover:text-white transition-colors block"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Address */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-xs sm:text-sm uppercase tracking-wider">
              Ranchi Clinic Address
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {CLINIC_INFO.address}
            </p>
            <div className="space-y-2.5 pt-2 text-xs sm:text-sm">
              <a
                href={`tel:${CLINIC_INFO.rawPhone}`}
                className="flex items-center gap-2 hover:text-white transition-colors text-brand-400 font-bold"
              >
                <LucideIcon name="PhoneCall" size={14} />
                +91 {CLINIC_INFO.phone}
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <LucideIcon name="Clock" size={14} className="shrink-0 mt-0.5 text-slate-500" />
                <div>
                  <p className="font-semibold text-slate-300">Mon - Sat: 10am - 8:30pm</p>
                  <p className="text-[11px]">Sun: 10:30am - 2:30pm</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom divider & copyright */}
        <div className="pt-8 mt-12 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Global Dental Clinic &amp; Implant Centre. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span>Ranchi, Jharkhand</span>
            <span>&bull;</span>
            <a
              href="https://maps.google.com/?q=Global+Dental+Clinic+RS+Tower+Lalpur+Ranchi"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition"
            >
              Directions
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
