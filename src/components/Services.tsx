import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  Building2Icon,
  TruckIcon,
  HammerIcon,
  BriefcaseIcon,
  ClipboardCheckIcon,
  ArrowRightIcon,
  StarIcon } from
'lucide-react';
const services = [
{
  icon: HomeIcon,
  title: 'Residential Construction',
  description:
  'Custom homes, apartments, and townhouses built to your specifications with premium finishes.',
  premium: false
},
{
  icon: Building2Icon,
  title: 'Commercial Buildings',
  description:
  'Office parks, retail spaces, and warehouses designed for functionality and aesthetic appeal.',
  premium: false
},
{
  icon: TruckIcon,
  title: 'Road & Infrastructure',
  description:
  'Cabro paving, road works, and drainage systems built to last with quality materials.',
  premium: false
},
{
  icon: HammerIcon,
  title: 'Renovations & Remodeling',
  description:
  'Transform and modernize existing properties with expert craftsmanship and attention to detail.',
  premium: false
},
{
  icon: BriefcaseIcon,
  title: 'Turnkey Solutions',
  description:
  "Complete design-to-finish project management. We handle everything so you don't have to.",
  premium: true
},
{
  icon: ClipboardCheckIcon,
  title: 'Project Consulting',
  description:
  'Feasibility studies, cost estimation, and NCA compliance guidance for your projects.',
  premium: true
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
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0
  }
};
export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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
          className="max-w-2xl mb-16">
          
          <p className="text-[#C4703F] font-semibold text-sm uppercase tracking-[0.2em] mb-4">
            Our Services
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6">
            Comprehensive Construction Solutions
          </h2>
          <p className="text-gray-600 text-lg">
            From groundbreaking to grand opening, we offer end-to-end
            construction services tailored to the Kenyan market.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className={`relative p-8 bg-white rounded-lg border transition-shadow hover:shadow-lg ${service.premium ? 'border-[#C4703F]/30 ring-1 ring-[#C4703F]/20' : 'border-gray-200'}`}>
                
                {service.premium &&
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-[#C4703F]/10 rounded text-[#C4703F] text-xs font-semibold">
                    <StarIcon className="w-3 h-3 fill-current" />
                    Premium
                  </div>
                }
                <div
                  className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 ${service.premium ? 'bg-[#C4703F]' : 'bg-[#1C1C1C]'}`}>
                  
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#C4703F] font-semibold text-sm hover:gap-3 transition-all">
                  
                  Learn More
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </section>);

}