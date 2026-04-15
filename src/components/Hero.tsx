import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, PhoneIcon } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#1C1C1C] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 40px,
            rgba(196, 112, 63, 0.1) 40px,
            rgba(196, 112, 63, 0.1) 80px
          )`
          }} />
        
      </div>

      {/* Accent Shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#C4703F]/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          {/* Label */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6
            }}
            className="text-[#C4703F] font-semibold text-sm uppercase tracking-[0.2em] mb-6">
            
            Construction Excellence Since 2012
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.1
            }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
            
            Building Kenya's Future,{' '}
            <span className="text-[#C4703F]">One Project</span> at a Time
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl">
            
            Premium construction services across Nairobi, Mombasa, and beyond.
            From residential homes to commercial complexes, we deliver quality
            craftsmanship that stands the test of time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.3
            }}
            className="flex flex-col sm:flex-row gap-4">
            
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C4703F] text-white font-semibold rounded hover:bg-[#D4845A] transition-colors group">
              
              Start Your Project
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+254721879898"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded hover:border-white/40 hover:bg-white/5 transition-colors">
              
              <PhoneIcon className="w-5 h-5" />
              Call Us Now
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 0.6,
              delay: 0.5
            }}
            className="mt-16 pt-8 border-t border-white/10">
            
            <p className="text-gray-500 text-sm mb-4">
              Trusted by leading developers across Kenya
            </p>
            <div className="flex flex-wrap gap-8 items-center">
              <div className="text-white/60 font-semibold">NCA Certified</div>
              <div className="text-white/60 font-semibold">ISO 9001:2015</div>
              <div className="text-white/60 font-semibold">KEBS Compliant</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2">
        
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{
              y: [0, 8, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity
            }}
            className="w-1.5 h-1.5 bg-[#C4703F] rounded-full" />
          
        </div>
      </motion.div>
    </section>);

}