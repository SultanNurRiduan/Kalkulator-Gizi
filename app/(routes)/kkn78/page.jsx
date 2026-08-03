"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Users, ChevronLeft, ChevronRight, X } from "lucide-react";

// Ganti data ini dengan foto dan nama Dosen Pembimbing Lapangan yang sebenarnya
const dosenPembimbing = {
  nama: "Elly Trisnawati",
  gelar: "S.K.M., M.Sc",
  foto: "/anggota/buelly.jpeg",
};

// Ganti data ini dengan foto, nama, dan program studi anggota kelompok yang sebenarnya
const anggotaKelompok = [
  { id: 1, nama: "SULTAN NUR RIDUAN", prodi: "Teknik Informatika", foto: "/anggota/Sultan.JPG" },
  { id: 2, nama: "MUHAMMAD AKHSANUL AKMAL", prodi: "Ilmu Hukum", foto: "/anggota/Akmal.JPG" },
  { id: 3, nama: "ANA MARIA GIVANSIA", prodi: "Ilmu Kesehatan Masyarakat", foto: "/anggota/Ana.JPG" },
  { id: 4, nama: "DEWINTA MURTI SARI", prodi: "Psikologi", foto: "/anggota/Dewinta.JPG" },
  { id: 5, nama: "NAILAH SEPTIANTI", prodi: "Psikologi", foto: "/anggota/Naila.JPG" },
  { id: 6, nama: "NURUL HAJJA", prodi: "Ilmu Kesehatan Masyarakat", foto: "/anggota/Nurul.JPG" },
  { id: 7, nama: "SYIFA KAMILA MARWA", prodi: "Manajemen", foto: "/anggota/Syifa.JPG" },
  { id: 8, nama: "GISKA LESTARI INTAN PURNAMASARI", prodi: "Ilmu Kesehatan Masyarakat", foto: "/anggota/Giska.JPG" },
];

// Ganti/tambah foto banner di sini — bisa foto kegiatan, foto bersama, dll
const bannerSlides = [
  { id: 1, src: "/kkn78/KKN78.JPG", alt: "Foto seluruh anggota Kelompok 78" },
  { id: 2, src: "/kkn78/KKN78Q.JPG", alt: "Kegiatan Kelompok 78" },
  { id: 3, src: "/kkn78/KKN78W.JPG", alt: "Kegiatan Kelompok 78" },
  { id: 4, src: "/kkn78/KKN78E.JPG", alt: "Kegiatan Kelompok 78" },
];

function DplCard({ nama, gelar, foto, onClick }) {
  return (
    <div className="flex flex-col items-center text-center">
      <button
        type="button"
        onClick={onClick}
        aria-label={`Lihat foto ${nama}`}
        className="group relative h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-md ring-2 ring-primary/40 transition-transform hover:scale-105 sm:h-52 sm:w-52"
      >
        {foto ? (
          <Image
            src={foto}
            alt={nama}
            fill
            sizes="208px"
            quality={85}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-accent/15 text-accent-dark">
            <Users className="h-14 w-14" />
          </div>
        )}
      </button>

      <p className="mt-4 text-sm font-medium uppercase tracking-wide text-muted">
        Dosen Pembimbing Lapangan
      </p>
      <p className="mt-1 text-lg font-semibold text-primary-dark">
        {nama}
      </p>
      {gelar && <p className="text-base text-muted">{gelar}</p>}
    </div>
  );
}

function BannerSlider({ slides, autoPlayMs = 4000 }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [slides.length, autoPlayMs]);

  const goTo = (index) => {
    setActive((index + slides.length) % slides.length);
  };

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-accent/10 shadow-sm">
      {slides.map((slide, index) => (
        <Image
          key={slide.id}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          quality={80}
          priority={index === 0}
          className={`object-cover object-top transition-opacity duration-700 ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Slide sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 text-primary-dark shadow-sm transition-all hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Slide berikutnya"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 text-primary-dark shadow-sm transition-all hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Ke slide ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  index === active ? "w-6 bg-primary" : "w-2 bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function MemberCard({ nama, prodi, foto, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-accent/15">
        {foto ? (
          <Image
            src={foto}
            alt={nama}
            fill
            sizes="(max-width: 640px) 50vw, 200px"
            quality={80}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-accent-dark">
            <Users className="h-10 w-10" />
          </div>
        )}
      </div>
      <div className="px-3 py-3 text-center">
        <p className="text-sm font-semibold leading-tight text-primary-dark">
          {nama}
        </p>
        {prodi && (
          <p className="mt-0.5 text-xs text-muted">{prodi}</p>
        )}
      </div>
    </button>
  );
}

function MemberModal({ anggota, onClose }) {
  if (!anggota) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/80 p-1.5 text-primary-dark shadow-sm transition-all hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[3/4] w-full bg-accent/15">
          {anggota.foto ? (
            <Image
              src={anggota.foto}
              alt={anggota.nama}
              fill
              sizes="(max-width: 640px) 100vw, 448px"
              quality={85}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-accent-dark">
              <Users className="h-16 w-16" />
            </div>
          )}
        </div>

        <div className="px-4 py-4 text-center">
          <p className="text-base font-semibold text-primary-dark">
            {anggota.nama}
          </p>
          {anggota.prodi && (
            <p className="mt-0.5 text-sm text-muted">{anggota.prodi}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Kelompok78() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <DplCard
        {...dosenPembimbing}
        onClick={() =>
          setSelected({
            nama: dosenPembimbing.nama,
            prodi: dosenPembimbing.gelar,
            foto: dosenPembimbing.foto,
          })
        }
      />

      <div className="mt-6">
        <BannerSlider slides={bannerSlides} />
      </div>

      <p className="mt-6 text-center text-sm leading-relaxed text-foreground/80 sm:text-base">
        Tim pengembang GiziApp terdiri dari mahasiswa <strong>Universitas Muhammadiyah Pontianak</strong> yang berkolaborasi dalam merancang, mengembangkan, dan mengimplementasikan aplikasi sebagai media pendukung pemantauan status gizi anak bagi masyarakat dan kader Posyandu di Desa Limbung.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4">
        {anggotaKelompok.map((anggota) => (
          <MemberCard
            key={anggota.id}
            {...anggota}
            onClick={() => setSelected(anggota)}
          />
        ))}
      </div>

      <MemberModal anggota={selected} onClose={() => setSelected(null)} />
    </div>
  );
}