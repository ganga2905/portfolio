import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaJs, FaGitAlt 
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiVite, SiPostman, SiMongodb, SiMysql 
} from 'react-icons/si';
import { HiCode, HiSparkles, HiDeviceMobile } from 'react-icons/hi';

const Expertise = () => {
  const categories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: "Beginner", progress: 95, icon: FaReact },
        { name: "JavaScript", level: "Beginner", progress: 92, icon: FaJs },
        { name: "Tailwind CSS", level: "Beginner", progress: 90, icon: SiTailwindcss },
      ]
    },
    {
      title: "Backend & APIs",
      skills: [
        { name: "Node.js", level: "Beginner", progress: 65, icon: FaNodeJs },
        { name: "REST APIs", level: "Beginner", progress: 85, icon: SiPostman },
        { name: "MongoDB", level: "Beginner", progress: 75, icon: SiMongodb },
        { name: "MySQL", level: "Beginner", progress: 70, icon: SiMysql },
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git & GitHub", level: "Beginner", progress: 88, icon: FaGitAlt },
        { name: "Responsive Design", level: "Beginner", progress: 95, icon: HiDeviceMobile },
        { name: "Vite", level: "Beginner", progress: 82, icon: SiVite },
      ]
    }
  ];

  return (
    <section id="expertise" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-bold"
          >
            <HiSparkles />
            <span>My Expertise</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Skills & <span className="text-gray-400 italic font-light">Technologies</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base"
          >
            A comprehensive overview of my technical skills and proficiency levels
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 md:p-8 rounded-3xl bg-[#0a0f1f]/40 border border-white/5 backdrop-blur-xl h-full shadow-lg"
            >
              <div className="flex items-center space-x-3 border-l-2 border-green-500 pl-4 mb-8">
                <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">{category.title}</h3>
              </div>

              <div className="space-y-6 md:space-y-8">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
                          <skill.icon size={18} />
                        </div>
                        <div>
                          <h4 className="text-[13px] md:text-sm font-bold text-white">{skill.name}</h4>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[9px] md:text-[10px] font-bold uppercase tracking-wider">
                        {skill.level}
                      </span>
                    </div>

                    <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.progress}%` }}
                        transition={{ duration: 1, delay: 0.2 + (skillIdx * 0.1) }}
                        viewport={{ once: true }}
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-600 to-green-400 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.3)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-green-500/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
};

export default Expertise;
