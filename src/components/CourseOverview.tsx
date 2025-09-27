import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Settings, FileText, Target } from 'lucide-react';

const CourseOverview = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const highlights = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Automation & Process Management",
      description: "Master system automation and process control",
      color: "primary"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "File & Text Manipulation", 
      description: "Advanced file operations and text processing",
      color: "orange"
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Advanced Shell Techniques",
      description: "Professional scripting patterns and best practices",
      color: "green"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "text-primary-400 bg-primary-500/10 border-primary-500/20 hover:border-primary-500/40",
      orange: "text-accent-orange bg-accent-orange/10 border-accent-orange/20 hover:border-accent-orange/40",
      green: "text-accent-green bg-accent-green/10 border-accent-green/20 hover:border-accent-green/40"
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
              Build <span className="text-primary-400">Real-World</span> Scripting Skills
            </h2>
            <p className="text-xl text-secondary-300 max-w-3xl mx-auto leading-relaxed">
              Master practical shell scripting through hands-on projects and real-world scenarios. 
              Learn to automate tasks, manage systems, and build robust scripts that solve actual problems.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className={`p-8 rounded-xl border backdrop-blur-sm ${getColorClasses(highlight.color)} hover:scale-105 transition-all duration-300 cursor-pointer`}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="mb-4">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {highlight.title}
                </h3>
                <p className="text-secondary-300 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="inline-flex items-center gap-4 bg-secondary-900/50 border border-secondary-700 rounded-xl px-8 py-4">
              <span className="text-primary-400 font-mono text-sm">$</span>
              <span className="text-secondary-300">Transform your workflow with automation</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CourseOverview;