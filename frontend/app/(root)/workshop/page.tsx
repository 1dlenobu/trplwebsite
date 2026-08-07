import WorkshopSection from '@/components/sections/WorkshopSection';

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata = {
  title: 'Workshop - Program Studi TRPL',
  description: 'Workshop dan aktivitas kreativitas mahasiswa Program Studi TRPL',
};

// ── Page ──────────────────────────────────────────────────────────────────────

/**
 * Workshop page - menampilkan workshop dan aktivitas kreativitas mahasiswa
 */
export default function WorkshopPage() {
  return (
    <main className="min-h-screen pt-20">
      <WorkshopSection />
      
      {/* Additional Workshop Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Upcoming Workshops</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Workshop Card 1 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  Frontend Development
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Modern React Development
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn the latest React features including hooks, context, and modern state management.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">2 Feb 2024</span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Register
                  </button>
                </div>
              </div>

              {/* Workshop Card 2 */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  Backend Development
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Node.js & API Development
                </h3>
                <p className="text-gray-600 mb-4">
                  Build scalable backend services with Node.js, Express, and database integration.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">9 Feb 2024</span>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                    Register
                  </button>
                </div>
              </div>

              {/* Workshop Card 3 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  Mobile Development
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Flutter Cross-Platform
                </h3>
                <p className="text-gray-600 mb-4">
                  Create beautiful mobile apps for both iOS and Android using Flutter framework.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">16 Feb 2024</span>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Register
                  </button>
                </div>
              </div>
            </div>

            {/* Workshop Statistics */}
            <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-2xl text-white text-center">
              <h3 className="text-2xl font-bold mb-6">Workshop Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-3xl font-bold text-blue-400">50+</div>
                  <div className="text-sm text-gray-300">Workshops Conducted</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400">1000+</div>
                  <div className="text-sm text-gray-300">Students Participated</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400">20+</div>
                  <div className="text-sm text-gray-300">Industry Partners</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-400">95%</div>
                  <div className="text-sm text-gray-300">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}