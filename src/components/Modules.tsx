import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Terminal, Folder, Settings, Code, ChevronDown } from 'lucide-react';

const Modules = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [expandedModule, setExpandedModule] = useState<number | null>(0);

  const modules = [
    {
      title: "Shell Environment & Basics",
      icon: <Terminal className="w-6 h-6" />,
      color: "primary",
      topics: [
        "Shell overview and types (bash, sh, zsh)",
        "Understanding shell environment and initialization files (.bashrc, .profile)",
        "Environment variables: $PATH, $HOME, $?, $0, $#",
        "Shell options, aliases, and exporting variables",
        "Command history, shortcuts, and editing commands"
      ]
    },
    {
      title: "File & Directory Management",
      icon: <Folder className="w-6 h-6" />,
      color: "orange",
      topics: [
        "Navigating directories and understanding file system structure",
        "File operations: create, copy, move, delete, rename",
        "Directory operations: create, remove, traverse",
        "File attributes, permissions, and ownership",
        "Finding files using find and filtering with locate or stat",
        "Understanding symbolic and hard links"
      ]
    },
    {
      title: "Text Processing & Stream Manipulation",
      icon: <Code className="w-6 h-6" />,
      color: "green",
      topics: [
        "Viewing and editing text: cat, head, tail, more, less",
        "Stream editing: sed basics and advanced substitutions",
        "Text filtering: grep, egrep, fgrep",
        "Sorting and removing duplicates: sort, uniq",
        "Column and field extraction: cut, awk",
        "Pattern scanning, record processing, and basic reporting with awk"
      ]
    },
    {
      title: "Conditional Statements & Looping",
      icon: <Settings className="w-6 h-6" />,
      color: "purple",
      topics: [
        "Conditional constructs: if, elif, else",
        "Case statements for multiple condition handling",
        "Loop constructs: for, while, until",
        "Logical operators: &&, ||, !",
        "Combining loops and conditions for robust scripting",
        "Error handling and exit statuses"
      ]
    },
    {
      title: "Functions, Parameters & Script Modularization",
      icon: <Code className="w-6 h-6" />,
      color: "primary",
      topics: [
        "Function definitions, scope, and return values",
        "Positional parameters: $1, $2, $@, $*",
        "Script arguments and handling input",
        "Reusing code via sourcing other scripts",
        "Structuring scripts for readability and modularity"
      ]
    },
    {
      title: "Process Management & Automation",
      icon: <Settings className="w-6 h-6" />,
      color: "orange",
      topics: [
        "Understanding processes, PIDs, and PPIDs",
        "Managing processes: ps, top, kill, jobs, fg, bg",
        "Background jobs and detached execution using nohup",
        "Input/output redirection: >, >>, <, 2>, |, tee",
        "Cron jobs and task scheduling",
        "Logging, monitoring, and automated reporting"
      ]
    },
    {
      title: "Advanced Shell Scripting Techniques",
      icon: <Code className="w-6 h-6" />,
      color: "green",
      topics: [
        "Arrays and associative arrays",
        "String operations: concatenation, slicing, pattern matching, and replacement",
        "File handling: reading, writing, and processing large files efficiently",
        "Shell parameter expansion and substitution techniques",
        "Advanced debugging with set -x, set -e, and trap",
        "Script optimization, error handling strategies, and maintainable scripting practices"
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "border-primary-500/30 bg-primary-500/5 text-primary-400",
      orange: "border-accent-orange/30 bg-accent-orange/5 text-accent-orange",
      green: "border-accent-green/30 bg-accent-green/5 text-accent-green",
      purple: "border-accent-purple/30 bg-accent-purple/5 text-accent-purple"
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section ref={ref} className="py-20 bg-secondary-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Course <span className="text-primary-400">Modules</span>
            </h2>
            <p className="text-xl text-secondary-300 leading-relaxed">
              Comprehensive curriculum designed to take you from beginner to expert
            </p>
          </motion.div>

          <div className="space-y-4">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                className={`border rounded-xl backdrop-blur-sm transition-all duration-300 ${getColorClasses(module.color)}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <button
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 rounded-xl transition-colors"
                  onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-secondary-800">
                      {module.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">
                        Module {index + 1}: {module.title}
                      </h3>
                      <span className="text-sm text-gray-400">
                        {module.topics.length} topics
                      </span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedModule === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-secondary-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {expandedModule === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-secondary-700/50"
                    >
                      <div className="p-6 pt-4">
                        <ul className="space-y-3">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-start gap-3">
                              <span className="text-primary-400 mt-2">$</span>
                              <span className="text-secondary-300 font-mono text-sm leading-relaxed">
                                {topic}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Modules;