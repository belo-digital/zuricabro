import React from 'react';
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon } from
'lucide-react';
const quickLinks = [
{
  label: 'Services',
  href: '#services'
},
{
  label: 'Projects',
  href: '#projects'
},
{
  label: 'Why Choose Us',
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

const services = [
'Residential Construction',
'Commercial Buildings',
'Road & Infrastructure',
'Renovations',
'Turnkey Solutions',
'Project Consulting'];

export function Footer() {
  return (
    <footer className="bg-[#1C1C1C] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#C4703F] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">ZC</span>
              </div>
              <div>
                <span className="font-bold text-lg text-white">Zuri Cabro</span>
                <span className="text-xs text-gray-500 block -mt-1">Ltd</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Building Kenya's future with quality construction services since
              2012. Your trusted partner for residential, commercial, and
              infrastructure projects.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#C4703F] hover:text-white transition-colors"
                aria-label="Facebook">
                
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#C4703F] hover:text-white transition-colors"
                aria-label="Instagram">
                
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#C4703F] hover:text-white transition-colors"
                aria-label="LinkedIn">
                
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#C4703F] hover:text-white transition-colors"
                aria-label="Twitter">
                
                <TwitterIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) =>
              <li key={link.label}>
                  <a
                  href={link.href}
                  className="text-gray-400 hover:text-[#C4703F] transition-colors">
                  
                    {link.label}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) =>
              <li key={service}>
                  <span className="text-gray-400">{service}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-[#C4703F] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Thika Business Centre
                  <br />
                  Thika, Kiambu County
                  <br />
                  Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="w-5 h-5 text-[#C4703F] flex-shrink-0" />
                <a
                  href="tel:+254721879898"
                  className="text-gray-400 hover:text-[#C4703F] transition-colors">
                  
                  +254 721 879 898
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="w-5 h-5 text-[#C4703F] flex-shrink-0" />
                <a
                  href="mailto:info@zuricabro.co.ke"
                  className="text-gray-400 hover:text-[#C4703F] transition-colors">
                  
                  info@zuricabro.co.ke
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm text-center md:text-left">
            © 2026 Zuri Cabro Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm">
            <span className="text-gray-500">NCA Reg: NCA/2024/XXXX</span>
            <span className="text-gray-600">|</span>
            <a
              href="#"
              className="text-gray-500 hover:text-[#C4703F] transition-colors">
              
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-[#C4703F] transition-colors">
              
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}