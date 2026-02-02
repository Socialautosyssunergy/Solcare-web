'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
  Download,
  ExternalLink,
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  const quickLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
  ];

  const services = [
    { href: '/services/cleaning', label: 'Panel Cleaning' },
    { href: '/services/inspection', label: 'Inspection & Audit' },
    { href: '/services/maintenance', label: 'Maintenance' },
    { href: '/services/repair', label: 'Repairs' },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-gray-50 text-gray-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-100/50 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Top wave decoration */}
      <div className="relative">
        <svg
          className="w-full h-16 md:h-24 text-white"
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 96V32c240 48 480 48 720 0s480-48 720 0v64H0z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Mobile Footer */}
      <div className="md:hidden relative z-10 px-4 pb-24">
        {/* App Download CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl p-6 mb-8 text-center shadow-xl"
        >
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/20 backdrop-blur 
                        flex items-center justify-center p-2">
            <Image
              src="/Solcare_logo.svg"
              alt="SolCare Logo"
              width={40}
              height={40}
              className="w-10 h-10"
            />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Get the Solcare App</h3>
          <p className="text-white/80 text-sm mb-4">Book solar services in seconds</p>
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white 
                     text-teal-600 rounded-xl font-semibold shadow-lg"
          >
            <Download className="w-5 h-5" />
            Download Now
          </a>
        </motion.div>

        {/* Brand */}
        <div className="flex items-center gap-3 mb-6">
          <Image
            src="/Solcare_logo.svg"
            alt="SolCare Logo"
            width={48}
            height={48}
            className="w-12 h-12"
          />
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">SolCare</h3>
            <p className="text-gray-500 text-sm">Solar Care Reimagined</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 mb-8 text-gray-600 text-sm">
          <a href="tel:+918818888888" className="flex items-center gap-3 hover:text-teal-600 transition-colors">
            <Phone className="w-4 h-4 text-teal-500" />
            +91 881-888-8888
          </a>
          <a href="mailto:support@solcare.com" className="flex items-center gap-3 hover:text-teal-600 transition-colors">
            <Mail className="w-4 h-4 text-teal-500" />
            support@solcare.com
          </a>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-teal-500" />
            Indore, Madhya Pradesh
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-600 text-sm hover:text-teal-600 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Services</h4>
            <ul className="space-y-2">
              {services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-600 text-sm hover:text-teal-600 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3 mb-8">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white shadow-md rounded-xl flex items-center justify-center 
                         text-gray-600 hover:text-teal-600 hover:shadow-lg transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-gray-200 text-center text-gray-500 text-xs">
          <p>© 2025 Solcare. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <Link href="/terms" className="hover:text-gray-900 transition-colors">Terms</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-gray-900 transition-colors">Privacy</Link>
          </div>
        </div>
      </div>

      {/* Desktop Footer */}
      <div className="hidden md:block relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section - CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl p-8 mb-16 flex items-center justify-between shadow-xl shadow-teal-500/20"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur 
                          flex items-center justify-center p-2">
              <Image
                src="/Solcare_logo.svg"
                alt="SolCare Logo"
                width={48}
                height={48}
                className="w-12 h-12"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Ready to maximize your solar investment?</h3>
              <p className="text-white/80">Download the app and get 20% off your first service</p>
            </div>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 bg-white 
                     text-teal-600 rounded-xl font-semibold shadow-lg 
                     hover:shadow-xl transition-shadow"
          >
            <Download className="w-5 h-5" />
            Get the App
            <ExternalLink className="w-4 h-4 ml-1" />
          </motion.a>
        </motion.div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/Solcare_logo.svg"
                alt="SolCare Logo"
                width={56}
                height={56}
                className="w-14 h-14"
              />
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">SolCare</h3>
                <p className="text-gray-500 text-sm">Solar Care Reimagined</p>
              </div>
            </div>

            <p className="text-gray-600 max-w-sm leading-relaxed">
              India&apos;s leading solar maintenance platform. Professional cleaning, inspection & 
              maintenance for residential and commercial solar systems.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-gray-600">
              <a href="tel:+918818888888" className="flex items-center gap-3 hover:text-teal-600 transition-colors">
                <Phone className="w-4 h-4 text-teal-500" />
                +91 881-888-8888
              </a>
              <a href="mailto:support@solcare.com" className="flex items-center gap-3 hover:text-teal-600 transition-colors">
                <Mail className="w-4 h-4 text-teal-500" />
                support@solcare.com
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-teal-500" />
                Indore, Madhya Pradesh, India
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-gray-600 hover:text-teal-600 transition-colors flex items-center group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 
                                         group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-gray-600 hover:text-teal-600 transition-colors flex items-center group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 
                                         group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-600 text-sm mb-4">Get solar tips & exclusive offers</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white rounded-xl text-gray-900 placeholder-gray-400 
                         focus:outline-none focus:ring-2 focus:ring-teal-500/50 border border-gray-200 shadow-sm"
                required
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={subscribed}
                className={`w-full px-6 py-3 rounded-xl font-semibold transition-all ${
                  subscribed
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/30'
                }`}
              >
                {subscribed ? '✓ Subscribed!' : 'Subscribe'}
              </motion.button>
            </form>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 bg-white shadow-md rounded-xl flex items-center justify-center 
                             text-gray-600 hover:text-teal-600 hover:shadow-lg transition-all"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex items-center justify-between">
          <p className="text-gray-500 text-sm">
            © 2025 Solcare by Autosys Synergy Pvt Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <Link href="/terms" className="hover:text-gray-900 transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-gray-900 transition-colors">Privacy Policy</Link>
            <div className="flex items-center gap-2 text-teal-600">
              <span className="w-6 h-6 rounded bg-teal-50 flex items-center justify-center text-xs font-bold">
                ISO
              </span>
              <span>Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
