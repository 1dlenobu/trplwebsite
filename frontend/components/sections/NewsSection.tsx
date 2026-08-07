'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/AnimationProvider';
import Link from 'next/link';

// ── Types ─────────────────────────────────────────────────────────────────────

interface NewsSectionProps {
  className?: string;
}

interface NewsCardProps {
  news: {
    id: number;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    date: string;
  };
  index: number;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * News section sesuai desain Figma:
 * - Background putih
 * - Header "Our Latest News TRPL News" dengan gradasi
 * - Kartu berita dengan gambar, kategori, dan excerpt
 * - Button "View All"
 *
 * Requirements: Sesuai Figma design
 */
export default function NewsSection({ className = '' }: NewsSectionProps) {
  const reducedMotion = useReducedMotion();

  // Sample news data
  const newsData = [
    {
      id: 1,
      title: 'Mahasiswa TRPL Juara Kompetisi Nasional Software Development',
      excerpt: 'Tim mahasiswa Program Studi TRPL berhasil meraih juara pertama dalam kompetisi software development tingkat nasional dengan aplikasi inovatif mereka.',
      image: '/news-placeholder-1.jpg',
      category: 'Hot News',
      date: '2024-01-15'
    },
    {
      id: 2, 
      title: 'Kolaborasi Industri: Workshop AI dan Machine Learning',
      excerpt: 'TRPL mengadakan workshop intensif tentang AI dan Machine Learning bekerjasama dengan perusahaan teknologi terdepan untuk meningkatkan skill mahasiswa.',
      image: '/news-placeholder-2.jpg', 
      category: 'Hot News',
      date: '2024-01-10'
    }
  ];

  const NewsCard = ({ news, index }: NewsCardProps) => (
    <motion.div
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group max-w-md mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true }}
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-700 overflow-hidden">
        {/* Placeholder image dengan overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        
        {/* Category badge */}
        <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          {news.category}
        </div>
        
        {/* Placeholder content */}
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">TRPL</div>
            <div className="text-sm opacity-80">News Image</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
          {news.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {news.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-xs">
            {new Date(news.date).toLocaleDateString('id-ID', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
          
          <Link 
            href={`/berita/${news.id}`}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
          >
            Baca Selengkapnya →
          </Link>
        </div>
      </div>
    </motion.div>
  );

  const content = (
    <section className={`py-20 bg-gray-50 ${className}`}>
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block">
            <div className="text-lg text-gray-600 mb-2">Our Latest News</div>
            <h2 className="text-4xl lg:text-5xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                TRPL News
              </span>
            </h2>
          </div>
        </motion.div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {newsData.map((news, index) => (
            <NewsCard key={news.id} news={news} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link 
            href="/berita"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
          >
            View All
            <span className="text-lg">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );

  if (reducedMotion) {
    return content;
  }

  return content;
}