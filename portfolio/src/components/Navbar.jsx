import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-3 md:py-4 bg-[#03050b]/90 backdrop-blur-xl border-b border-white/5' : 'py-5 md:py-6'
      }`}
    >
      <div className="container mx-auto px-5 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <span className="text-green-500 font-bold text-xl md:text-2xl">&lt;/&gt;</span>
          <span className="text-white font-bold text-lg md:text-xl tracking-tight">Ganga</span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ y: -2 }}
              className="text-gray-400 hover:text-green-400 transition-colors font-semibold text-sm tracking-wide"
            >
              {item}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-2.5 bg-white text-black font-bold rounded-2xl hover:bg-green-400 transition-all text-sm shadow-lg shadow-white/5"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex items-center space-x-4 md:hidden">
           <motion.a
            href="#contact"
            className="px-4 py-1.5 bg-white text-black text-[12px] font-bold rounded-xl active:scale-95 transition-transform"
          >
            Hire Me
          </motion.a>
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white active:scale-90 transition-transform"
          >
            {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#03050b]/98 backdrop-blur-3xl border-b border-white/10 md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 pb-10 space-y-5">
              {navItems.map((item, i) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-bold text-white/90 hover:text-green-400 transition-colors py-2 border-b border-white/5"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>

  );
};

export default Navbar;