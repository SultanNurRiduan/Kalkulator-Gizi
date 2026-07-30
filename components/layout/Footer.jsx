import React from "react";
import Link from "next/link";
import {
  FaInstagram,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";
import {
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineMail,
} from "react-icons/hi";
import { navbarLinks } from "@/constants/navbar";

const Footer = () => {
  return (
    <footer className="relative bg-primary-dark text-white mt-20">

      {/* Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none -translate-y-[calc(100%-1px)]">
        <svg
          viewBox="0 0 1440 100"
          className="w-full h-20"
          preserveAspectRatio="none"
        >
          <path
            fill="var(--primary-dark)"
            d="M0,64L60,53.3C120,43,240,21,360,32C480,43,600,85,720,90.7C840,96,960,64,1080,48C1200,32,1320,32,1380,32L1440,32L1440,100L0,100Z"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-3 mb-5">

              <div>
                <h2 className="text-2xl font-bold">
                  Gizi<span className="text-accent">App</span>
                </h2>
                <p className="text-xs text-white/60">
                  Sehat Bersama Keluarga
                </p>
              </div>
            </div>

            <p className="text-sm text-white/70 leading-7">
              Platform edukasi gizi yang menyediakan informasi kesehatan,
              MPASI, status gizi anak, serta edukasi ibu hamil untuk mendukung
              tumbuh kembang anak Indonesia.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-accent">
              Navigasi
            </h3>

            <div className="space-y-5">
              {navbarLinks.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="font-semibold hover:text-accent transition"
                  >
                    {item.label}
                  </Link>

                  {item.submenu && (
                    <ul className="mt-2 ml-4 space-y-2">
                      {item.submenu.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className="text-sm text-white/70 hover:text-accent transition"
                          >
                            • {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-accent">
              Hubungi Kami
            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">
                <HiOutlineLocationMarker className="text-primary text-xl mt-1" />
                <span className="text-sm text-white/70">
                  Pontianak,
                  <br />
                  Kalimantan Barat,
                  Indonesia
                </span>
              </div>

              <div className="flex gap-3">
                <HiOutlinePhone className="text-primary text-xl" />
                <span className="text-sm text-white/70">
                  +62 812-3456-7890
                </span>
              </div>

              <div className="flex gap-3">
                <HiOutlineMail className="text-primary text-xl" />
                <span className="text-sm text-white/70">
                  admin@giziapp.id
                </span>
              </div>

            </div>
          </div>

          {/* Sosial */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-accent">
              Ikuti Kami
            </h3>

            <p className="text-sm text-white/70 leading-7 mb-5">
              Ikuti media sosial kami untuk mendapatkan informasi gizi,
              kesehatan anak, dan resep MPASI terbaru.
            </p>

            <div className="flex gap-4">

              
              
              <a
                  href="https://www.tiktok.com/@kkn.78.limbung?_r=1&_t=ZS-98Saupdaapt"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition"
              >
                <FaTiktok />
              </a>

              
              <a
                  href="https://www.instagram.com/kelompok78limbung?igsh=MXdzOHFscDQycmp1dg=="
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition"
              >
                <FaInstagram />
              </a>

              
              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition"
              >
                <FaXTwitter />
                </a>  
              

            </div>
          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          <p className="text-white/60 text-center md:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="text-accent font-semibold">
              GiziApp
            </span>
            . Hak Cipta Kelompok KKN78
          </p>

          <div className="flex gap-6 text-white/60">
            <Link
              href="/privasi"
              className="hover:text-accent transition"
            >
              Kebijakan Privasi
            </Link>

            <Link
              href="/syarat"
              className="hover:text-accent transition"
            >
              Syarat & Ketentuan
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;