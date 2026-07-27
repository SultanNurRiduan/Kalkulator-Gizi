import Link from "next/link";
import { Baby, HeartPulse, Apple } from "lucide-react";

const categories = [
  {
    title: "Gizi Anak",
    description: "Artikel seputar gizi anak, stunting, dan pola asuh sehat.",
    href: "/informasi/GiziAnak",
    icon: Baby,
    image: "/images/Anak.jpg",
  },
  {
    title: "Gizi Ibu Hamil",
    description: "Artikel seputar gizi dan nutrisi untuk ibu hamil.",
    href: "/informasi/GiziIbuHamil",
    icon: HeartPulse,
    image: "/images/Hamil.jpg",
  },
  {
    title: "Gizi Umum",
    description: "Artikel seputar gizi seimbang dan pola hidup sehat untuk umum.",
    href: "/informasi/GiziUmum",
    icon: Apple,
    image: "/images/Umum.jpg",
  },
];

const InformasiCategories = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 lg:px-6 py-16">
      <div className="text-center mb-10">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary-dark mb-2">
          Edukasi Gizi
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Informasi Gizi
        </h2>
        <p className="mt-2 text-[var(--muted)]">
          Pilih kategori artikel yang ingin kamu baca
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {categories.map(({ title, description, href, icon: Icon, image }) => (
          <Link
            key={href}
            href={href}
            className="group relative overflow-hidden rounded-2xl border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 p-6 flex flex-col items-start min-h-[260px]"
          >
            {/* Background image, hidden by default, fades in on hover */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 ease-out"
              style={{ backgroundImage: `url(${image})` }}
            />

            {/* Base background color, fades out on hover */}
            <div className="absolute inset-0 bg-white group-hover:opacity-0 transition-opacity duration-500" />

            {/* Dark gradient overlay for readability on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-start h-full w-full">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-white/15 backdrop-blur-sm flex items-center justify-center mb-4 transition-colors duration-500">
                <Icon
                  size={22}
                  className="text-primary-dark group-hover:text-white transition-colors duration-500"
                />
              </div>

              <h3 className="text-lg font-bold text-foreground group-hover:text-white transition-colors duration-500">
                {title}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)] group-hover:text-white/85 leading-relaxed transition-colors duration-500">
                {description}
              </p>

              <span className="mt-auto pt-4 text-sm font-semibold text-primary-dark group-hover:text-white inline-flex items-center gap-1 transition-colors duration-500">
                Lihat artikel
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default InformasiCategories;