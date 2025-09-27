import { motion } from 'framer-motion';
import { Terminal, Mail, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: "Course Modules",
      links: [
        "Shell Fundamentals",
        "File & Directory Operations", 
        "Process Management",
        "Advanced Scripting",
        "Automation Techniques"
      ]
    },
    {
      title: "Support",
      links: [
        "Contact Us",
        "FAQ",
        "Technical Help",
        "Enrollment Support",
        "Certification"
      ]
    }
  ];

  const socialLinks = [
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Mail className="w-5 h-5" />, href: "#", label: "Email" }
  ];

  return (
    <footer className="bg-slate-900 border-t border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid lg:grid-cols-3 gap-12 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="bg-primary-500 p-2 rounded-lg">
                  <Terminal className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Shell Academy</span>
              </motion.div>
              
              <motion.p
                className="text-gray-400 leading-relaxed mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                Master shell scripting through hands-on learning and real-world projects. 
                Transform your workflow with automation.
              </motion.p>

              <motion.div
                className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="text-primary-400 font-mono text-sm">$ echo "Stay Connected"</div>
                <div className="text-gray-400 text-xs">Join our community of developers</div>
              </motion.div>
            </div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
                viewport={{ once: true }}
              >
                <h3 className="text-white font-semibold mb-4 text-lg">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Bottom Section */}
          <motion.div
            className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>&copy; 2024 Core Shell Scripting Academy. All rights reserved.</p>
              <p className="mt-1">
                <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
                <span className="mx-2">•</span>
                <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
                <span className="mx-2">•</span>
                <a href="#" className="hover:text-primary-400 transition-colors">Cookie Policy</a>
              </p>
            </div>

            {/* Contact Details */}
            <div className="text-gray-300 text-sm text-center md:text-left">
              <div className="font-semibold text-white">Call for details</div>
              <a href="tel:+919772201449" className="hover:text-primary-400 transition-colors block">+91 9772201449</a>
              <div className="mt-3 font-semibold text-white">Email us</div>
              <a href="mailto:support@lwindia.com" className="hover:text-primary-400 transition-colors block">support@lwindia.com</a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 hover:text-white hover:border-primary-500 hover:bg-primary-500/10 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Terminal Animation */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-gray-500 text-sm font-mono">
              <span className="text-primary-400">$</span>
              <span>exit 0</span>
              <span className="animate-pulse">|</span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;