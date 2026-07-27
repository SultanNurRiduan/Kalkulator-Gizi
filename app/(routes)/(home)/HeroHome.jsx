export default function HeroHome() {
  return (
    <section className="relative overflow-hidden py-20 px-6">
      {/* top gradient bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-accent to-primary-dark" />

      {/* dotted pattern - top left */}
      <div className="absolute top-10 left-6 grid grid-cols-6 gap-3 opacity-30 select-none pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-accent"
          />
        ))}
      </div>

      {/* wavy pattern - top right */}
      <svg
        className="absolute top-8 right-0 w-56 h-20 opacity-20 pointer-events-none"
        viewBox="0 0 200 60"
        fill="none"
      >
        <path
          d="M0 30 Q 15 10, 30 30 T 60 30 T 90 30 T 120 30 T 150 30 T 180 30"
          stroke="var(--primary-dark)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          <span className="text-foreground">Teman </span>
          <span className="text-primary">SiGIZI</span>
        </h1>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mt-6 mb-8">
          <span className="h-[2px] w-24 bg-primary-dark" />
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="w-3 h-3 border-2 border-primary-dark rotate-45" />
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="h-[2px] w-24 bg-primary-dark" />
        </div>

        {/* Description */}
        <p className="text-muted leading-relaxed md:text-lg">
          Teman SiGIZI adalah salah satu program yang dibuat oleh Puskesmas
          Kecamatan Cakung yang diprakarsai oleh Erren Nurul Hikmah dengan
          tujuan upaya Promotif (Promosi) dan Preventif (Pencegahan) dalam
          masalah kesehatan khususnya masalah wasting dan severly wasting. Di
          mana sampai saat ini Cakung masih menjadi wilayah dengan jumlah
          balita wasting dan severly wasting paling banyak di wilayah jakarta
          timur. Selain itu balita dengan status gizi wasting dan severly
          wasting memiliki resiko juga stunting dan severly stunting.
        </p>
      </div>
    </section>
  );
}