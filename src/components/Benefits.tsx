import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, Shield, Puzzle, Wrench } from 'lucide-react';

const Benefits = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const benefits = [
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Boost Productivity with Automation",
      description: "Automate repetitive tasks and streamline your workflow with powerful shell scripts.",
      color: "primary"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Master File & Process Management", 
      description: "Take control of system resources, files, and processes with advanced shell techniques.",
      color: "orange"
    },
    {
      icon: <Puzzle className="w-10 h-10" />,
      title: "Build Modular Scripts for Reuse",
      description: "Create maintainable, reusable scripts using functions and best practices.",
      color: "green"
    },
    {
      icon: <Wrench className="w-10 h-10" />,
      title: "Enhance Troubleshooting Skills",
      description: "Develop debugging techniques and error handling strategies for robust scripts.",
      color: "purple"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "text-primary-400 border-primary-500/20 hover:border-primary-500/40 hover:bg-primary-500/5",
      orange: "text-accent-orange border-accent-orange/20 hover:border-accent-orange/40 hover:bg-accent-orange/5",
      green: "text-accent-green border-accent-green/20 hover:border-accent-green/40 hover:bg-accent-green/5",
      purple: "text-accent-purple border-accent-purple/20 hover:border-accent-purple/40 hover:bg-accent-purple/5"
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section ref={ref} className="py-20 bg-secondary-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Learn <span className="text-primary-400">Shell Scripting</span>?
            </h2>
            <p className="text-xl text-secondary-300 max-w-3xl mx-auto leading-relaxed">
              Unlock the power of command-line automation and become a more efficient developer
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className={`p-8 rounded-xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 cursor-pointer ${getColorClasses(benefit.color)}`}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="mb-6">
                  {benefit.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 leading-tight">
                  {benefit.title}
                </h3>
                
                <p className="text-secondary-300 leading-relaxed">
                  {benefit.description}
                </p>

                <div className="mt-6 pt-4 border-t border-secondary-700/50">
                  <span className="text-sm text-secondary-400 font-mono">
                    # practical-skills
                  </span>
                </div>
              </motion.div>
            ))}
          </div>


          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-secondary-900/50 border border-secondary-700 rounded-full px-6 py-3">
              <span className="text-accent-green text-sm">✓</span>
              <span className="text-secondary-300">Real-world projects and hands-on practice</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;