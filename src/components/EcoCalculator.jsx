import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { cn } from '../utils/cn';
import { FaMotorcycle, FaCar, FaBus, FaTrain, FaPlane } from 'react-icons/fa';

const TRANSPORT_MODES = [
  { id: 'motorcycle', label: 'Motorcycle', factor: 0.1, icon: FaMotorcycle },
  { id: 'car', label: 'Car', factor: 0.2, icon: FaCar },
  { id: 'bus', label: 'Bus', factor: 0.05, icon: FaBus },
  { id: 'train', label: 'Train', factor: 0.03, icon: FaTrain },
  { id: 'airplane', label: 'Airplane', factor: 0.25, icon: FaPlane }
];

export default function EcoCalculator() {
  const [distance, setDistance] = useLocalStorage('eco-distance', 100);
  const [mode, setMode] = useLocalStorage('eco-transport', 'car');

  const selectedMode = useMemo(() => TRANSPORT_MODES.find(m => m.id === mode), [mode]);
  
  const emission = useMemo(() => {
    return Math.round(distance * selectedMode.factor);
  }, [distance, selectedMode]);

  const score = useMemo(() => {
    if (emission < 20) return { label: 'Excellent', color: 'text-green-500' };
    if (emission < 50) return { label: 'Good', color: 'text-blue-500' };
    if (emission < 100) return { label: 'Moderate', color: 'text-yellow-500' };
    return { label: 'High Impact', color: 'text-red-500' };
  }, [emission]);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-primary rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col lg:flex-row gap-12">
            
            <div className="flex-1 text-white">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Carbon Footprint Calculator</h2>
              <p className="text-white/80 mb-8">
                Estimate the environmental impact of your travel to Indonesia and discover ways to offset your emissions.
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/90">Transportation Mode</label>
                  <div className="flex flex-wrap gap-3">
                    {TRANSPORT_MODES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setMode(t.id)}
                        className={cn(
                          "px-4 py-3 rounded-xl flex items-center gap-2 transition-all font-medium",
                          mode === t.id 
                            ? "bg-white text-primary shadow-lg scale-105" 
                            : "bg-white/10 text-white hover:bg-white/20"
                        )}
                      >
                        <t.icon className="text-xl" /> <span>{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/90">
                    Distance (km): <span className="text-xl text-accent font-bold">{distance}</span>
                  </label>
                  <input 
                    type="range" 
                    min="10" 
                    max="5000" 
                    step="10"
                    value={distance} 
                    onChange={(e) => setDistance(Number(e.target.value))}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>
              </div>
            </div>

            <div className="w-full lg:w-80 bg-white rounded-2xl p-6 shadow-xl flex flex-col justify-center items-center text-center">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Est. Emission</span>
              
              <motion.div 
                key={emission}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-6xl font-black text-text-base mb-1"
              >
                {emission}<span className="text-2xl text-gray-400">kg</span>
              </motion.div>
              <span className="text-gray-500 mb-6">CO₂ Equivalent</span>

              <div className="w-full h-px bg-gray-100 mb-6"></div>

              <span className="text-sm font-semibold text-gray-600 mb-1">Sustainability Score</span>
              <span className={cn("text-2xl font-bold mb-4", score.color)}>
                {score.label}
              </span>

              {emission > 50 && (
                <div className="bg-green-50 p-3 rounded-lg border border-green-100 mt-2 text-sm text-green-800">
                  <strong>Tip:</strong> Consider planting {Math.ceil(emission / 20)} trees to offset this journey!
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
