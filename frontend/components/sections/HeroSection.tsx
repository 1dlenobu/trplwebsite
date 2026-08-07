'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/AnimationProvider';
import { Button } from '@/components/ui';

// ── Types ─────────────────────────────────────────────────────────────────────

interface HeroSectionProps {
  heroTitle: string;
  heroDescription: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Homepage hero section dengan desain sesuai Figma:
 * - Background dark dengan gradasi
 * - Judul besar "Teknologi Rekayasa Perangkat Lunak" di kiri
 * - Code editor visual di kanan dengan syntax highlighting
 * - Statistik 500+ di pojok kanan
 * - Cards dengan informasi Lorem Ipsum di bawah
 *
 * Requirements: 6.1, 6.7, 19.1
 */
export default function HeroSection({ heroTitle, heroDescription }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();

  const content = (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8">
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              Teknologi<br />
              Rekayasa<br />
              Perangkat<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Lunak
              </span>
            </motion.h1>

            <motion.p 
              className="text-base sm:text-lg text-gray-300 max-w-md leading-relaxed"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {heroDescription || "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-black font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base"
              >
                Let's Explore
              </Button>
            </motion.div>

            {/* Info Cards - Stack on mobile */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 lg:mt-12">
              <motion.div 
                className="bg-pink-400 p-3 sm:p-4 rounded-xl flex-1 max-w-xs"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full mt-1 flex-shrink-0"></div>
                  <div className="text-black min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm">Lorem Ipsum Sit Dolor Amet</h4>
                    <p className="text-xs opacity-80 leading-relaxed">Lorem ipsum sit simply dummy text of the printing and typesetting industry.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="bg-green-400 p-3 sm:p-4 rounded-xl flex-1 max-w-xs"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full mt-1 flex-shrink-0"></div>
                  <div className="text-black min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm">Lorem Ipsum Sit Dolor Amet</h4>
                    <p className="text-xs opacity-80 leading-relaxed">Lorem ipsum sit simply dummy text of the printing and typesetting industry.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Content - Code Editor */}
          <div className="space-y-4 lg:space-y-6 mt-8 lg:mt-0">
            {/* Code Editor Window */}
            <motion.div 
              className="bg-slate-800 rounded-xl border border-slate-600 overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Window Header */}
              <div className="bg-slate-700 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-2 sm:w-3 h-2 sm:h-3 bg-red-400 rounded-full"></div>
                  <div className="w-2 sm:w-3 h-2 sm:h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-2 sm:w-3 h-2 sm:h-3 bg-green-400 rounded-full"></div>
                </div>
                <span className="text-xs sm:text-sm text-gray-300 ml-2 sm:ml-4 truncate">~ trpl-stack-architecture.ts</span>
              </div>

              {/* Code Content */}
              <div className="p-3 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto">
                <div className="space-y-1 sm:space-y-2 min-w-max">
                  <div className="text-purple-400">import</div>
                  <div className="text-blue-300 ml-2 sm:ml-4">{"{ architecture }"} from <span className="text-green-300">'@trpl/next'</span>;</div>
                  <div className="mt-2 sm:mt-4"></div>
                  <div className="text-blue-300">export</div>
                  <div className="text-yellow-300 ml-2 sm:ml-4">async function</div>
                  <div className="text-green-300 ml-2 sm:ml-4">{"architecture() {"}</div>
                  <div className="text-blue-300 ml-4 sm:ml-8">const res = await</div>
                  <div className="text-green-300 ml-4 sm:ml-8">fetch('https://trpl.kampus.ac.id/api/prodi');</div>
                  <div className="text-yellow-300 ml-4 sm:ml-8">return res.json();</div>
                  <div className="text-green-300 ml-2 sm:ml-4">{"}"}</div>
                </div>
              </div>

              {/* Terminal Output */}
              <div className="bg-slate-900 px-3 sm:px-6 py-3 sm:py-4 border-t border-slate-600">
                <div className="text-green-400 text-xs sm:text-sm font-mono">
                  <div>Headless CMS API Connected</div>
                  <div className="text-gray-400 mt-1 sm:mt-2">Strapi ⚡ PostgreSQL</div>
                </div>
              </div>
            </motion.div>

            {/* Statistics Card */}
            <motion.div 
              className="text-center sm:text-right"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="text-4xl sm:text-6xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                500+
              </div>
              <div className="text-gray-400 text-sm sm:text-lg">
                Total Students
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );

  if (reducedMotion) {
    return content;
  }

  return content;
}
