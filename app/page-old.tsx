'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Download, Sparkles, Clock, Shield, MessageCircle, Video, Gift, ChevronDown, ChevronRight, Star, Play } from 'lucide-react';

// Animated counter component
function AnimatedCounter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const [count, setCount] = useState(from);
  const nodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTime: number | null = null;
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
            const current = Math.floor(from + (to - from) * progress);
            setCount(current);
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [from, to, duration]);

  return (
    <div ref={nodeRef} className="text-8xl md:text-9xl font-bold">
      {count}%
    </div>
  );
}

// Scene 1: Hero Section
function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video - Placeholder */}
      <div className="absolute inset-0 z-0">
        {/* TODO: Replace with actual video of clean solar panels */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-900">
          {/* Animated gradient overlay to simulate video */}
          <motion.div
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.3) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.3) 0%, transparent 50%)',
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
          />
        </div>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 text-center px-6 max-w-5xl"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
        >
          Solar Maintenance.
          <br />
          <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Reimagined.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto"
        >
          The Solcare app connects you to certified solar experts for cleaning and maintenance in just three taps.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl shadow-teal-500/50 transition-all"
        >
          {/* TODO: Replace with actual Google Play Badge image */}
          <Download className="w-6 h-6" />
          <span>Download on Google Play</span>
        </motion.a>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60"
      >
        <ChevronDown className="w-10 h-10" />
      </motion.div>
    </section>
  );
}

