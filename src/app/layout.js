// app/layout.js
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Indikator SEO yang kuat: Title, Description, dan Keywords
export const metadata = {
  title: "Studio Assaka | Jasa Arsitektur, Interior & Konstruksi Bekasi",
  description: "PT. Asasta Harsa Karya. Mewujudkan ruang impian Anda dengan desain elegan dan konstruksi terpercaya. Konsultasikan proyek Anda hari ini.",
  keywords: ["Arsitektur Bekasi", "Jasa Interior Bekasi", "Kontraktor Mewah Bekasi", "Studio Assaka", "Desain Rumah Elegan"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}