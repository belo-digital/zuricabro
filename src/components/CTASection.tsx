import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, ArrowRightIcon, CheckCircleIcon } from 'lucide-react';
const benefits = [
'Free consultation & site visit',
'Detailed project quotation',
'No obligation to proceed'];

export function CTASection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#FAFAF8] relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C4703F' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6
            }}
            className="bg-[#1C1C1C] rounded-2xl p-8 md:p-12 lg:p-16 text-center">
            
            <p className="text-[#C4703F] font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              Start Your Project Today
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Build Your Vision?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss your construction project. Get a free consultation
              and detailed quote from our expert team. No obligation, just
              honest advice.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
              {benefits.map((benefit) =>
              <div
                key={benefit}
                className="flex items-center gap-2 text-gray-300">
                
                  <CheckCircleIcon className="w-5 h-5 text-[#C4703F]" />
                  <span>{benefit}</span>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:info@zuricabro.co.ke"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C4703F] text-white font-semibold rounded hover:bg-[#D4845A] transition-colors group">
                
                Get a Free Quote
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+254721879898"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded hover:border-white/40 hover:bg-white/5 transition-colors">
                
                <PhoneIcon className="w-5 h-5" />
                +254 721 879 898
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}