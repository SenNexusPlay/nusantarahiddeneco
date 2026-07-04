import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { activitiesData } from '../data/activitiesData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { FiPlus, FiTrash2, FiCheck } from 'react-icons/fi';
import { cn } from '../utils/cn';

export default function ItineraryBuilder() {
  const [selectedIds, setSelectedIds] = useLocalStorage('eco-path-itinerary', []);

  const toggleActivity = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(itemId => itemId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedActivities = useMemo(() => {
    return selectedIds.map(id => activitiesData.find(a => a.id === id)).filter(Boolean);
  }, [selectedIds]);

  const totalImpact = useMemo(() => {
    return selectedActivities.reduce((acc, curr) => ({
      carbonOffset: acc.carbonOffset + curr.impact.carbonOffset,
      localIncome: acc.localIncome + curr.impact.localIncome
    }), { carbonOffset: 0, localIncome: 0 });
  }, [selectedActivities]);

  return (
    <section id="itinerary" className="py-24 bg-bg-base relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-text-base mb-4">
            Build Your <span className="text-primary">Eco-Itinerary</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select activities to add to your journey. Watch how your choices directly impact local communities and the environment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Activities List */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-serif font-bold text-text-base mb-6">Available Experiences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activitiesData.map(activity => {
                const isSelected = selectedIds.includes(activity.id);
                return (
                  <motion.div
                    key={activity.id}
                    whileHover={{ y: -5 }}
                    className={cn(
                      "bg-white rounded-2xl overflow-hidden shadow-sm border transition-all duration-300",
                      isSelected ? "border-secondary ring-2 ring-secondary/20" : "border-gray-200 hover:shadow-md"
                    )}
                  >
                    <div className="h-40 relative overflow-hidden">
                      <img src={activity.image} alt={activity.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-text-base">
                        {activity.duration}
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="text-xl font-bold mb-2">{activity.title}</h4>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{activity.description}</p>
                      
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div className="flex gap-4 text-xs font-semibold text-primary">
                          <span>+{activity.impact.carbonOffset}kg CO₂</span>
                          <span>+${activity.impact.localIncome}</span>
                        </div>
                        <button
                          onClick={() => toggleActivity(activity.id)}
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                            isSelected ? "bg-secondary text-white" : "bg-gray-100 text-gray-600 hover:bg-primary hover:text-white"
                          )}
                        >
                          {isSelected ? <FiCheck /> : <FiPlus />}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Itinerary Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-serif font-bold text-text-base mb-6">Your Journey</h3>
              
              <div className="bg-bg-base rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Activities Selected</span>
                  <span className="font-bold text-xl">{selectedActivities.length}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Carbon Offset</span>
                  <span className="font-bold text-xl text-secondary">{totalImpact.carbonOffset}kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Local Contribution</span>
                  <span className="font-bold text-xl text-primary">${totalImpact.localIncome}</span>
                </div>
              </div>

              <div className="space-y-3 mb-8 min-h-[200px]">
                <AnimatePresence>
                  {selectedActivities.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center text-gray-400 py-10"
                    >
                      Your itinerary is empty. Add activities to start planning!
                    </motion.div>
                  ) : (
                    selectedActivities.map((activity) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100"
                      >
                        <span className="text-sm font-medium line-clamp-1 flex-1">{activity.title}</span>
                        <button 
                          onClick={() => toggleActivity(activity.id)}
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors ml-2"
                        >
                          <FiTrash2 className="text-sm" />
                        </button>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              <button 
                disabled={selectedActivities.length === 0}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
