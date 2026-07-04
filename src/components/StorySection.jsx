import { motion } from 'framer-motion';

export default function StorySection() {
  const steps = [
    {
      title: 'Arrive with Purpose',
      content: 'Instead of staying at large resorts, our travelers begin their journey at local homestays, directly contributing to the village economy. By immersing yourself in the daily life of your hosts, you foster authentic connections and ensure your travel funds stay within the community that needs them most.',
      image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Immerse in Culture',
      content: 'Participate in traditional weaving, learn organic farming techniques, and share meals prepared with locally sourced ingredients. Our cultural workshops are led by village elders, offering you a rare window into the ancient wisdom and sustainable practices that have protected these lands for generations.',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Leave a Legacy',
      content: 'Spend a day restoring coral reefs or planting endemic trees, ensuring your footprint is positive and long-lasting. Whether it’s participating in beach clean-ups or funding local conservation initiatives, every journey actively reverses environmental degradation and empowers future generations.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="story" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20 text-center">
          <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Our Narrative</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-text-base mb-6">
            A Journey of <span className="text-accent">Transformation</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience what it means to travel consciously. Every step of your journey is designed to empower locals and preserve nature.
          </p>
        </div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
                className="w-full lg:w-1/2 relative group"
              >
                <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-2xl transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="relative z-10 rounded-2xl w-full h-[450px] object-cover shadow-xl"
                />
              </motion.div>
              
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex items-center gap-6 mb-6"
                >
                  <span className="text-7xl font-serif font-black text-secondary/30 drop-shadow-sm">0{index + 1}</span>
                  <h3 className="text-4xl font-serif font-bold text-text-base leading-tight">{step.title}</h3>
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-lg text-gray-600 leading-relaxed pl-4 md:pl-10 lg:pl-24 border-l-4 border-accent/50"
                >
                  {step.content}
                </motion.p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
