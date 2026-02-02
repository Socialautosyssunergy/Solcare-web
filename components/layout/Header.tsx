'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Bell, User, Search, Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/for-providers', label: 'For Providers' },
    { href: '/blog', label: 'Blog' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-lg shadow-gray-200/20'
            : 'bg-transparent'
        }`}
      >
        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="px-4 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/Solcare_logo.svg"
                alt="SolCare Logo"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="text-gray-900 font-bold text-xl">SolCare</span>
            </Link>

            {/* Mobile menu button */}
            <div className="flex items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center text-gray-700 transition-colors"
              >
                <Bell className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center text-gray-700 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="px-4 pb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl text-gray-900 placeholder-gray-400 
                         focus:outline-none focus:ring-2 focus:ring-teal-500/50 border border-gray-200"
              />
            </div>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3 group">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <Image
                    src="/Solcare_logo.svg"
                    alt="SolCare Logo"
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                </motion.div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">SolCare</span>
                  <p className="text-xs text-gray-500 -mt-1">Solar Care Reimagined</p>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="flex items-center space-x-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="relative px-5 py-2.5 group"
                    >
                      <span
                        className={`relative z-10 transition-colors duration-200 font-medium ${
                          isActive 
                            ? 'text-teal-600' 
                            : 'text-gray-600 group-hover:text-gray-900'
                        }`}
                      >
                        {link.label}
                      </span>
                      {isActive && (
                        <motion.div
                          layoutId="navbar-indicator"
                          className="absolute inset-0 bg-teal-50 rounded-xl border border-teal-200"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      {/* Hover glow */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-r from-teal-50 to-emerald-50 
                                  rounded-xl"
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* CTA Button */}
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-emerald-500 
                           text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 
                           shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50
                           overflow-hidden group"
                >
                  {/* Shimmer effect */}
                  <motion.div
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <Download className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Get the App</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-gray-900/20 backdrop-blur-sm"
            />

            {/* Menu panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-80 bg-white 
                        border-l border-gray-200 shadow-2xl"
            >
              <div className="p-6 pt-20">
                {/* Nav links */}
                <nav className="space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                          pathname === link.href
                            ? 'bg-teal-50 text-teal-600'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8"
                >
                  <Link
                    href="https://play.google.com/store"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full 
                             bg-gradient-to-r from-teal-500 to-emerald-500 
                             text-white px-6 py-4 rounded-xl font-semibold
                             shadow-lg shadow-teal-500/30"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download App</span>
                  </Link>
                </motion.div>

                {/* User actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex gap-4"
                >
                  <button className="flex-1 flex items-center justify-center gap-2 
                                   bg-gray-100 hover:bg-gray-200 rounded-xl py-3 text-gray-700 transition-colors">
                    <User className="w-5 h-5" />
                    <span>Profile</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 
                                   bg-gray-100 hover:bg-gray-200 rounded-xl py-3 text-gray-700 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span>Alerts</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-[120px] md:h-20" />
    </>
  );
}
