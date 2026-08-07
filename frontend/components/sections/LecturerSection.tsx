'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/AnimationProvider';
import Image from 'next/image';
import Link from 'next/link';

// ── Types ─────────────────────────────────────────────────────────────────────

interface LecturerSectionProps {
  className?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Lecturer section sesuai desain Figma:
 * - Background dark dengan gradasi orange
 * - Judul "Lecturer & Expert Software Engineer Technology" di kiri atas
 * - Grid kartu dosen dengan foto, nama, dan badge
 * - Style seperti social media profile cards
 *
 * Requirements: Sesuai Figma design
 */
export default function LecturerSection({ className = '' }: LecturerSectionProps) {
  const reducedMotion = useReducedMotion();

  // Sample lecturer data (nanti akan diambil dari API)
  const lecturers = [
    {
      id: 1,
      name: 'Sophie Bennett',
      title: 'Product Designer and President',
      company: 'UI & UX Company',
      followers: 312,
      following: 45,
      isOnline: true,
      avatar: '/placeholder-avatar.jpg' // Placeholder image
    },
    {
      id: 2,
      name: 'Sophie Bennett', 
      title: 'Product Designer and President',
      company: 'UI & UX Company',
      followers: 312,
      following: 45,
      isOnline: true,
      avatar: '/placeholder-avatar.jpg'
    },
    {
      id: 3,
      name: 'Sophie Bennett',
      title: 'Product Designer and President', 
      company: 'UI & UX Company',
      followers: 312,
      following: 45,
      isOnline: true,
      avatar: '/placeholder-avatar.jpg'
    }
  ];

  const staff = [
    {
      id: 4,
      name: 'Sophie Bennett',
      title: 'Product Designer and President',
      company: 'UI & UX Company', 
      followers: 312,
      following: 45,
      isOnline: true,
      avatar: '/placeholder-avatar.jpg'
    },
    {
      id: 5,
      name: 'Sophie Bennett',
      title: 'Product Designer and President',
      company: 'UI & UX Company',
      followers: 312,
      following: 45,
      isOnline: true, 
      avatar: '/placeholder-avatar.jpg'
    },
    {
      id: 6,
      name: 'Sophie Bennett',
      title: 'Product Designer and President',
      company: 'UI & UX Company',
      followers: 312,
      following: 45,
      isOnline: true,
      avatar: '/placeholder-avatar.jpg'
    }
  ];

  const LecturerCard = ({ lecturer, index }: { lecturer: any, index: number }) => (
    <motion.div
      className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 w-full max-w-xs mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      {/* Header dengan avatar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-shrink-0">
          <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-gray-300 to-gray-500 rounded-2xl flex items-center justify-center">
            <span className="text-white font-bold text-sm sm:text-lg">{lecturer.name.charAt(0)}</span>
          </div>
          {lecturer.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-4 sm:w-6 h-4 sm:h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-1 sm:w-2 h-1 sm:h-2 bg-white rounded-full"></div>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-sm sm:text-lg truncate">{lecturer.name}</h3>
          <p className="text-gray-600 text-xs sm:text-sm leading-tight">{lecturer.title}</p>
          <p className="text-gray-500 text-xs leading-tight">{lecturer.company}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center text-xs sm:text-sm text-gray-600 mb-4">
        <span>{lecturer.followers} Followers</span>
        <span>{lecturer.following} Following</span>
      </div>

      {/* Follow button - Ensure minimum touch target */}
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 text-sm min-h-[44px]">
        Follow →
      </button>
    </motion.div>
  );

  const content = (
    <section className={`py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 text-white relative overflow-hidden ${className}`}>
      {/* Background decorative elements */}
      <div className="absolute top-10 sm:top-20 right-5 sm:right-10 w-20 sm:w-32 h-20 sm:h-32 bg-orange-500 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-16 sm:w-24 h-16 sm:h-24 bg-yellow-500 rounded-full opacity-20 blur-2xl"></div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        
        {/* Header */}
        <motion.div 
          className="mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight max-w-2xl">
            Lecturer & Expert<br />
            Software Engineer<br />
            Technology
          </h2>
          <p className="text-gray-300 mt-4 lg:mt-6 max-w-md text-sm sm:text-base leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since 1500s, 
            when designers at Lettraset and James Moslay, the librarian at St Bride 
            Printing Library in London, took a 1914 Cicero translation and scrambled 
            it to make dummy text for Lettraset's Body Type sheets.
          </p>
          
          {/* Statistics */}
          <div className="flex gap-8 sm:gap-12 mt-6 lg:mt-8">
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold">6+</div>
              <div className="text-gray-400 text-xs sm:text-sm">Total Lab</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold">10+</div>
              <div className="text-gray-400 text-xs sm:text-sm">Total Lecturer</div>
            </div>
          </div>
        </motion.div>

        {/* Lecturer Cards */}
        <div className="mb-12 lg:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 lg:mb-8 text-center leading-tight">
            Lecturer & Expert Software<br />
            Engineer Technology
          </h3>
          <h4 className="text-lg sm:text-xl font-semibold mb-4 lg:mb-6">Lecturer</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8 lg:mb-12">
            {lecturers.map((lecturer, index) => (
              <LecturerCard key={lecturer.id} lecturer={lecturer} index={index} />
            ))}
          </div>

          <h4 className="text-lg sm:text-xl font-semibold mb-4 lg:mb-6">Staff</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {staff.map((member, index) => (
              <LecturerCard key={member.id} lecturer={member} index={index + 3} />
            ))}
          </div>
        </div>

        {/* Navigation arrows - Ensure minimum touch target */}
        <div className="flex justify-center gap-4">
          <button className="w-12 h-12 min-h-[44px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200">
            <span className="text-lg sm:text-xl">←</span>
          </button>
          <button className="w-12 h-12 min-h-[44px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200">
            <span className="text-lg sm:text-xl">→</span>
          </button>
        </div>
      </div>
    </section>
  );

  if (reducedMotion) {
    return content;
  }

  return content;
}