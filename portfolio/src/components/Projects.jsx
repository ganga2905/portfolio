import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { HiBriefcase, HiTrendingUp } from 'react-icons/hi';
import d1 from '../assets/d1.png'
import pic7 from '../assets/pic7.jpeg'
import pic2 from '../assets/pic2.jpeg'
const projects = [
  {
    title: 'Dessert Website',
    category: 'Full Stack',
    desc: 'Built a responsive full-stack web application to display dessert items and manage orders using the MERN stack.',
    techTags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Git'],
    metric: 'Full-stack Order Management',
    img:d1,
    github: 'https://github.com/ganga2905/dessert_order_application.git',
    live: 'https://choco-developed-by-ganga.netlify.app/',
  },
  {
    title: 'Local Complaint Management System',
    category: 'Front End',
    desc: 'Built a responsive web interface for complaint submission and tracking with focus on usability and performance.',
    techTags: ['HTML', 'CSS', 'JavaScript', 'Git'],
    metric: 'Responsive Web Interface',
    img: pic2,
    github: 'https://github.com/ganga2905/local-complaint-dashboard.git',
    live: 'https://local-complaint.netlify.app/',
  },
  {
    title:'constuction',
    category: 'Front  End',
    desc: 'Built a responsive full-stack web application to display dessert items and manage orders using the MERN stack.',
    techTags: ['React.js', ' CSS', 'Vite'],
    metric: 'Full Stack',
    img: pic7,
    github: 'https://github.com/ganga2905/construction.git',
    live: 'https://arhe-developed-by-ganga.netlify.app/',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-24 relative overflow-hidden bg-[#03050b]">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-[10px] md:text-xs font-bold"
          >
            <HiBriefcase className="text-xs md:text-sm" />
            <span>My Work</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Featured <span className="text-gray-400 font-light italic">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base"
          >
            Showcasing my best work and achievements
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[2rem] bg-[#0a0f1f]/60 border border-white/5 backdrop-blur-xl overflow-hidden hover:border-green-500/30 transition-all duration-500 flex flex-col"
            >
              {/* Image Section */}
              <div className="relative aspect-[16/10] overflow-hidden m-2 rounded-[1.5rem]">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1f]/80 via-transparent to-transparent opacity-60" />
                
                {/* Category Tag (Top Left) */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold text-white/80 uppercase tracking-widest">
                  {project.category}
                </div>

                {/* Actions overlay */}
                <div className="absolute bottom-4 right-4 flex space-x-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a 
                    href={project.live} 
                    className="p-2.5 bg-white text-black rounded-xl hover:bg-green-500 hover:text-white transition-all duration-300 shadow-xl"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <FiExternalLink size={18} />
                  </a>
                  <a 
                    href={project.github} 
                    className="p-2.5 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 text-white hover:bg-green-500 transition-all duration-300"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <FiGithub size={18} />
                  </a>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5 md:p-6 pt-2 flex-grow flex flex-col">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-[13px] md:text-sm text-gray-400 line-clamp-2 leading-relaxed mb-6">
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techTags.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-medium text-gray-400 group-hover:text-green-400 group-hover:border-green-500/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Metric Footer */}
                <div className="mt-auto pt-4 border-t border-white/5 flex items-center space-x-2 text-green-400/80 font-bold text-[10px] uppercase tracking-wider">
                  <HiTrendingUp className="text-base" />
                  <span>{project.metric}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-20 flex justify-center"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center space-x-3 px-8 py-4 bg-transparent border border-gray-600 hover:border-green-400 rounded-full text-white font-bold transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-green-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10">View All Projects</span>
            <FiExternalLink className="relative z-10 text-lg group-hover:text-green-400 transition-colors duration-300" />
          </a>
        </motion.div>
      </div>
    </section>

  );
};

export default Projects;