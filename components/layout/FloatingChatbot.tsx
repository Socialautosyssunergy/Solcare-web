'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, MessageCircle } from 'lucide-react';
import Image from 'next/image';

interface ChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function ChatbotModal({ isOpen, onClose }: ChatbotModalProps) {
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
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-[60] bg-white rounded-2xl shadow-2xl max-w-sm mx-auto overflow-hidden"
          >
            {/* Gradient Header */}
            <div className="bg-[#1e3a8a] p-6 relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Mascot Image Placeholder */}
              <div className="flex justify-center mb-4">
                {/* TODO: Replace with actual AI chatbot mascot from app screenshots (cute robot character) */}
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white text-center">
                Meet Our AI Assistant!
              </h3>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-gray-700 text-center mb-6 leading-relaxed">
                Need help? Our AI Assistant is ready to answer your questions, 
                book services, and provide instant support in the Solcare app!
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3 text-sm text-gray-600">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-xs">✓</span>
                  </div>
                  <span>24/7 instant support</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-gray-600">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-xs">✓</span>
                  </div>
                  <span>Book services in seconds</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-gray-600">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-xs">✓</span>
                  </div>
                  <span>Get personalized recommendations</span>
                </div>
              </div>

              {/* CTA Button */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white px-6 py-3.5 rounded-full font-medium transition-all duration-200 shadow-lg shadow-teal-500/30"
              >
                <Download className="w-5 h-5" />
                <span>Download Solcare App</span>
              </motion.a>

              <p className="text-xs text-gray-500 text-center mt-4">
                Available on Google Play Store
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function FloatingChatbot() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20,
          delay: 0.5,
        }}
        whileHover={{
          scale: 1.1,
          rotate: [0, -5, 5, -5, 0],
          transition: { duration: 0.5 },
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 group"
        aria-label="Open AI Chatbot"
      >
        {/* Pulse Animation Background */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 bg-[#1e3a8a] rounded-full blur-xl"
        />

        {/* Chatbot Button - Matches app mascot design */}
        <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl shadow-2xl shadow-blue-900/30 flex items-center justify-center border-2 border-blue-100">
          {/* TODO: Replace with actual AI chatbot mascot image from app screenshots (cute robot character) */}
          <div className="w-12 h-12 md:w-14 md:h-14 bg-[#1e3a8a] rounded-xl flex items-center justify-center">
            <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
          </div>
          
          {/* Active indicator dot */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.8, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"
          />
        </div>

        {/* Tooltip */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap shadow-xl pointer-events-none hidden md:block"
        >
          Need help? Chat with our AI!
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
            <div className="border-6 border-transparent border-l-gray-900" style={{ borderWidth: '6px' }} />
          </div>
        </motion.div>
      </motion.button>

      {/* Chatbot Modal */}
      <ChatbotModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
