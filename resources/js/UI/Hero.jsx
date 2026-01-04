import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const [isLoading, setIsLoading] = useState(true);

  // Hook untuk efek paralaks
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]); // Gambar bergerak ke bawah saat scroll

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    // --- Struktur Utama Hero ---
    // Menggunakan h-screen untuk tampilan penuh dan overflow-hidden untuk mencegah scroll di dalam hero
    <section className="relative h-screen w-full overflow-hidden bg-gray-900">

      {/* --- Lapisan Gambar dengan Efek Paralaks --- */}
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        style={{ y }}
      >
        <img
          src="/image/hero_bg.jpg"
          alt="SDN 1 Sadewata"
          className="w-full h-full object-cover"
          style={{ scale: 1.1 }} // Sedikit zoom untuk mencegah white space saat bergerak
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&h=1080&fit=crop&q=80";
          }}
        />
        {/* Overlay gradien untuk kontras teks yang lebih baik */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/60"></div>
      </motion.div>

      {/* --- Lapisan Konten --- */}
      {/* z-10 memastikan konten berada di atas gambar */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl">

            {/* Animasi untuk Judul */}
            <motion.h1
              className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Membentuk Generasi
              <span className="mt-2 block text-blue-400">Cerdas & Berkarakter</span>
            </motion.h1>

            {/* Animasi untuk Paragraf */}
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              Lembaga pendidikan berkualitas yang mengutamakan pengembangan akademik, karakter, dan kreativitas siswa sejak tahun 1985.
            </motion.p>

            {/* Animasi untuk Tombol */}
            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              <button className="group inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-semibold text-gray-900 transition-all hover:bg-gray-100 hover:shadow-xl">
                <span>Profil Sekolah</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/50">
                <span>Hubungi Kami</span>
              </button>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
