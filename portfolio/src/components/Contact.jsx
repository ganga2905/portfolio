import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { RiSendPlaneFill } from 'react-icons/ri';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiCheckCircle } from 'react-icons/fi';

const Contact = () => {
  const form = useRef();
  const [sent, setSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        form.current,
        'YOUR_PUBLIC_KEY'
      )
      .then(
        () => {
          setSent(true);
          form.current.reset();
          // Keep the success message visible for 5 seconds
          setTimeout(() => setSent(false), 5000);
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#03050b] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Let's Work <span className="text-gray-400 font-light italic">Together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base px-4"
          >
            Have a project in mind? Let's discuss how we can bring your ideas to life.
          </motion.p>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Form / Success Section */}
          <div className="relative min-h-[450px] md:min-h-[500px] w-full">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#0a0f1f]/60 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 backdrop-blur-xl shadow-2xl"
                >
                  <form ref={form} onSubmit={sendEmail} className="space-y-6 md:space-y-8">
                    <div className="space-y-2">
                      <label className="text-[12px] md:text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        name="user_name"
                        placeholder="Your name"
                        required
                        className="w-full p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-green-500/50 focus:outline-none transition-all duration-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[12px] md:text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">Email</label>
                      <input
                        type="email"
                        name="user_email"
                        placeholder="your.email@example.com"
                        required
                        className="w-full p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-green-500/50 focus:outline-none transition-all duration-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[12px] md:text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">Message</label>
                      <textarea
                        name="message"
                        rows="4"
                        placeholder="Tell me about your project..."
                        required
                        className="w-full p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-green-500/50 focus:outline-none transition-all duration-300 resize-none shadow-inner"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-4 rounded-xl md:rounded-2xl bg-gradient-to-r from-green-600 to-green-400 text-white font-bold flex items-center justify-center space-x-2 shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:shadow-[0_15px_40px_rgba(34,197,94,0.4)] transition-all duration-300"
                    >
                      <span className="text-sm md:text-base">Send Message</span>
                      <RiSendPlaneFill className="text-lg md:text-xl" />
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="bg-green-500/5 border border-green-500/20 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] text-center space-y-6 shadow-[0_20px_50px_rgba(34,197,94,0.1)] max-w-md w-full mx-auto">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                      <FiCheckCircle className="text-green-400 text-3xl md:text-4xl" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-white text-xl md:text-2xl font-bold">Message Sent!</h3>
                      <p className="text-green-400/80 font-medium text-sm md:text-base">
                        Message sent successfully! I'll get back to you soon.
                      </p>
                    </div>
                    <motion.button
                      onClick={() => setSent(false)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-4 px-8 py-2 border border-green-500/30 rounded-full text-green-400 text-sm font-semibold hover:bg-green-500/10 transition-colors"
                    >
                      Send another
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10 md:space-y-12 py-4 w-full text-center lg:text-left"
          >
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Let's Connect</h3>
              <p className="text-gray-400 leading-relaxed max-w-md mx-auto lg:mx-0 text-sm md:text-base">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
              </p>
            </div>

            <div className="space-y-4 max-w-md mx-auto lg:mx-0 text-left">
              {/* Email Card */}
              <div className="flex items-center space-x-5 p-4 md:p-5 bg-[#0a0f1f]/40 rounded-[1.5rem] border border-white/5 hover:border-green-500/30 transition-all duration-500 group">
                <div className="p-3 md:p-4 bg-green-500/10 rounded-2xl text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <FiMail size={22} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Email</p>
                  <p className="text-white font-medium text-sm md:text-base overflow-hidden text-ellipsis">gayathriganga04@gmail.com</p>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center space-x-5 p-4 md:p-5 bg-[#0a0f1f]/40 rounded-[1.5rem] border border-white/5 hover:border-green-500/30 transition-all duration-500 group">
                <div className="p-3 md:p-4 bg-green-500/10 rounded-2xl text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <FiMapPin size={22} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Location</p>
                  <p className="text-white font-medium text-sm md:text-base">Chennai, Tamil Nadu</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Connect with me</p>
              <div className="flex items-center justify-center lg:justify-start space-x-4">
                {[
                  { icon: FiGithub, link: 'https://github.com' },
                  { icon: FiLinkedin, link: 'https://linkedin.com/in/ganga-k-811906380' }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.link}
                    whileHover={{ y: -5, backgroundColor: 'rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.3)' }}
                    className="p-4 bg-[#0a0f1f] rounded-2xl border border-white/5 text-gray-400 hover:text-green-400 transition-all duration-300"
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;