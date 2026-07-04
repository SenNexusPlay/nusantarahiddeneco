import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center',
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent text-white'
        )}
      >
        <div className="flex items-center gap-2">
          <span className={cn("text-2xl font-serif font-bold tracking-tighter", isScrolled ? "text-primary" : "text-white")}>
            Nusantara<span className="text-accent">Path</span>
          </span>
        </div>

        <div className="hidden lg:flex gap-8 items-center font-medium">
          <a href="#destinations" className="hover:text-accent transition-colors">Destinations</a>
          <a href="#story" className="hover:text-accent transition-colors">Our Story</a>
          <a href="#itinerary" className="hover:text-accent transition-colors">Plan Trip</a>
          <a href="#impact" className="hover:text-accent transition-colors">Impact</a>
        </div>

        <div className="hidden lg:block">
          <a href="#destinations" className={cn(
            "px-5 py-2 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 inline-block",
            isScrolled 
              ? "bg-primary text-white hover:bg-secondary" 
              : "bg-white text-primary hover:bg-gray-100"
          )}>
            Start Journey
          </a>
        </div>

        <button 
          className="lg:hidden text-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md p-1"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open mobile menu"
          aria-expanded={mobileMenuOpen}
        >
          <FiMenu className={isScrolled ? "text-primary" : "text-white"} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-6 right-6 text-3xl text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md p-1"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close mobile menu"
            >
              <FiX />
            </button>
            <div className="flex flex-col gap-8 items-center text-2xl font-medium text-gray-800">
              <a href="#destinations" onClick={() => setMobileMenuOpen(false)}>Destinations</a>
              <a href="#story" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
              <a href="#itinerary" onClick={() => setMobileMenuOpen(false)}>Plan Trip</a>
              <a href="#impact" onClick={() => setMobileMenuOpen(false)}>Impact</a>
              <a href="#destinations" onClick={() => setMobileMenuOpen(false)} className="mt-4 px-8 py-3 bg-primary text-white rounded-full font-bold">
                Start Journey
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
