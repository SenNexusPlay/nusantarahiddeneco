import { motion, useScroll, useTransform } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-black py-32 px-4">
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=2000" 
          alt="Indonesian landscape" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 text-center max-w-5xl mx-auto flex-1 flex flex-col justify-center items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold leading-tight md:leading-snug mb-8 drop-shadow-lg">
            Travel Beyond Destinations, <br />
            <span className="text-accent italic">Leave a Positive Legacy.</span>
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl mx-auto drop-shadow-md"
        >
          Discover hidden eco-tourism gems across Indonesia while supporting local communities and protecting nature.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <a href="#destinations" className="inline-block px-8 py-4 bg-primary text-white text-lg font-bold rounded-full hover:bg-secondary transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(76,175,80,0.4)]">
            Start Your Eco-Journey
          </a>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-white/80 text-sm tracking-widest uppercase mb-2">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FiChevronDown className="text-white text-3xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}
