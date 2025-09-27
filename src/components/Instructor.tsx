import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { LinkedinIcon, Award, Code, Star, Users } from 'lucide-react';

const Instructor = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section ref={ref} className="py-20 bg-secondary-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(59, 130, 246, 0.1) 10px,
            rgba(59, 130, 246, 0.1) 11px
          )`
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Meet Your <span className="text-primary-400">Instructor</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Instructor Profile */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative inline-block">
                <div className="w-80 h-80 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-green/20 border border-primary-500/30 flex items-center justify-center">
                  <img 
                    src="/images/Vimal-Sir.jpg" 
                    alt="Vimal Daga - Shell Scripting Expert and Course Instructor" 
                    className="w-72 h-72 rounded-xl object-cover shadow-2xl"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary-500 p-3 rounded-xl shadow-lg">
                  <Code className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Instructor Bio */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-3xl font-bold text-white mb-2">
                Vimal Daga
              </h3>
              <p className="text-xl text-primary-400 mb-6 font-semibold">
                World Record Holder & Shell Scripting Expert
              </p>
              
              <div className="space-y-4 text-secondary-300 leading-relaxed mb-8">
                <p>
                  World Record Holder and renowned technology expert with over 15 years of experience 
                  in system administration, automation, and enterprise-level shell scripting.
                </p>
                <p>
                  Founder of LinuxWorld and expert trainer who has taught thousands of professionals 
                  worldwide. Specializes in making complex shell scripting concepts accessible and practical.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 border border-secondary-700 rounded-lg bg-secondary-800/50">
                  <Award className="w-6 h-6 text-accent-yellow mx-auto mb-2" />
                  <div className="text-xl font-bold text-white">10 Lakh+</div>
                  <div className="text-sm text-gray-400">Students Mentored</div>
                </div>
                <div className="text-center p-4 border border-secondary-700 rounded-lg bg-secondary-800/50">
                  <Users className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                  <div className="text-xl font-bold text-white">23+ Years</div>
                  <div className="text-sm text-gray-400">Industry Experience</div>
                </div>
                <div className="text-center p-4 border border-secondary-700 rounded-lg bg-secondary-800/50">
                  <Star className="w-6 h-6 text-accent-green mx-auto mb-2" />
                  <div className="text-xl font-bold text-white">153+</div>
                  <div className="text-sm text-gray-400">Tools & Technology</div>
                </div>
              </div>

              <div className="flex justify-center lg:justify-start">
                <motion.a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  <LinkedinIcon className="w-5 h-5" />
                  Connect on LinkedIn
                </motion.a>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="inline-flex items-center gap-4 bg-secondary-800/50 border border-secondary-700 rounded-xl px-8 py-4">
              <span className="text-primary-400 font-mono">#!/bin/bash</span>
              <span className="text-secondary-300">Learn from world-class expertise</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Instructor;