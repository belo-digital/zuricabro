import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { StarIcon, QuoteIcon } from 'lucide-react';
const testimonials = [
{
  quote:
  'Zuri Cabro delivered our apartment complex in Westlands on time and within budget. Exceptional quality and professionalism throughout the entire project.',
  author: 'James Mwangi',
  role: 'Property Developer',
  location: 'Nairobi'
},
{
  quote:
  'Their cabro paving work on our commercial property was outstanding. Professional team from start to finish. Highly recommend for any infrastructure project.',
  author: 'Amina Hassan',
  role: 'Business Owner',
  location: 'Mombasa'
},
{
  quote:
  "We chose Zuri Cabro for our home renovation in Karen and couldn't be happier. They transformed our space beautifully while respecting our budget.",
  author: 'David & Sarah Ochieng',
  role: 'Homeowners',
  location: 'Nairobi'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0
  }
};
export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#2D3436]">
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
          className="text-center max-w-2xl mx-auto mb-16">
          
          <p className="text-[#C4703F] font-semibold text-sm uppercase tracking-[0.2em] mb-4">
            Client Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {testimonials.map((testimonial) =>
          <motion.div
            key={testimonial.author}
            variants={itemVariants}
            className="relative p-8 bg-[#1C1C1C] rounded-xl">
            
              {/* Quote Icon */}
              <QuoteIcon className="w-10 h-10 text-[#C4703F]/30 mb-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) =>
              <StarIcon
                key={i}
                className="w-5 h-5 text-[#C4703F] fill-current" />

              )}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C4703F]/20 flex items-center justify-center">
                  <span className="text-[#C4703F] font-bold text-lg">
                    {testimonial.author.
                  split(' ').
                  map((n) => n[0]).
                  join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {testimonial.role}, {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}