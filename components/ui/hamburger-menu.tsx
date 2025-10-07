'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isOpen && !target.closest('.hamburger-menu')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="hamburger-menu relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md hover:bg-muted-foreground/10 transition-colors focus:outline-none"
        aria-label="Toggle menu"
      >
        <div className="w-6 flex flex-col gap-1.5">
          <span className={`h-0.5 bg-foreground transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`h-0.5 bg-foreground transition-opacity ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`h-0.5 bg-foreground transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-56 bg-background border border-border rounded-md shadow-lg py-1 z-50"
          >
            <nav className="p-2 space-y-1">
              <Link
                href="/"
                className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted-foreground/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="/blog"
                className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted-foreground/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <a
                href="#work"
                className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted-foreground/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Experiencia
              </a>
              <a
                href="#connect"
                className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted-foreground/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contacto
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
