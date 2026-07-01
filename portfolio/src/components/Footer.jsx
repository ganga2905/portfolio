import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiHeart, FiArrowRight, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socials = [
    { icon: FiGithub, link: 'https://github.com', label: 'GitHub' },
    { icon: FiLinkedin, link: 'https://linkedin.com/in/ganga-k-811906380', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-[#03050b] pt-16 md:pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 mb-16 md:mb-20 text-center sm:text-left">
          {/* Column 1: Intro & Contact */}
          <div className="space-y-8 flex flex-col items-center sm:items-start">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-green-500 tracking-tight transition-transform hover:scale-105 inline-block">Ganga K</h2>
              <p className="text-gray-400 leading-relaxed max-w-xs mx-auto sm:mx-0 text-sm md:text-base">
                Motivated MERN Stack Developer building dynamic, responsive, and scalable web applications.
              </p>
            </div>

            <div className="space-y-3 w-full max-w-xs">
              <div className="flex items-center space-x-4 p-3.5 bg-[#0a0f1f]/60 rounded-2xl border border-white/5 group hover:border-green-500/30 transition-all duration-300">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all duration-500 flex-shrink-0">
                  <FiMail size={16} />
                </div>
                <span className="text-[12px] md:text-sm text-gray-300 font-medium truncate">gayathriganga04@gmail.com</span>
              </div>
              <div className="flex items-center space-x-4 p-3.5 bg-[#0a0f1f]/60 rounded-2xl border border-white/5 group hover:border-green-500/30 transition-all duration-300">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all duration-500 flex-shrink-0">
                  <FiMapPin size={16} />
                </div>
                <span className="text-[12px] md:text-sm text-gray-300 font-medium tracking-wide">Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6 md:space-y-8">
            <h3 className="text-lg font-bold text-white tracking-wide">Quick Links</h3>
            <ul className="space-y-3 md:space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="group flex items-center justify-center sm:justify-start text-gray-400 hover:text-green-400 transition-colors duration-300 text-[13px] md:text-sm font-medium"
                  >
                    <FiArrowRight size={14} className="mr-2 opacity-50 group-hover:translate-x-1 group-hover:opacity-100 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social & Connect */}
          <div className="space-y-8 col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white tracking-wide">Connect With Me</h3>
              <p className="text-gray-400 leading-relaxed text-[13px] md:text-sm max-w-sm mx-auto sm:mx-0">
                Let's connect and create something amazing together. Reach out for collaborations or inquiries.
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-start space-x-4">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  whileHover={{ y: -5, backgroundColor: 'rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.3)' }}
                  className="p-4 bg-[#0a0f1f]/80 rounded-2xl border border-white/5 text-gray-400 hover:text-green-400 transition-all duration-300 shadow-lg"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 relative">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[11px] md:text-[13px] text-gray-500 font-medium order-2 md:order-1 text-center md:text-left">
            <p>© {currentYear} Ganga K. All rights reserved.</p>
            <div className="flex items-center space-x-1.5 p-1 bg-white/[0.02] rounded-full px-3 border border-white/5">
              <span className="opacity-70">Built with</span>
              <FiHeart className="text-green-500 fill-green-500 animate-pulse text-[10px]" />
              <span className="opacity-70">using React & Tailwind</span>
            </div>
          </div>

          {/* Back to Top Button */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(34,197,94,1)', color: 'white' }}
            whileTap={{ scale: 0.9 }}
            className="p-4 bg-green-500/10 border border-green-500/20 rounded-full text-green-500 transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.1)] group order-1 md:order-2"
            aria-label="Back to top"
          >
            <FiArrowUp size={20} className="group-hover:translate-y-[-2px] transition-transform duration-300" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
