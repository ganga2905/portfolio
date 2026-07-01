import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaJs, FaGitAlt, FaDatabase } from 'react-icons/fa';


// Let's use standard Si icons
import { SiTailwindcss as SiTailwind, SiExpress as SiExpressIcon, SiMongodb as SiMongo, SiMysql as SiMysqlIcon, SiGithub as SiGithubIcon } from 'react-icons/si';

const skills = [
  { name: 'React.js', icon: FaReact },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Express.js', icon: SiExpressIcon },
  { name: 'MongoDB', icon: SiMongo },
  { name: 'JavaScript', icon: FaJs },
  { name: 'MySQL', icon: SiMysqlIcon },
  { name: 'Git & GitHub', icon: SiGithubIcon },
  { name: 'Tailwind CSS', icon: SiTailwind },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        {/* Centered Titles */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
          >
            Tech Stack & <span className="text-gray-400 italic">Expertise</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-lg mx-auto text-sm md:text-base"
          >
            Technologies I work with to build amazing products
          </motion.p>
        </div>

        {/* Skills Cards Grid */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, backgroundColor: 'rgba(34, 197, 94, 0.05)' }}
              className="w-[140px] h-[160px] md:w-44 md:h-48 rounded-3xl bg-[#0a0f1f]/40 border border-white/5 backdrop-blur-xl flex flex-col items-center justify-center space-y-4 group transition-all duration-300 hover:border-green-500/20 shadow-lg"
            >
              <div className="text-4xl md:text-5xl text-green-400 group-hover:scale-110 transition-transform duration-300">
                <skill.icon />
              </div>
              <span className="text-[10px] md:text-sm font-semibold text-gray-400 group-hover:text-white transition-colors uppercase tracking-wider">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

  );
};

export default Skills;
