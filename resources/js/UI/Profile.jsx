export default function Profile() {
  return (
    <section
      id="profil"
      className="bg-white py-20 px-6 md:px-12 text-gray-800"
    >
      <div className="max-w-5xl mx-auto">
        {/* Judul */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Profil Sekolah
        </h2>

        <p className="text-center max-w-3xl mx-auto text-gray-600 mb-12">
          SDN 1 Sadewata merupakan sekolah dasar yang berkomitmen dalam
          mencetak generasi cerdas, berkarakter, dan berakhlak mulia melalui
          pendidikan yang berkualitas.
        </p>

        {/* Konten */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Visi */}
          <div className="p-6 rounded-2xl border shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Visi</h3>
            <p className="text-gray-700 leading-relaxed">
              Terwujudnya peserta didik yang beriman, berilmu, berprestasi,
              serta berkarakter Pancasila.
            </p>
          </div>

          {/* Misi */}
          <div className="p-6 rounded-2xl border shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Misi</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Menyelenggarakan pembelajaran yang aktif dan kreatif</li>
              <li>Menanamkan nilai-nilai karakter sejak dini</li>
              <li>Mengembangkan potensi akademik dan non-akademik siswa</li>
              <li>Menciptakan lingkungan sekolah yang aman dan nyaman</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
