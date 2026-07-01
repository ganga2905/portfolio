import { motion } from 'framer-motion';
import { HiCode, HiSparkles, HiLightningBolt, HiDownload } from 'react-icons/hi';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:grid lg:grid-cols-2 gap-12 md:gap-16 items-start z-20">
        {/* Left Content */}
        <div className="space-y-8 md:space-y-10 text-center lg:text-left w-full">
          <div className="space-y-4 md:space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] md:text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0"
            >
              <HiCode className="text-xs md:text-sm" />
              <span>Full-Stack Developer</span>
              <HiSparkles className="text-xs md:text-sm" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
            >
              Crafting Digital <br /> 
              <span className="text-gray-400">Experiences That Matter</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-4 text-gray-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              <p>
                I'm a dedicated MERN Stack Developer with a strong foundation in building dynamic 
                and responsive web applications. My journey started with a deep interest in 
                how technology can solve real-world problems.
              </p>
              <p>
                Recently, I completed an intensive MERN Stack development course at SLA Institute, 
                specializing in MongoDB, Express, React, and Node.js to build user-friendly interfaces.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-white tracking-tight">Education</h3>
            <div className="space-y-6 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex space-x-4 items-start">
                <div className="w-1 h-12 bg-green-500 rounded-full mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-base md:text-lg font-bold text-white leading-snug">SYED AMMAL Arts and Science College</h4>
                  <p className="text-xs md:text-sm text-gray-400">B.Com, CA (Computer Applications) | 2024</p>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-widst mt-1">CGPA: 7.6</p>
                </div>
              </div>
              <div className="flex space-x-4 items-start">
                <div className="w-1 h-12 bg-green-500 rounded-full mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-base md:text-lg font-bold text-white leading-snug">ST Johns Girls Hr Secondary School</h4>
                  <p className="text-xs md:text-sm text-gray-400">High School | 2021</p>
                </div>
              </div>
            </div>
          </motion.div>

       
            <motion.a
                href="/resume/Ganga_Resume.pdf"
                download="Resume.pdf"
                 initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            viewport={{ once: true }}
         className="flex items-center space-x-3 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/10 transition-all group mx-auto lg:mx-0"
           >
  <HiDownload className="text-xl group-hover:translate-y-0.5 transition-transform" />
  <span className="font-semibold">Download Resume</span>
</motion.a>

          {/* <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center space-x-3 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/10 transition-all group mx-auto lg:mx-0"
          >
            <HiDownload className="text-xl group-hover:translate-y-0.5 transition-transform" />
            <span className="font-semibold">Download Resume</span>
          </motion.button> */}
        </div>

        {/* Right Content - Cards Grid */}
        <div className="space-y-6 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-3xl bg-[#0a0f1f]/60 border border-white/5 backdrop-blur-xl space-y-4 shadow-xl"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 text-xl md:text-2xl">
              <HiCode />
            </div>
            <h4 className="text-lg md:text-xl font-bold">Expertise</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Specialized in building scalable web applications with modern technologies 
              and best practices.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 md:p-8 rounded-3xl bg-[#0a0f1f]/60 border border-white/5 backdrop-blur-xl space-y-4 shadow-xl"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 text-xl md:text-2xl">
                <HiSparkles />
              </div>
              <h4 className="text-lg md:text-xl font-bold">Clean Code</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Writing maintainable code that scales beautifully.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 md:p-8 rounded-3xl bg-[#0a0f1f]/60 border border-white/5 backdrop-blur-xl space-y-4 shadow-xl"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 text-xl md:text-2xl">
                <HiLightningBolt />
              </div>
              <h4 className="text-lg md:text-xl font-bold">Performance</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Optimizing for speed and efficiency in every project.
              </p>
            </motion.div>
          </div>

          {/* Bottom Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-2 md:gap-4 pt-4"
          >
            <div className="text-center space-y-1 p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <h5 className="text-green-400 font-bold text-lg md:text-xl">100%</h5>
              <p className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-wider">Satisfaction</p>
            </div>
            <div className="text-center space-y-1 p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <h5 className="text-green-400 font-bold text-lg md:text-xl">24/7</h5>
              <p className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-wider">Support</p>
            </div>
            <div className="text-center space-y-1 p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <h5 className="text-green-400 font-bold text-lg md:text-xl">Fast</h5>
              <p className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-wider">Delivery</p>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Decoration */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-green-500/5 rounded-full blur-[100px] -z-10" />
    </section>
  );
};

export default About;