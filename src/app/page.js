"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Logika Navbar Scroll
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    // 2. Logika Animasi Scroll (Sangat Ringan, Tanpa Library)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Hapus class state awal (sembunyi), tambah class state akhir (muncul)
            entry.target.classList.remove("opacity-0", "translate-y-12", "scale-95");
            entry.target.classList.add("opacity-100", "translate-y-0", "scale-100");
            observer.unobserve(entry.target); // Animasi cuma jalan sekali
          }
        });
      },
      { threshold: 0.15 } // Elemen mulai animasi saat 15% bagiannya masuk layar
    );

    // Cari semua elemen yang punya class 'reveal' lalu pantau
    const hiddenElements = document.querySelectorAll(".reveal");
    hiddenElements.forEach((el) => observer.observe(el));

    // Bersihkan event & observer saat pindah halaman
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      
      {/* --- NAVBAR --- */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="#beranda" className={`text-2xl font-bold tracking-tighter ${isScrolled ? "text-slate-900" : "text-white"}`}>
            Studio Assaka<span className="text-yellow-500">.</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            {['Beranda', 'Layanan', 'Portofolio', 'Ulasan'].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium hover:text-yellow-500 transition-colors ${isScrolled ? "text-slate-600" : "text-gray-200"}`}
              >
                {item}
              </Link>
            ))}
          </nav>

          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg className={`w-6 h-6 ${isScrolled ? "text-slate-900" : "text-white"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col space-y-4">
            {['Beranda', 'Layanan', 'Portofolio', 'Ulasan'].map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium">
                {item}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* --- 1. HERO SECTION --- */}
      <section id="beranda" className="relative w-full h-screen flex flex-col justify-center items-center text-center px-6">
        <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
        
        {/* Pastikan kamu punya file hero-bg.jpg di folder public */}
        <div className="absolute inset-0 z-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center"></div>
        
        <div className="reveal relative z-20 max-w-4xl mx-auto mt-16 transition-all duration-1000 ease-out opacity-0 translate-y-12">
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

      {/* --- 2. LAYANAN SECTION --- */}
      <section id="layanan" className="w-full bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="reveal text-center mb-16 transition-all duration-700 ease-out opacity-0 translate-y-12">
            <h2 className="text-3xl font-bold mb-4 text-slate-900">Layanan Kami</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto">Kami menyediakan solusi end-to-end untuk mewujudkan bangunan impian Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Desain Arsitektur", desc: "Perencanaan tata ruang dan fasad bangunan yang estetis, fungsional, dan sesuai dengan karakter Anda.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
              { title: "Desain Interior", desc: "Menciptakan harmoni di dalam ruangan dengan pemilihan material, warna, dan furnitur yang elegan.", icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" },
              { title: "Konstruksi & Build", desc: "Eksekusi pembangunan dengan standar kualitas material terbaik dan manajemen proyek yang transparan.", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" }
            ].map((layanan, index) => (
              <div 
                key={index}
                style={{ transitionDelay: `${index * 150}ms` }}
                className="reveal bg-slate-50 p-8 border border-slate-100 hover:shadow-xl transition-all duration-700 ease-out opacity-0 translate-y-12"
              >
                <svg className="w-12 h-12 text-yellow-500 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={layanan.icon} />
                  {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />}
                </svg>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{layanan.title}</h3>
                <p className="text-slate-600 leading-relaxed">{layanan.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. PORTFOLIO SECTION --- */}
      <section id="portofolio" className="w-full bg-slate-900 py-24 px-6 mx-auto">
        <div className="max-w-7xl mx-auto">
          <div className="reveal text-center mb-16 transition-all duration-700 ease-out opacity-0 translate-y-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Karya Pilihan Kami</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Renovasi Taman Belakang", cat: "Desain & Bangun", img: "/renovasi_taman_belakang.png" },
              { title: "Strong Room", cat: "Interior", img: "/strong_room.png" },
              { title: "FitHub Commercial Space", cat: "Konstruksi", img: "/fithub.png" },
              { title: "the breathable box – simfoni ruang hidup yang intuitif.", cat: "Arsitektur", img: "/house_design.png" },
              { title: "Kitchen Set Modern", cat: "Interior", img: "/kitchen_set.png" },
              { title: "Desain Interior Fithub", cat: "Desain & Bangun", img: "/fithub_design.png" }
            ].map((item, index) => (
              <div 
                key={index} 
                style={{ transitionDelay: `${index * 100}ms` }}
                className="reveal group relative overflow-hidden bg-slate-800 aspect-square transition-all duration-700 ease-out opacity-0 scale-95"
              >
                {/* Image Next.js untuk performa dan SEO yang maksimal */}
                <div className="absolute inset-0">
                  <Image 
                    src={item.img} 
                    alt={item.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 z-10">
                  <span className="text-sm text-yellow-400 mb-2 font-medium tracking-wider uppercase">{item.cat}</span>
                  <h3 className="text-white text-2xl font-medium">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. SOCIAL PROOF SECTION --- */}
      <section id="ulasan" className="w-full bg-slate-50 py-24 px-6 text-center">
        <div className="reveal max-w-3xl mx-auto transition-all duration-1000 ease-out opacity-0 translate-y-12">
          <div className="flex justify-center mb-6 space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className="w-10 h-10 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <h2 className="text-2xl font-bold mb-6 text-slate-900">Rating 5.0 Sempurna di Google Maps</h2>
          <p className="text-slate-600 text-xl italic leading-relaxed">
            "Dipercaya oleh klien korporat dan personal untuk memberikan hasil konstruksi dan desain terbaik yang mengutamakan kualitas, ketepatan waktu, dan detail pengerjaan."
          </p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="w-full bg-slate-950 text-white py-12 px-6 text-center text-sm text-slate-400">
        <p>&copy; {new Date().getFullYear()} PT. Asasta Harsa Karya (Studio Assaka). All rights reserved.</p>
      </footer>

    </main>
  );
}