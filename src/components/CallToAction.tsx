import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play, Download, ArrowRight } from 'lucide-react';

const CallToAction = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary-900/20 via-secondary-900 to-accent-green/10 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-green/5 animate-pulse" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 text-primary-400/10 text-8xl font-mono hidden lg:block animate-bounce">$</div>
          <div className="absolute bottom-20 right-20 text-accent-orange/10 text-6xl font-mono hidden lg:block animate-pulse">bash</div>
          <div className="absolute top-40 right-40 text-accent-green/10 text-4xl font-mono hidden lg:block animate-bounce">#!/bin/bash</div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-green">Master</span>
              <br />
              Shell Scripting?
            </h2>
            
            <p className="text-xl text-secondary-300 mb-12 leading-relaxed max-w-2xl mx-auto">
              Join thousands of developers who have transformed their workflow with 
              professional shell scripting skills. Start your journey today.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.a
              href="https://rzp.io/rzp/shell-scripting"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-primary-500/30 transition-all duration-300 min-w-[200px]"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center justify-center gap-3">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Enroll Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>

          </motion.div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="text-secondary-400 text-sm">
              Certificate of completion
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;