import { motion } from "framer-motion";
import Navbar from "@/UI/Navbar";
import Hero from "@/UI/Hero";
import Footer from "@/UI/Footer";
import Profile from "@/UI/Profile";
import Berita from "@/components/ui/Berita";
import SambutanKepalaSekolah from "@/UI/SambutanKepalaSekolah";

// Variabel untuk animasi masuk yang bisa digunakan ulang
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.2, // Animasi anak akan muncul dengan jeda 0.2 detik
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Home() {
  return (
    // --- PERUBAHAN PENTING 1: Hapus 'overflow-hidden' ---
    // Halaman harus bisa di-scroll agar efek paralaks berfungsi
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* --- PERUBAHAN PENTING 2: Gunakan stagger animation --- */}
      {/* Setiap section dibungkus dengan motion.div dan diberi animasi masuk */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Hero />
        </motion.div>

        <motion.div variants={itemVariants}>
          <SambutanKepalaSekolah />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Berita />
        </motion.div>
      </motion.div>

      <Footer />
    </div>
  );
}
