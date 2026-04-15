import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, CalendarIcon, ArrowRightIcon } from 'lucide-react';
const projects = [
{
  title: 'Kilimani Luxury Apartments',
  location: 'Nairobi',
  type: 'Residential',
  year: '2023',
  color: 'from-[#C4703F] to-[#8B4513]'
},
{
  title: 'Mombasa Road Commercial Park',
  location: 'Nairobi',
  type: 'Commercial',
  year: '2024',
  color: 'from-[#2D3436] to-[#1C1C1C]'
},
{
  title: 'Diani Beach Resort Extension',
  location: 'Kwale',
  type: 'Hospitality',
  year: '2023',
  color: 'from-[#D4845A] to-[#C4703F]'
},
{
  title: 'Nakuru Industrial Warehouse',
  location: 'Nakuru',
  type: 'Industrial',
  year: '2024',
  color: 'from-[#4A5568] to-[#2D3436]'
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
export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-[#F5F3EF]">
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
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          
          <div className="max-w-2xl mb-6 md:mb-0">
            <p className="text-[#C4703F] font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              Featured Projects
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1C1C]">
              Our Work Speaks for Itself
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#C4703F] font-semibold hover:gap-3 transition-all">
            
            View All Projects
            <ArrowRightIcon className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {projects.map((project) =>
          <motion.article
            key={project.title}
            variants={itemVariants}
            className="group relative overflow-hidden rounded-xl cursor-pointer">
            
              {/* Placeholder Image with Gradient */}
              <div
              className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative`}>
              
                {/* Pattern Overlay */}
                <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }} />
              

                {/* Content Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Project Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-xs font-semibold uppercase tracking-wider">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#D4845A] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1">
                      <MapPinIcon className="w-4 h-4" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4" />
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </motion.div>
      </div>
    </section>);

}