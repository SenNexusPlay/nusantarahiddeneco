import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const StatCard = ({ title, value, prefix = "", suffix = "", delay }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value.replace(/,/g, ''));
      const duration = 2000;
      let startTimestamp = null;

      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * (end - start) + start));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass rounded-3xl p-8 text-center"
    >
      <div className="text-5xl font-black text-primary mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-600 font-medium uppercase tracking-wider text-sm">
        {title}
      </div>
    </motion.div>
  );
};

export default function ImpactSection() {
  return (
    <section id="impact" className="py-24 relative overflow-hidden bg-bg-base">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518602164578-cd0074062767?auto=format&fit=crop&q=80&w=2000" 
          alt="Forest canopy" 
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-text-base mb-4">
            Our Collective <span className="text-secondary">Impact</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transparent, real-time data showing how the Nusantara Eco-Path community is making a difference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Trees Planted" value="24500" suffix="+" delay={0.1} />
          <StatCard title="Local Income Generated" value="125000" prefix="$" delay={0.2} />
          <StatCard title="Plastic Waste Reduced" value="8500" suffix=" kg" delay={0.3} />
          <StatCard title="Carbon Offset" value="150" suffix=" Tons" delay={0.4} />
        </div>
      </div>
    </section>
  );
}
