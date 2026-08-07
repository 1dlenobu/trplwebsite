import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container-padded text-center max-w-2xl">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="text-8xl sm:text-9xl md:text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 leading-none">
            404
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 mt-4">
            Halaman Tidak Ditemukan
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-md mx-auto">
            Halaman yang Anda cari tidak ada atau telah dipindahkan.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            href="/"
            className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 min-h-[44px] flex items-center justify-center"
          >
            Kembali ke Beranda
          </Link>
          
          <Link 
            href="/berita"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-3 rounded-full font-medium transition-all duration-300 min-h-[44px] flex items-center justify-center"
          >
            Lihat Berita
          </Link>
        </div>

        {/* Popular Links */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <h2 className="text-lg font-semibold text-white mb-4">Halaman Populer</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/dosen" className="text-gray-300 hover:text-white transition-colors">
              Lecturer
            </Link>
            <Link href="/workshop" className="text-gray-300 hover:text-white transition-colors">
              Workshop
            </Link>
            <Link href="/berita" className="text-gray-300 hover:text-white transition-colors">
              News
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
