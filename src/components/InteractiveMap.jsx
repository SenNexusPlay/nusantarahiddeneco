import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mapData } from '../data/mapData';
import { FiMapPin, FiX } from 'react-icons/fi';
import { cn } from '../utils/cn';

export default function InteractiveMap() {
  const [activeSpot, setActiveSpot] = useState(null);

  return (
    <section id="destinations" className="py-24 bg-bg-base relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-text-base mb-4">
            Discover Hidden <span className="text-primary">Destinations</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our curated map of eco-tourism hotspots across the archipelago. Click to reveal their impact.
          </p>
        </div>

        <div className="relative w-full aspect-[4/3] md:aspect-[21/9] bg-blue-50/50 rounded-3xl border border-gray-200 overflow-hidden shadow-inner">
          {/* Abstract SVG Map Background representing Indonesia */}
          <svg viewBox="0 0 1000 400" className="absolute inset-0 w-full h-full object-cover opacity-20" preserveAspectRatio="none">
            <path d="M100,200 Q200,100 300,200 T500,200 T700,250 T900,200" fill="none" stroke="#1B5E20" strokeWidth="4" strokeDasharray="10 10" />
            <path d="M150,150 C 180,120 250,130 280,180 C 300,220 200,250 150,200 Z" fill="#4CAF50" />
            <path d="M350,220 C 400,200 450,210 480,240 C 500,270 420,290 350,260 Z" fill="#4CAF50" />
            <path d="M520,260 C 550,240 600,250 620,280 C 630,300 550,310 520,290 Z" fill="#4CAF50" />
            <path d="M680,220 C 720,180 800,200 850,250 C 880,290 750,320 680,280 Z" fill="#4CAF50" />
            <path d="M500,150 C 520,100 580,120 600,160 C 610,190 530,200 500,180 Z" fill="#4CAF50" />
          </svg>

          {mapData.map((spot, index) => (
            <div
              key={spot.id}
              className="absolute"
              style={{ left: spot.x, top: spot.y }}
            >
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.2 }}
                onClick={() => setActiveSpot(activeSpot?.id === spot.id ? null : spot)}
                className="relative -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                aria-label={`View details for ${spot.title}`}
              >
                <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75"></div>
                <div className={cn(
                  "relative w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110",
                  activeSpot?.id === spot.id ? "bg-accent" : "bg-primary group-hover:bg-secondary"
                )}>
                  <FiMapPin className="text-xl" />
                </div>
              </motion.button>
            </div>
          ))}

          <AnimatePresence>
            {activeSpot && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="absolute bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 md:w-96 glass rounded-2xl p-6 z-10"
              >
                <button 
                  onClick={() => setActiveSpot(null)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                  <FiX className="text-xl" />
                </button>
                <span className="text-xs font-bold uppercase tracking-wider text-secondary mb-2 block">
                  {activeSpot.location} • {activeSpot.type}
                </span>
                <h3 className="text-2xl font-serif font-bold text-text-base mb-2">
                  {activeSpot.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {activeSpot.description}
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-green-100 text-primary text-xs font-semibold rounded-full">
                    SDG 12
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-primary text-xs font-semibold rounded-full">
                    SDG 15
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
