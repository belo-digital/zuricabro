import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2Icon,
  CalendarIcon,
  UsersIcon,
  MapPinIcon } from
'lucide-react';
const stats = [
{
  icon: Building2Icon,
  value: '250+',
  label: 'Projects Completed'
},
{
  icon: CalendarIcon,
  value: '12+',
  label: 'Years Experience'
},
{
  icon: UsersIcon,
  value: '98%',
  label: 'Client Satisfaction'
},
{
  icon: MapPinIcon,
  value: '6',
  label: 'Counties Served'
}];

export function Stats() {
  return (
    <section className="py-16 bg-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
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
                  duration: 0.6,
                  delay: index * 0.1
                }}
                className="text-center">
                
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#C4703F]/20 mb-4">
                  <Icon className="w-6 h-6 text-[#C4703F]" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </section>);

}