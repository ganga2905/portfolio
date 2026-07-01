import { motion, AnimatePresence } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import p1 from '../assets/p1.jpeg'

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer"
];

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-[calc(100vh-80px)] md:min-h-screen flex items-start relative pt-32 md:pt-40 pb-16 md:pb-0 overflow-hidden">
    <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center md:items-start z-20">
        {/* Left Content */}
        <div className="space-y-6 md:space-y-8 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] md:text-sm font-medium"
          >
            <FaStar className="text-[10px] md:text-xs" />
            <span>MERN Stack Developer | Based in India</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              Ganga K <br />
              <div className="block mt-2 h-[40px] sm:h-[48px] md:h-[60px] relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRoleIndex}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-gray-400 italic font-light text-2xl sm:text-3xl md:text-5xl absolute left-0 w-full flex justify-center md:justify-start"
                  >
                    {roles[currentRoleIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base md:text-lg text-gray-400 max-w-lg mx-auto md:mx-0 leading-relaxed"
            >
              Motivated MERN Stack Developer with hands-on experience in building dynamic, 
              responsive, and scalable web applications. Passionate about clean, 
              efficient code.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <a
              href="#contact"
              className="w-full sm:w-auto px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-green-400 transition-all shadow-xl shadow-green-500/10"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
            >
              View Work
            </a>
          </motion.div>
        </div>

        {/* Right Content - Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative group flex items-center justify-center scale-90 md:scale-100"
        >
          {/* Animated Border Rings - Adjusted for mobile */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[300px] h-[300px] md:w-[420px] md:h-[420px] rounded-full border-2 border-green-500/20 animate-spin-slow" />
            <div className="absolute w-[320px] h-[320px] md:w-[440px] md:h-[440px] rounded-full border-2 border-dashed border-green-500/10 animate-spin-slow-reverse" />
          </div>

          <div className="relative z-10 w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-green-500/30 shadow-2xl shadow-green-500/20">
            <img
              src={p1}
              alt="Developer"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110"
/>
            <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 via-transparent to-transparent opacity-60" />
            
            {/* Tech Icons Overlay */}
            <div className="absolute bottom-6 md:bottom-10 right-6 md:right-10 flex space-x-4 p-2 md:p-3 rounded-xl md:rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 z-20">
              <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-green-400 animate-pulse" />
              </div>
            </div>
          </div>
          
          {/* Background Glow */}
          <div className="absolute w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-green-500/10 rounded-full blur-[80px] md:blur-[100px] -z-10 animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;