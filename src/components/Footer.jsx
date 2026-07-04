import { FiHeart, FiGlobe, FiMapPin, FiMail, FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-text-base text-gray-300 py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 lg:col-span-1">
            <span className="text-2xl font-serif font-bold text-white mb-6 block">
              Nusantara<span className="text-accent">Path</span>
            </span>
            <p className="text-sm leading-relaxed mb-6">
              Empowering local communities and preserving Indonesia's natural heritage through sustainable tourism.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors hover:scale-110 transform duration-300">
                <FiInstagram className="text-white" />
              </a>
              <a href="#" aria-label="Follow us on Twitter" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors hover:scale-110 transform duration-300">
                <FiTwitter className="text-white" />
              </a>
              <a href="#" aria-label="Follow us on Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors hover:scale-110 transform duration-300">
                <FiFacebook className="text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider">QUICK LINKS</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#destinations" className="hover:text-accent transition-colors">Our Destinations</a></li>
              <li><a href="#story" className="hover:text-accent transition-colors">The Narrative</a></li>
              <li><a href="#itinerary" className="hover:text-accent transition-colors">Plan Your Trip</a></li>
              <li><a href="#impact" className="hover:text-accent transition-colors">Sustainability Impact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider">CONTACT</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-accent mt-1 flex-shrink-0" />
                <span>Ubud, Bali<br/>Indonesia 80571</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-accent flex-shrink-0" />
                <span>hello@nusantarapath.eco</span>
              </li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <h4 className="text-white font-bold mb-6 tracking-wider">STAY UPDATED</h4>
            <p className="text-sm mb-4">Join our newsletter for the latest eco-tourism insights.</p>
            <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-6 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                aria-label="Email address for newsletter"
                required
              />
              <button 
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1 w-10 h-10 rounded-full bg-accent text-text-base flex items-center justify-center hover:bg-white transition-colors"
              >
                <FiMail />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p className="flex items-center gap-2">
            Made with <FiHeart className="text-red-500" /> for Indonesia's Future.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <FiGlobe className="text-accent" />
              Supporting SDG 12 & 15
            </span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
