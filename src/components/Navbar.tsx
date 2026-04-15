import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon, XIcon, PhoneIcon } from 'lucide-react';
const navLinks = [
{
  label: 'Services',
  href: '#services'
},
{
  label: 'Projects',
  href: '#projects'
},
{
  label: 'Why Us',
  href: '#why-us'
},
{
  label: 'Testimonials',
  href: '#testimonials'
},
{
  label: 'Contact',
  href: '#contact'
}];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#C4703F] rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-lg">ZC</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-[#1C1C1C]">
                Zuri Cabro
              </span>
              <span className="text-xs text-gray-500 block -mt-1">Ltd</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#C4703F] transition-colors">
              
                {link.label}
              </a>
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+254721879898"
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#C4703F] transition-colors">
              
              <PhoneIcon className="w-4 h-4" />
              <span>+254 721 879 898</span>
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-[#C4703F] text-white text-sm font-semibold rounded hover:bg-[#D4845A] transition-colors">
              
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600"
            aria-label="Toggle menu">
            
            {mobileMenuOpen ?
            <XIcon className="w-6 h-6" /> :

            <MenuIcon className="w-6 h-6" />
            }
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-t border-gray-100">
          
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) =>
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-700 font-medium hover:text-[#C4703F] transition-colors">
              
                  {link.label}
                </a>
            )}
              <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3 bg-[#C4703F] text-white font-semibold rounded hover:bg-[#D4845A] transition-colors mt-4">
              
                Get a Quote
              </a>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}