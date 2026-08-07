'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/AnimationProvider';

// ── Types ─────────────────────────────────────────────────────────────────────

interface WorkshopSectionProps {
  className?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Workshop section sesuai desain Figma:
 * - Background dark dengan elemen dekoratif
 * - Judul "Workshops and student creativity" 
 * - Grid kartu workshop dengan wireframes
 * - Statistik 500+ di pojok
 *
 * Requirements: Sesuai Figma design
 */
export default function WorkshopSection({ className = '' }: WorkshopSectionProps) {
  const reducedMotion = useReducedMotion();

  // Sample workshop data
  const workshops = [
    { id: 1, title: 'Headline', description: 'Please add your content here. Keep it short and simple. And smile :)' },
    { id: 2, title: 'Headline', description: 'Please add your content here. Keep it short and simple. And smile :)' },
    { id: 3, title: 'Headline', description: 'Please add your content here. Keep it short and simple. And smile :)' },
    { id: 4, title: 'Headline', description: 'Please add your content here. Keep it short and simple. And smile :)' },
    { id: 5, title: 'Headline', description: 'Please add your content here. Keep it short and simple. And smile :)' },
    { id: 6, title: 'Headline', description: 'Please add your content here. Keep it short and simple. And smile :)' }
  ];

  const WorkshopCard = ({ workshop, index }: { workshop: any, index: number }) => (
    <motion.div
      className="bg-gray-200 rounded-xl p-3 sm:p-4 lg:p-6 min-h-[160px] sm:min-h-[180px] lg:min-h-[200px] flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      {/* Wireframe placeholder */}
      <div className="bg-gray-300 h-12 sm:h-16 lg:h-20 rounded-lg mb-3 sm:mb-4 relative overflow-hidden">
        <div className="absolute top-1 sm:top-2 right-1 sm:right-2 w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 bg-gray-400 rounded-full flex items-center justify-center">
          <div className="w-1 sm:w-1.5 lg:w-2 h-1 sm:h-1.5 lg:h-2 bg-gray-500 rounded-full"></div>
        </div>
      </div>
      
      <div>
        <h3 className="font-bold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">{workshop.title}</h3>
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{workshop.description}</p>
      </div>
    </motion.div>
  );

  const content = (
    <section className={`py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden ${className}`}>
      {/* Background decorative elements */}
      <div className="absolute top-1/2 right-10 sm:right-20 transform -translate-y-1/2 hidden md:block">
        <div className="w-24 sm:w-32 lg:w-40 h-2 bg-orange-500 rounded-full transform rotate-45 opacity-60"></div>
        <div className="w-20 sm:w-24 lg:w-32 h-2 bg-yellow-500 rounded-full transform rotate-45 mt-4 ml-4 opacity-40"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* Left Content */}
          <motion.div 
            className="space-y-6 lg:space-y-8 order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
              Workshops<br />
              and student<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                creativity
              </span>
            </h2>

            <p className="text-gray-300 max-w-md text-sm sm:text-base leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since 1500s, 
              when designers at Lettraset and James Moslay, the librarian at St Bride 
              Printing Library in London, took a 1914 Cicero translation and scrambled 
              it to make dummy text for Lettraset's Body Type sheets.
            </p>

            {/* Statistics */}
            <div>
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold">500+</div>
              <div className="text-gray-400 text-sm sm:text-base">Total Workshops</div>
            </div>
          </motion.div>

          {/* Right Content - Workshop Grid */}
          <motion.div 
            className="space-y-4 sm:space-y-6 order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {workshops.slice(0, 4).map((workshop, index) => (
                <WorkshopCard key={workshop.id} workshop={workshop} index={index} />
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {workshops.slice(4, 6).map((workshop, index) => (
                <WorkshopCard key={workshop.id} workshop={workshop} index={index + 4} />
              ))}
            </div>

            {/* Navigation - Ensure minimum touch targets */}
            <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <button className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200">
                <span className="text-base sm:text-lg">←</span>
              </button>
              <button className="w-11 h-11 min-h-[44px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200">
                <span className="text-base sm:text-lg">→</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );

  if (reducedMotion) {
    return content;
  }

  return content;
}