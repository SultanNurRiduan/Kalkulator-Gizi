import Link from "next/link";
import { Baby, HeartPulse, Apple } from "lucide-react";

const categories = [
  {
    title: "Gizi Anak",
    description: "Artikel seputar gizi anak, stunting, dan pola asuh sehat.",
    href: "/informasi/GiziAnak",
    icon: Baby,
  },
  {
    title: "Gizi Ibu Hamil",
    description: "Artikel seputar gizi dan nutrisi untuk ibu hamil.",
    href: "/informasi/GiziIbuHamil",
    icon: HeartPulse,
  },
  {
    title: "Gizi Umum",
    description: "Artikel seputar gizi seimbang dan pola hidup sehat untuk umum.",
    href: "/informasi/GiziUmum",
    icon: Apple,
  },
];

const InformasiCategories = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 lg:px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Informasi Gizi</h2>
        <p className="mt-2 text-[var(--muted)]">Pilih kategori artikel yang ingin kamu baca</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {categories.map(({ title, description, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group bg-white rounded-xl border border-black/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-start"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <Icon size={22} className="text-primary-dark group-hover:text-white transition-colors" />
            </div>

            <h3 className="text-lg font-bold text-foreground group-hover:text-primary-dark transition-colors">
              {title}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              {description}
            </p>

            <span className="mt-4 text-sm font-semibold text-primary-dark inline-flex items-center gap-1">
              Lihat artikel
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default InformasiCategories;