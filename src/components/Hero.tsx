import { useState, useEffect, useMemo } from 'react';
import { Terminal, Play, BookOpen, Code, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentCommand, setCurrentCommand] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  
  const commands = useMemo(() => [
    { 
      command: '$ whoami', 
      output: 'shell-scripting-expert',
      delay: 1000
    },
    { 
      command: '$ ls -la skills/', 
      output: 'automation.sh  file-ops.sh  process-mgmt.sh  advanced.sh',
      delay: 1500
    },
    { 
      command: '$ ./learn-shell-scripting.sh', 
      output: 'Initializing Core Shell Scripting Course...\n✓ Loading modules\n✓ Setting up environment\n✓ Ready to transform your workflow!',
      delay: 2000
    },
    { 
      command: '$ echo "Master the Command Line"', 
      output: 'Master the Command Line',
      delay: 1000
    }
  ], []);

  useEffect(() => {
    const currentCmd = commands[currentCommand];
    let index = 0;
    let isTypingCommand = true;
    
    const timer = setInterval(() => {
      if (isTypingCommand) {
        if (index <= currentCmd.command.length) {
          setDisplayText(currentCmd.command.substring(0, index));
          index++;
        } else {
          isTypingCommand = false;
          setTimeout(() => {
            setDisplayText(currentCmd.command + '\n' + currentCmd.output);
            setTimeout(() => {
              setCurrentCommand((prev) => (prev + 1) % commands.length);
              setDisplayText('');
            }, currentCmd.delay);
          }, 500);
          clearInterval(timer);
        }
      }
    }, 80);

    return () => clearInterval(timer);
  }, [currentCommand, commands]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-900 to-secondary-800 lg:from-secondary-900 lg:via-secondary-800 lg:to-secondary-900 flex items-center justify-center overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(14, 165, 233, 0.15), transparent 40%),
            radial-gradient(circle at 80% 30%, rgba(16, 185, 129, 0.12), transparent 45%),
            radial-gradient(circle at 60% 70%, rgba(249, 115, 22, 0.10), transparent 50%),
            linear-gradient(rgba(59, 130, 246, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: 'auto, auto, auto, 50px 50px, 50px 50px'
        }} />
      </div>

      {/* Floating Code Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-40 right-20 text-accent-green/20 text-lg font-mono"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          chmod +x script.sh
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
<motion.h1 
                className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Master 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-green"> Shell</span>
                <br />
                Scripting
              </motion.h1>

              <motion.h2 
                className="text-xl lg:text-2xl text-secondary-300 mb-8 leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Transform your workflow with professional shell scripting skills. 
                From automation to advanced system management.
              </motion.h2>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <motion.a
                  href="https://rzp.io/rzp/shell-scripting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-primary-500/30 transition-all duration-300 flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-5 h-5" />
                  Enroll Now
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.button
                  className="group bg-transparent border-2 border-accent-orange text-accent-orange px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent-orange hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <BookOpen className="w-5 h-5" />
                  View Curriculum
                </motion.button>
              </motion.div>

              <motion.div 
                className="flex items-center gap-6 text-secondary-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent-orange rounded-full"></div>
                  <span className="text-sm">Real-world Projects</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Amazing Terminal */}
            <motion.div 
              className="lg:ml-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                {/* Terminal Window */}
                <div className="bg-secondary-900 rounded-2xl border border-secondary-700 shadow-2xl overflow-hidden backdrop-blur-sm">
                  {/* Terminal Header */}
                  <div className="bg-secondary-800 px-6 py-4 flex items-center justify-between border-b border-secondary-700">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer"></div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Terminal className="w-4 h-4 text-secondary-400" />
                        <span className="text-secondary-400 text-sm font-mono">shell-academy</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Code className="w-4 h-4 text-secondary-400" />
                      <span className="text-secondary-400 text-xs">bash</span>
                    </div>
                  </div>

                  {/* Terminal Content */}
                  <div className="p-6 min-h-[400px] font-mono text-sm bg-gradient-to-br from-secondary-900 to-secondary-800">
                    {/* Welcome Message */}
                    <div className="text-accent-green mb-4 flex items-center gap-2">
                      <span className="animate-pulse">●</span>
                      <span>Welcome to Core Shell Scripting Academy</span>
                    </div>
                    
                    {/* Previous Commands */}
                    {commands.slice(0, currentCommand).map((cmd, index) => (
                      <motion.div 
                        key={index} 
                        className="mb-4"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="text-primary-400 mb-1">{cmd.command}</div>
                        <div className="text-secondary-300 ml-2 whitespace-pre-line text-xs leading-relaxed">
                          {cmd.output}
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* Current Command */}
                    <div className="flex items-center">
                      <span className="text-accent-orange mr-2">➜</span>
                      <span className="text-primary-400">
                        {displayText}
                        {showCursor && <span className="animate-terminal-blink">|</span>}
                      </span>
                    </div>

                    
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 bg-primary-500 p-3 rounded-xl shadow-lg"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Terminal className="w-6 h-6 text-white" />
                </motion.div>

                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-accent-orange p-3 rounded-xl shadow-lg"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <Code className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="flex flex-col items-center gap-2 text-secondary-400">
          <span className="text-xs font-mono">scroll to explore</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronRight className="w-4 h-4 rotate-90" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;