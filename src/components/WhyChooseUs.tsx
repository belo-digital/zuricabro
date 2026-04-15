import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  ClockIcon,
  AwardIcon,
  BadgeDollarSignIcon } from
'lucide-react';
const reasons = [
{
  icon: ShieldCheckIcon,
  title: 'NCA Registered & Certified',
  description:
  'Fully licensed and compliant with all National Construction Authority regulations.'
},
{
  icon: ClockIcon,
  title: 'On-Time Delivery Guarantee',
  description:
  'We commit to deadlines and deliver projects on schedule, every time.'
},
{
  icon: AwardIcon,
  title: 'Quality Materials & Workmanship',
  description:
  'We use only premium materials and employ skilled craftsmen for lasting results.'
},
{
  icon: BadgeDollarSignIcon,
  title: 'Transparent Pricing',
  description:
  'No hidden costs. Detailed quotes and clear communication throughout your project.'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    x: -20
  },
  visible: {
    opacity: 1,
    x: 0
  }
};
export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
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
            }}>
            
            <p className="text-[#C4703F] font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6">
              Building Trust Through Excellence
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              For over a decade, Zuri Cabro has been the trusted construction
              partner for property developers, businesses, and homeowners across
              Kenya. Here's why clients choose us.
            </p>

            {/* Visual Element */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2D3436] to-[#1C1C1C]">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23C4703F' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
                  }} />
                
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl md:text-7xl font-bold text-white mb-2">
                    12+
                  </div>
                  <div className="text-[#C4703F] uppercase tracking-wider font-semibold">
                    Years of Excellence
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Reasons List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            className="space-y-6">
            
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  variants={itemVariants}
                  className="flex gap-5 p-6 bg-white rounded-xl border border-gray-200">
                  
                  <div className="flex-shrink-0 w-14 h-14 bg-[#C4703F]/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-7 h-7 text-[#C4703F]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1C1C1C] mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-gray-600">{reason.description}</p>
                  </div>
                </motion.div>);

            })}
          </motion.div>
        </div>
      </div>
    </section>);

}