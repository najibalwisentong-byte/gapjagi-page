export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">
              GAPJAGI CONNECT
            </h1>
            <p className="text-xs text-slate-500">
              Portal Informasi CPMI Korea Selatan
            </p>
          </div>
          <a
            href="#layanan"
            className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm"
          >
            Layanan
          </a>
        </div>
      </header>

      <section className="bg-blue-950 text-white px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-300 font-semibold mb-3">
            SELAMAT DATANG DI GAPJAGI CONNECT
          </p>
          <h2 className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
            Satu Portal untuk Perjalanan Kerja ke Korea Selatan
          </h2>
          <p className="text-blue-100 mt-5 max-w-xl">
            Dapatkan informasi, panduan, dan layanan
            seputar program G-to-G Korea Selatan.
          </p>
          <a
            href="#layanan"
            className="inline-block mt-8 bg-white text-blue-950 font-semibold px-6 py-3 rounded-lg"
          >
            Jelajahi Layanan
          </a>
        </div>
      </section>

      <section id="layanan" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-900">
          Layanan Kami
        </h2>
        <p className="text-slate-500 mt-2">
          Informasi dan fasilitas untuk calon pekerja migran Indonesia.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            {
              title: "Informasi EPS-TOPIK",
              desc: "Informasi ujian bahasa Korea dan persiapannya.",
            },
            {
              title: "Informasi Skill Test",
              desc: "Panduan dan informasi ujian keterampilan.",
            },
            {
              title: "Informasi Sending",
              desc: "Panduan proses sending dan dokumen CPMI.",
            },
            {
              title: "Informasi SLC",
              desc: "Informasi Standard Labor Contract.",
            },
            {
              title: "Berita Korea",
              desc: "Informasi dan pengumuman terbaru.",
            },
            {
              title: "Pusat Bantuan",
              desc: "Tempat mendapatkan bantuan dan informasi.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
            >
              <h3 className="font-bold text-lg text-blue-950">
                {item.title}
              </h3>
              <p className="text-slate-500 mt-3 text-sm leading-6">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-blue-950 text-white text-center p-6">
        <p className="font-semibold">GAPJAGI CONNECT</p>
        <p className="text-sm text-blue-200 mt-2">
          Portal Informasi CPMI Korea Selatan
        </p>
        <p className="text-xs text-blue-300 mt-4">
          © 2026 GAPJAGI CONNECT
        </p>
      </footer>
    </main>
  );
}
