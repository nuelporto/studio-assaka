// app/page.js
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[90vh] flex flex-col justify-center items-center text-center px-6">
        {/* Background Overlay (Anggap ini foto fasad rumah dari IG mereka) */}
        <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop')] bg-cover bg-center"></div>
        
        <div className="relative z-20 max-w-4xl mx-auto mt-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Crafting the Space You Love.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Arsitektur, Interior, dan Konstruksi Terpercaya di Bekasi oleh PT. Asasta Harsa Karya.
          </p>
          <Link 
            href="https://wa.me/6281234567890?text=Halo%20Studio%20Assaka,%20saya%20ingin%20konsultasi%20proyek." 
            target="_blank"
            className="bg-white text-slate-900 px-8 py-4 rounded-none font-semibold hover:bg-slate-200 transition duration-300 shadow-lg"
          >
            Konsultasikan Proyek Anda
          </Link>
        </div>
      </section>

      {/* 2. PORTFOLIO SECTION */}
      <section className="w-full max-w-7xl px-6 py-24 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Karya Pilihan Kami</h2>
          <div className="w-24 h-1 bg-slate-900 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Item Portofolio */}
          {[
            { title: "Proyek Residensial Jatiwarna", cat: "Arsitektur" },
            { title: "Interior Modern Galaxi", cat: "Interior" },
            { title: "FitHub Commercial Space", cat: "Konstruksi" },
            { title: "Fasad Minimalis Tropis", cat: "Arsitektur" },
            { title: "Renovasi Dapur Premium", cat: "Interior" },
            { title: "Ruang Kerja Eksekutif", cat: "Desain & Bangun" }
          ].map((item, index) => (
            <div key={index} className="group relative overflow-hidden bg-slate-100 aspect-square">
               {/* Placeholder untuk foto dari IG */}
              <div className="absolute inset-0 bg-slate-300 group-hover:scale-105 transition-transform duration-500">
                 {/* Nanti ganti dengan <Image src="..." layout="fill" objectFit="cover" /> jika aset sudah ada */}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-sm text-gray-300 mb-1">{item.cat}</span>
                <h3 className="text-white text-xl font-medium">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SOCIAL PROOF SECTION */}
      <section className="w-full bg-slate-50 py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-6 space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className="w-10 h-10 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <h2 className="text-2xl font-bold mb-4">Rating 5.0 Sempurna di Google Maps</h2>
          <p className="text-slate-600 text-lg italic">
            "Dipercaya oleh klien korporat dan personal untuk memberikan hasil konstruksi dan desain terbaik yang mengutamakan kualitas, ketepatan waktu, dan detail pengerjaan."
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-slate-900 text-white py-8 text-center text-sm text-slate-400">
        <p>&copy; {new Date().getFullYear()} PT. Asasta Harsa Karya (Studio Assaka). All rights reserved.</p>
      </footer>

    </main>
  );
}