import AboutSection from '@/components/sections/AboutSection';

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata = {
  title: 'About - Program Studi TRPL',
  description: 'Tentang Program Studi Teknik Rekayasa Perangkat Lunak - Software Engineer Technology',
};

// ── Page ──────────────────────────────────────────────────────────────────────

/**
 * About page - menampilkan informasi tentang program studi TRPL
 * menggunakan AboutSection yang sama seperti di homepage
 */
export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <AboutSection />
      
      {/* Additional About Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Program Overview</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Curriculum</h3>
                <p className="text-gray-600 mb-6">
                  Program Studi TRPL dirancang untuk membekali mahasiswa dengan keterampilan 
                  teknis dan soft skills yang diperlukan dalam industri pengembangan perangkat lunak.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Software Engineering Fundamentals</li>
                  <li>• Web Development (Frontend & Backend)</li>
                  <li>• Mobile Application Development</li>
                  <li>• Database Design & Management</li>
                  <li>• Software Testing & Quality Assurance</li>
                  <li>• Project Management</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Career Prospects</h3>
                <p className="text-gray-600 mb-6">
                  Lulusan TRPL memiliki prospek karir yang luas di berbagai bidang teknologi 
                  informasi dan industri digital.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Software Developer</li>
                  <li>• Full Stack Developer</li>
                  <li>• Mobile App Developer</li>
                  <li>• Quality Assurance Engineer</li>
                  <li>• DevOps Engineer</li>
                  <li>• Technical Project Manager</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}