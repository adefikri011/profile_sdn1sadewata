import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

// Data berita (saya biarkan seperti aslinya)
const beritaUnggulan = [
  {
    title: "Upacara Hari Pendidikan Nasional",
    description: "Pelaksanaan upacara bendera dalam rangka memperingati Hari Pendidikan Nasional dengan penuh khidmat.",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&h=600&fit=crop&q=80",
    date: "2 Mei 2026",
  },
  {
    title: "Prestasi Akademik Tingkat Kecamatan",
    description: "Siswa-siswi SDN 1 Sadewata berhasil meraih juara umum dalam Olimpiade Sains tingkat kecamatan.",
    image: "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=800&h=600&fit=crop&q=80",
    date: "20 April 2026",
  },
];

const beritaTerkini = [
  {
    title: "Program Literasi Pagi",
    description: "Menumbuhkan minat baca siswa sejak dini melalui kegiatan membaca bersama 15 menit sebelum pembelajaran dimulai.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop&q=80",
    date: "10 April 2026",
  },
  {
    title: "Kegiatan Pramuka Sekolah",
    description: "Pembinaan karakter dan kedisiplinan melalui kegiatan kepramukaan rutin setiap hari Sabtu.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop&q=80",
    date: "5 April 2026",
  },
  {
    title: "Kerja Bakti Lingkungan",
    description: "Menanamkan kepedulian terhadap lingkungan sekolah melalui kegiatan kerja bakti bersama wali murid.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
    date: "1 April 2026",
  },
  {
    title: "Workshop Guru",
    description: "Peningkatan kompetensi guru melalui workshop tentang pembelajaran berbasis digital.",
    image: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?w=600&h=400&fit=crop&q=80",
    date: "28 Maret 2026",
  },
  {
    title: "Peringatan Hari Kartini",
    description: "Siswa perempuan tampil memukau dalam fashion show busana daerah memperingati Hari Kartini.",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=400&fit=crop&q=80",
    date: "21 April 2026",
  },
  {
    title: "Lomba Seni dan Kreasi",
    description: "Ajang menampilkkan bakat seni dan kreativitas siswa dalam berbagai bidang.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop&q=80",
    date: "15 Maret 2026",
  },
];

// --- KOMPONEN KARTU SPOTLIGHT UNTUK BERITA TERKINI ---
const CardSpotlight = ({ title, description, image, date }) => {
  const divRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current || isFocused) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setIsFocused(true);
    setOpacity(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setOpacity(0);
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative group rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      {/* Efek Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
        }}
      />

      {/* Konten Kartu */}
      <div className="relative z-10">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="p-6">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{date}</p>
          <h3 className="mt-2 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{title}</h3>
          <p className="mt-3 text-sm text-gray-600 line-clamp-3">{description}</p>
          <div className="mt-4 flex items-center text-blue-600 font-medium">
            Baca Selengkapnya
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};


export default function Berita() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    // Background dengan sedikit aksen
    <section ref={ref} id="berita" className="bg-gradient-to-b from-white to-gray-50 py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-28">

        {/* BERITA UNGGULAN - DESAIN EDITORIAL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-12">
            <span className="text-sm font-semibold tracking-widest text-blue-700 uppercase">Berita Utama</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">Berita Unggulan</h2>
            <p className="mt-4 max-w-2xl text-gray-600 text-lg">
              Sorotan kegiatan dan prestasi terbaik dari SDN 1 Sadewata.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {beritaUnggulan.map((item, index) => (
              <motion.div
                key={index}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <img src={item.image} alt={item.title} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 p-8 text-white">
                    <p className="text-sm font-medium text-blue-300">{item.date}</p>
                    <h3 className="mt-2 text-3xl font-bold">{item.title}</h3>
                    <p className="mt-3 text-gray-300 line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* BERITA TERKINI - DENGAN EFEK SPOTLIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="mb-12">
            <span className="text-sm font-semibold tracking-widest text-blue-700 uppercase">Update</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">Berita Terkini</h2>
            <p className="mt-4 max-w-2xl text-gray-600 text-lg">
              Informasi dan aktivitas terbaru dari lingkungan sekolah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beritaTerkini.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.05 }}
              >
                <CardSpotlight {...item} />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
