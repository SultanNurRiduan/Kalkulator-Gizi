import Link from "next/link";
import Image from "next/image";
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
        {categories.map(({ title, description, href, icon: Icon, image }, index) => (
          <Link
            key={href}
            href={href}
            className="group relative overflow-hidden rounded-2xl border border-black/5 shadow-md hover:shadow-2xl transition-all duration-500 p-6 flex flex-col items-start min-h-[280px]"
          >
            {/* Background image, always visible */}
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 380px"
              quality={75}
              priority={index === 0}
              className="object-cover scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            {/* Dark gradient overlay for readability, deepens on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20 group-hover:from-black/90 group-hover:via-black/60 transition-all duration-500" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-start h-full w-full">
              <div className="w-12 h-12 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/25 transition-colors duration-500">
                <Icon size={22} className="text-white" />
              </div>

              <h3 className="text-lg font-bold text-white transition-colors duration-500">
                {title}
              </h3>
              <p className="mt-2 text-sm text-white/85 leading-relaxed transition-colors duration-500">
                {description}
              </p>

              <span className="mt-auto pt-4 text-sm font-semibold text-white inline-flex items-center gap-1">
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