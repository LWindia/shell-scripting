import { useState } from 'react';
import { Terminal, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '#overview', label: 'Overview' },
    { href: '#modules', label: 'Modules' },
    { href: '#benefits', label: 'Benefits' },
    { href: '#instructor', label: 'Instructor' },
    { href: '#enroll', label: 'Enroll' },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-secondary-900/60 bg-secondary-900/90 border-b border-secondary-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 text-white">
            <span className="bg-primary-500 p-2 rounded-lg">
              <Terminal className="w-5 h-5 text-white" />
            </span>
            <span className="font-semibold">Shell Academy</span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-secondary-300 hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </div>

          <button
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg border border-secondary-700 text-secondary-300 hover:text-white hover:border-primary-500 transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-lg text-secondary-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 