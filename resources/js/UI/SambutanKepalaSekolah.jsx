import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function SambutanKepalaSekolah() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  return (
    // Background yang sangat bersih dan netral
    <section ref={ref} id="sambutan" className="bg-white py-24 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header yang Minimalis dan Elegan */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold tracking-widest text-gray-500 uppercase">
            Sambutan Kepala Sekolah
          </span>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-gray-300 to-gray-400 mx-auto rounded-full"></div>
        </motion.div>

        {/* Konten Utama: Layout Editorial dengan Foto yang Menonjol */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          {/* Gambar sebagai Elemen Latar yang Halus (Opsional) */}
          {/* <div className="absolute -top-8 -left-8 -right-8 -bottom-8 z-0">
            <img
              src="/image/kepsek.jpeg"
              alt="Kepala Sekolah"
              className="w-full h-full object-cover rounded-2xl opacity-5 grayscale"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&h=800&fit=crop&q=80";
              }}
            />
          </div> */}

          {/* Blok Konten yang Bersih */}
          <div className="relative z-10 bg-white border border-gray-200/50 rounded-2xl p-10 md:p-16 shadow-xl">

            {/* --- BAGIAN FOTO YANG DIPERBAIKI --- */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
                <img
                  // --- PATH FOTO YANG BENAR ---
                  // Pastikan foto kamu ada di folder 'public' dengan nama 'kepsek.jpg'
                  src="/image/kepsek.jpeg"
                  alt="Kepala Sekolah SDN 1 Sadewata"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Jika foto tidak ditemukan, ini akan muncul di console (F12)
                    console.error("Foto kepala sekolah tidak ditemukan di /public/kepsek.jpg");
                    // Fallback ke gambar dari internet
                    e.target.src = "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop&q=80&face=center";
                  }}
                />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Drs. Ahmad Suryanto, M.Pd</h3>
              <p className="text-gray-600">Kepala Sekolah SDN 1 Sadewata</p>
            </div>

            {/* Garis Pemisah yang Halus */}
            <div className="mb-8 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

            {/* Isi Sambutan dengan Tipografi yang Diperhatikan */}
            <article className="space-y-4 text-gray-700 leading-relaxed text-lg font-serif text-center md:text-left">
              <p className="text-xl font-medium text-gray-900">
                Assalamu’alaikum Warahmatullahi Wabarakatuh,
              </p>

              <p>
                Puji syukur ke hadirat Allah SWT atas limpahan rahmat dan karunia-Nya. Melalui media ini, kami mempersembahkan website resmi SDN 1 Sadewata sebagai wujud transparansi dan layanan pendidikan kami.
              </p>

              <p>
                Kami berkomitmen tidak hanya pada pencapaian akademik, tetapi terutama pada pembentukan karakter, disiplin, dan nilai kebangsaan bagi setiap peserta didik.
              </p>

              <p>
                Semoga website ini menjadi jendela informasi yang bermanfaat dan terpercaya bagi kita semua.
              </p>

              <p className="text-xl font-medium text-gray-900 mt-8">
                Wassalamu’alaikum Warahmatullahi Wabarakatuh.
              </p>
            </article>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