// Scene 2: The Continuous Scroll Stage
function ContinuousScrollStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Map scroll to different stages (0-0.33, 0.33-0.66, 0.66-1)
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 0, 0]);
  const stage2Opacity = useTransform(scrollYProgress, [0.25, 0.33, 0.58, 0.66], [0, 1, 1, 0]);
  const stage3Opacity = useTransform(scrollYProgress, [0.58, 0.66, 1], [0, 1, 1]);

  // Image scales and positions
  const dirtyPanelScale = useTransform(scrollYProgress, [0, 0.15, 0.33], [0.8, 1, 1.1]);
  const cleanPanelScale = useTransform(scrollYProgress, [0.33, 0.45, 0.66], [0.8, 1, 1.1]);
  const phoneScale = useTransform(scrollYProgress, [0.66, 0.75, 1], [0.5, 1, 1]);
  const phoneY = useTransform(scrollYProgress, [0.66, 0.75], [100, 0]);

  return (
    <div ref={containerRef} className="relative" style={{ height: '300vh' }}>
      {/* Sticky Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        
        {/* Sub-Scene 2A: The Problem (0% - 33%) */}
        <motion.div
          style={{ opacity: stage1Opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Dirty Panel Image - Placeholder */}
            <motion.div
              style={{ scale: dirtyPanelScale }}
              className="absolute inset-0"
            >
              {/* TODO: Replace with actual image of dirty solar panel */}
              <div className="w-full h-full bg-gradient-to-br from-amber-900 via-yellow-900 to-orange-900 opacity-60" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl">
              <motion.h2
                style={{ opacity: stage1Opacity }}
                className="text-5xl md:text-7xl font-bold text-white mb-8"
              >
                Your Dirty Panels
                <br />
                Are Costing You
              </motion.h2>
              
              <motion.div
                style={{ opacity: stage1Opacity }}
                className="flex flex-col items-center space-y-4"
              >
                <AnimatedCounter from={0} to={25} duration={2} />
                <p className="text-xl md:text-2xl text-red-400">
                  Efficiency Loss from Dust & Grime
                </p>
                <p className="text-lg text-gray-300 max-w-2xl">
                  Finding a trusted pro is a hassle... until now.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Sub-Scene 2B: The Solution (33% - 66%) */}
        <motion.div
          style={{ opacity: stage2Opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Clean Panel Image - Placeholder */}
            <motion.div
              style={{ scale: cleanPanelScale }}
              className="absolute inset-0"
            >
              {/* TODO: Replace with actual image of clean solar panel */}
              <div className="w-full h-full bg-gradient-to-br from-blue-900 via-teal-700 to-emerald-800" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMikiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
              
              {/* Shine effect */}
              <motion.div
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: 'easeInOut'
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
              />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl">
              <motion.h2
                style={{ opacity: stage2Opacity }}
                className="text-5xl md:text-7xl font-bold mb-8"
              >
                <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  The 3-Minute Solution
                </span>
              </motion.h2>
              
              <motion.p
                style={{ opacity: stage2Opacity }}
                className="text-2xl md:text-3xl text-white mb-12"
              >
                Book a verified pro instantly.
              </motion.p>

              <motion.div
                style={{ opacity: stage2Opacity }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
              >
                {[
                  { icon: Sparkles, title: 'Select Service', desc: 'Choose your service' },
                  { icon: Clock, title: 'Pick Time', desc: 'Book instantly' },
                  { icon: Shield, title: 'Pay & Relax', desc: 'Track in real-time' }
                ].map((step, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <step.icon className="w-12 h-12 text-teal-400 mx-auto mb-3" />
                    <h3 className="text-white font-bold mb-1">{step.title}</h3>
                    <p className="text-gray-300 text-sm">{step.desc}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Sub-Scene 2C: The App (66% - 100%) */}
        <motion.div
          style={{ opacity: stage3Opacity }}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-gray-900 to-black"
        >
          <div className="relative w-full h-full flex flex-col md:flex-row items-center justify-center gap-12 px-6">
            {/* Phone Mockup - Placeholder */}
            <motion.div
              style={{ scale: phoneScale, y: phoneY }}
              className="relative"
            >
              {/* TODO: Replace with actual phone mockup image */}
              <div className="relative w-[280px] h-[580px] bg-gray-800 rounded-[3rem] p-3 shadow-2xl border-8 border-gray-900">
                <div className="w-full h-full bg-gradient-to-b from-teal-50 to-white rounded-[2.3rem] overflow-hidden">
                  {/* Phone Screen Content - Placeholder for app screenshots */}
                  <div className="w-full h-full bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                    <Sparkles className="w-20 h-20 text-white" />
                  </div>
                </div>
                {/* Phone notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl" />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              style={{ opacity: stage3Opacity }}
              className="text-left max-w-md"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Everything You Need
                <br />
                <span className="text-teal-400">In One App</span>
              </h2>
              
              <div className="space-y-6">
                {[
                  { num: '1', title: 'Select Your Service', desc: 'Choose from cleaning, maintenance, repair, and more' },
                  { num: '2', title: 'Pick Your Time', desc: 'See available dates and book instantly' },
                  { num: '3', title: 'Pay & Relax', desc: 'Secure payment and real-time tracking' }
                ].map((step) => (
                  <div key={step.num} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {step.num}
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-1">{step.title}</h3>
                      <p className="text-gray-400 text-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Scene 3: Features Accordion
function FeaturesSection() {
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  const features = [
    {
      id: 'ai',
      icon: MessageCircle,
      title: 'AI Assistant',
      description: 'Have a problem? Get 24/7 answers from our AI Solar Assistant. It can troubleshoot issues and recommend services.',
      color: 'from-teal-500 to-teal-600'
    },
    {
      id: 'shorts',
      icon: Video,
      title: 'Solcare Shorts',
      description: 'Join the community! Watch and share solar tips, maintenance hacks, and success stories in our short-video feed.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'rewards',
      icon: Gift,
      title: 'Rewards Program',
      description: 'Earn reward points on every booking. Use your points for discounts on future services.',
      color: 'from-emerald-500 to-emerald-600'
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="py-20 px-6 bg-white"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 text-center"
        >
          More Than Just Bookings
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-xl text-gray-600 mb-12 text-center"
        >
          Powerful features that make solar care effortless
        </motion.p>

        <div className="space-y-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isExpanded = expandedFeature === feature.id;
            
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                layout
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              >
                <motion.button
                  layout
                  onClick={() => setExpandedFeature(isExpanded ? null : feature.id)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                      <p className="text-sm text-gray-500">Tap to learn more</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  </motion.div>
                </motion.button>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2">
                        <p className="text-gray-700 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

// Scene 4: Credibility Section
function CredibilitySection() {
  const testimonials = [
    { name: 'Rajesh Kumar', rating: 5, text: 'Best solar maintenance service! Very professional and efficient. My panels are performing 30% better!', location: 'Indore' },
    { name: 'Priya Sharma', rating: 5, text: 'The app makes booking so easy. Highly recommended! The AI assistant is incredibly helpful.', location: 'Mumbai' },
    { name: 'Amit Patel', rating: 5, text: 'Great service, my panels are performing better than ever. Worth every rupee!', location: 'Ahmedabad' },
    { name: 'Sneha Reddy', rating: 5, text: 'Professional team, excellent results. The before/after difference is amazing!', location: 'Bangalore' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Part 1: Parent Company */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Powered by Solar Experts
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Solcare is the new-age service platform from <strong className="text-teal-600">Autosys Synergy Pvt Ltd</strong>, 
            a leader in the solar industry with years of proven expertise.
          </p>
          
          {/* TODO: Replace with actual Autosys Synergy logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-block"
          >
            <div className="w-48 h-20 bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl mx-auto flex items-center justify-center text-white font-bold text-2xl shadow-xl">
              AUTOSYS SYNERGY
            </div>
          </motion.div>
        </motion.div>

        {/* Part 2: Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">
            Trusted by Solar Owners Like You
          </h3>
          
          <div className="relative">
            <div className="flex overflow-x-auto space-x-6 pb-4 px-4 -mx-4 snap-x snap-mandatory scrollbar-hide cursor-grab active:cursor-grabbing">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="flex-shrink-0 w-[340px] bg-white rounded-2xl shadow-xl p-8 snap-center border border-gray-100"
                >
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

// Scene 5: Final CTA
function FinalCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="py-24 px-6 mb-20 md:mb-0"
    >
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-600 rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-12 md:p-16 text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Ready to Maximize Your
            <br />
            Solar Investment?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-teal-100 mb-12 max-w-2xl mx-auto"
          >
            Download the Solcare app today and take the guesswork out of solar maintenance.
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
            {/* QR Code - Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="hidden md:block"
            >
              {/* TODO: Replace with actual QR code linking to Play Store */}
              <div className="w-40 h-40 bg-white rounded-2xl p-4 shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 text-xs font-medium">QR Code</span>
                </div>
              </div>
              <p className="text-sm text-teal-100 mt-3">Scan to download</p>
            </motion.div>

            {/* Google Play Button */}
            <motion.a
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-teal-600 px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-3xl transition-all"
            >
              {/* TODO: Replace with actual Google Play Badge */}
              <Download className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xs text-gray-600 font-normal">GET IT ON</div>
                <div className="text-xl font-bold">Google Play</div>
              </div>
            </motion.a>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-teal-100 text-sm"
          >
            Join thousands of solar owners optimizing their investment
          </motion.p>
        </div>
      </div>
    </motion.section>
  );
}

// Main Homepage Component
export default function HomePage() {
  return (
    <main className="relative bg-white">
      <HeroSection />
      <ContinuousScrollStage />
      <FeaturesSection />
      <CredibilitySection />
      <FinalCTA />
    </main>
  );
}
