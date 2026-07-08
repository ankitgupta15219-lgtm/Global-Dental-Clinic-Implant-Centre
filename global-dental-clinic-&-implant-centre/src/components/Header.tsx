import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { CLINIC_INFO } from '../data';

interface HeaderProps {
  onOpenBookings: () => void;
  bookingCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBookings, bookingCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Procedure', href: '#procedure' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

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
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-brand-950 text-brand-100 text-xs py-2 px-4 hidden md:flex justify-between items-center z-50 relative border-b border-brand-900">
        <div className="flex items-center space-x-6 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5">
              <LucideIcon name="MapPin" className="text-brand-400" size={14} />
              {CLINIC_INFO.addressShort}
            </span>
            <span className="flex items-center gap-1.5">
              <LucideIcon name="Clock" className="text-brand-400" size={14} />
              Mon - Sat: 10:00 AM - 8:30 PM
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 text-yellow-400 font-medium">
              <LucideIcon name="Star" className="fill-current text-yellow-400" size={12} />
              {CLINIC_INFO.gRating} Rating (339 Reviews)
            </span>
            <span className="text-brand-300">|</span>
            <a href={`tel:${CLINIC_INFO.rawPhone}`} className="hover:text-white transition flex items-center gap-1">
              <LucideIcon name="Phone" className="text-brand-400 animate-pulse" size={12} />
              Call: {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        id="app-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-brand-100'
            : 'bg-white py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-500 flex items-center justify-center text-white shadow-md shadow-brand-200 group-hover:scale-105 transition-all duration-300">
              <LucideIcon name="HeartPulse" className="text-white" size={22} />
            </div>
            <div>
              <span className="font-display font-bold text-lg leading-tight block text-brand-950 group-hover:text-brand-600 transition-colors">
                Global Dental
              </span>
              <span className="text-xs text-slate-500 font-medium tracking-wide uppercase block -mt-1">
                &amp; Implant Centre
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50/50 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Button & Active bookings badge */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onOpenBookings}
              className="relative p-2 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors flex items-center gap-1.5 border border-slate-100"
              title="My Appointments"
            >
              <LucideIcon name="Calendar" size={18} />
              <span className="text-xs font-semibold hidden md:inline">My Visits</span>
              {bookingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce border-2 border-white">
                  {bookingCount}
                </span>
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 hover:shadow-lg hover:shadow-brand-200 flex items-center gap-1.5"
            >
              <LucideIcon name="PhoneCall" size={14} />
              Book Appointment
            </a>
          </div>

          {/* Mobile Actions Container */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenBookings}
              className="relative p-2 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors flex items-center"
            >
              <LucideIcon name="Calendar" size={20} />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white">
                  {bookingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              <LucideIcon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-b border-brand-100 shadow-inner z-30 relative overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-4 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-brand-50 transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CLINIC_INFO.rawPhone}`}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-medium transition"
                >
                  <LucideIcon name="Phone" size={16} />
                  Call: {CLINIC_INFO.phone}
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-xl font-medium shadow-md shadow-brand-100 transition"
                >
                  <LucideIcon name="PhoneCall" size={16} />
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
