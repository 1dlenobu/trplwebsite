import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import LecturerSection from '@/components/sections/LecturerSection';
import WorkshopSection from '@/components/sections/WorkshopSection';
import NewsSection from '@/components/sections/NewsSection';

// ISR: revalidate homepage data every hour
export const revalidate = 3600;

// ── Page ─────────────────────────────────────────────────────────────────────

/**
 * Homepage (Server Component) - Sesuai desain Figma.
 *
 * Layout section berurutan:
 * 1. HeroSection - "Teknologi Rekayasa Perangkat Lunak" dengan code editor
 * 2. AboutSection - "Software Engineer Technology" dengan foto mahasiswa
 * 3. LecturerSection - Daftar dosen dengan kartu profil
 * 4. WorkshopSection - "Workshops and student creativity" 
 * 5. NewsSection - "TRPL News" dengan artikel berita
 *
 * Requirements: 6.1–6.7, 19.1, Figma Design
 */
export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* ── Hero Section ──────────────────────────────────────────── */}
      <HeroSection
        heroTitle="Teknologi Rekayasa Perangkat Lunak"
        heroDescription="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s."
      />

      {/* ── About Section ─────────────────────────────────────────── */}
      <AboutSection />

      {/* ── Lecturer Section ──────────────────────────────────────── */}
      <LecturerSection />

      {/* ── Workshop Section ──────────────────────────────────────── */}
      <WorkshopSection />

      {/* ── News Section ──────────────────────────────────────────── */}
      <NewsSection />
    </main>
  );
}
