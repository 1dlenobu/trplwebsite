'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/AnimationProvider';
import Image from 'next/image';

// ── Types ─────────────────────────────────────────────────────────────────────

interface AboutSectionProps {
  className?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * About section sesuai desain Figma:
 * - Background putih
 * - Foto mahasiswa di kiri
 * - Teks "About Software Engineer Technology" di kanan
 * - Statistik 500+, 6+, 10+ di bawah
 *
 * Requirements: Sesuai Figma design
 */
export default function AboutSection({ className = '' }: AboutSectionProps) {
  const reducedMotion = useReducedMotion();

  const content = (
    <section className={`py-12 sm:py-16 lg:py-20 bg-white ${className}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left - Image */}
          <motion.div 
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder untuk foto mahasiswa */}
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
                <div className="text-white text-center p-4">
                  <div className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-2 lg:mb-4">TRPL</div>
                  <div className="text-sm sm:text-base lg:text-lg">Student Achievement</div>
                  <div className="text-xs sm:text-sm opacity-80 mt-1 lg:mt-2">Software Engineering Excellence</div>
                </div>
              </div>
              
              {/* Overlay text seperti di Figma */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 text-white">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold">IT CHAMPION</div>
                <div className="text-xs sm:text-sm opacity-90 mt-1">Software Development Competition Winner</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div 
            className="space-y-6 lg:space-y-8 order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="text-gray-600 font-medium mb-3 lg:mb-4 text-sm sm:text-base">About</div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight mb-4 lg:mb-6">
                Software Engineer<br />
                Technology
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy text ever since 1500s, 
                when designers at Lettraset and James Moslay, the librarian at St Bride 
                Printing Library in London, took a 1914 Cicero translation and scrambled 
                it to make dummy text for Lettraset's Body Type sheets.
              </p>
            </div>

            {/* Statistics - Responsive grid */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-1 lg:mb-2">500+</div>
                <div className="text-gray-600 text-xs sm:text-sm font-medium leading-tight">Total Active Students</div>
              </motion.div>

              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-1 lg:mb-2">6+</div>
                <div className="text-gray-600 text-xs sm:text-sm font-medium leading-tight">Total Lab</div>
              </motion.div>

              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-1 lg:mb-2">10+</div>
                <div className="text-gray-600 text-xs sm:text-sm font-medium leading-tight">Total Lecturer</div>
              </motion.div>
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