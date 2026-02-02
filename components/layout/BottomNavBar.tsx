'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Sparkles,
  ShoppingCart,
  Calendar,
  Menu,
  X,
  Download,
} from 'lucide-react';

interface ConversionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'cart' | 'bookings';
}

function ConversionModal({ isOpen, onClose, type }: ConversionModalProps) {
  const content = {
    cart: {
      title: 'Manage Your Cart',
      message: 'Manage your cart and complete purchases in the Solcare app.',
      icon: <ShoppingCart className="w-16 h-16 text-teal-600" />,
    },
    bookings: {
      title: 'Track Your Bookings',
      message: 'Track your bookings and service history in the Solcare app.',
      icon: <Calendar className="w-16 h-16 text-teal-600" />,
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-white rounded-2xl shadow-2xl max-w-sm mx-auto"
          >
            <div className="p-6 text-center">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                {content[type].icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {content[type].title}
              </h3>
              <p className="text-gray-600 mb-6">
                {content[type].message}
              </p>

              {/* CTA Button */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-200 shadow-lg shadow-teal-500/30"
              >
                <Download className="w-5 h-5" />
                <span>Download on Google Play</span>
              </motion.a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface MorePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

function MorePanel({ isOpen, onClose }: MorePanelProps) {
  const pathname = usePathname();

  const moreLinks = [
    { href: '/about', label: 'About', icon: <Sparkles className="w-5 h-5" /> },
    { href: '/blog', label: 'Blog', icon: <Sparkles className="w-5 h-5" /> },
    { href: '/contact', label: 'Contact', icon: <Sparkles className="w-5 h-5" /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white rounded-t-3xl shadow-2xl"
            style={{ paddingBottom: '80px' }} // Space for bottom nav
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">More</h3>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Links */}
              <div className="space-y-2">
                {moreLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 ${
                        isActive
                          ? 'bg-teal-50 text-teal-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {link.icon}
                      <span className="font-medium">{link.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Download App CTA */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-full font-medium mt-6 shadow-lg shadow-teal-500/30"
              >
                <Download className="w-5 h-5" />
                <span>Download Solcare App</span>
              </motion.a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function BottomNavBar() {
  const pathname = usePathname();
  const [conversionModal, setConversionModal] = useState<{
    isOpen: boolean;
    type: 'cart' | 'bookings';
  }>({ isOpen: false, type: 'cart' });
  const [morePanelOpen, setMorePanelOpen] = useState(false);

  const tabs = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      href: '/',
      action: null,
    },
    {
      id: 'services',
      label: 'Services',
      icon: Sparkles,
      href: '/services',
      action: null,
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: ShoppingCart,
      href: null,
      action: () => setConversionModal({ isOpen: true, type: 'cart' }),
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: Calendar,
      href: null,
      action: () => setConversionModal({ isOpen: true, type: 'bookings' }),
    },
    {
      id: 'more',
      label: 'More',
      icon: Menu,
      href: null,
      action: () => setMorePanelOpen(true),
    },
  ];

  const isTabActive = (tabId: string, href: string | null) => {
    if (href) {
      return pathname === href;
    }
    if (tabId === 'more') {
      return ['/about', '/blog', '/contact'].includes(pathname);
    }
    return false;
  };

  return (
    <>
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 shadow-lg"
      >
        <div className="flex items-center justify-around h-16 px-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = isTabActive(tab.id, tab.href);

            const handleClick = (e: React.MouseEvent) => {
              if (tab.action) {
                e.preventDefault();
                tab.action();
              }
            };

            const content = (
              <>
                <motion.div
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  className="relative"
                >
                  <Icon
                    className={`w-6 h-6 transition-colors duration-200 ${
                      isActive ? 'text-blue-600' : 'text-gray-400'
                    }`}
                  />
                </motion.div>
                <motion.span
                  animate={{
                    color: isActive ? 'rgb(37, 99, 235)' : 'rgb(156, 163, 175)',
                    fontWeight: isActive ? 600 : 500,
                  }}
                  transition={{ duration: 0.2 }}
                  className="text-xs mt-1.5"
                >
                  {tab.label}
                </motion.span>
              </>
            );

            return tab.href ? (
              <Link
                key={tab.id}
                href={tab.href}
                className="relative flex flex-col items-center justify-center flex-1 py-2 transition-transform active:scale-95"
              >
                {content}
              </Link>
            ) : (
              <button
                key={tab.id}
                onClick={handleClick}
                className="relative flex flex-col items-center justify-center flex-1 py-2 transition-transform active:scale-95"
              >
                {content}
              </button>
            );
          })}
        </div>
      </motion.nav>

      {/* Conversion Modal */}
      <ConversionModal
        isOpen={conversionModal.isOpen}
        onClose={() => setConversionModal({ ...conversionModal, isOpen: false })}
        type={conversionModal.type}
      />

      {/* More Panel */}
      <MorePanel isOpen={morePanelOpen} onClose={() => setMorePanelOpen(false)} />
    </>
  );
}
