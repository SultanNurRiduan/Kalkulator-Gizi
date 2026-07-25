'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { navbarLinks } from '@/constants/navbar';

function findPage(items, pathname, parents = []) {
  for (const item of items) {
    const current = [...parents, item];

    if (item.href === pathname) {
      return current;
    }

    if (item.submenu) {
      const result = findPage(item.submenu, pathname, current);
      if (result) return result;
    }
  }

  if (parents.length === 0) {
    let bestMatch = null;

    const walk = (list, trail) => {
      for (const item of list) {
        const trailNow = [...trail, item];

        if (
          item.href !== '/' &&
          pathname.startsWith(item.href + '/') &&
          (!bestMatch || item.href.length > bestMatch.href.length)
        ) {
          bestMatch = {
            href: item.href,
            trail: trailNow,
          };
        }

        if (item.submenu) {
          walk(item.submenu, trailNow);
        }
      }
    };

    walk(items, []);

    if (bestMatch) return bestMatch.trail;
  }

  return null;
}

export default function Header({
  bgImage =
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80',
}) {
  const pathname = usePathname();

  const breadcrumb = findPage(navbarLinks, pathname) || [];

  const title =
    breadcrumb.length > 0
      ? breadcrumb[breadcrumb.length - 1].label
      : 'Halaman';

  const [mouse, setMouse] = React.useState({ x: 0, y: 0 });
  const [hovering, setHovering] = React.useState(false);

  // Faktor pengali dikecilkan drastis supaya gerakan terasa halus,
  // bukan efek "gempa" saat mouse bergerak cepat.
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left - rect.width / 2) / 45;
    const y = (e.clientY - rect.top - rect.height / 2) / 45;

    setMouse({ x, y });
  };

  const handleLeave = () => {
    setMouse({ x: 0, y: 0 });
    setHovering(false);
  };

  return (
    <div
      className="relative h-[320px] overflow-hidden"
      style={{ perspective: 1200 }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleLeave}
    >
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.img
          key={pathname}
          src={bgImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{
            opacity: 1,
            scale: 1.03,
            x: mouse.x,
            y: mouse.y,
            rotateY: mouse.x * 0.15,
            rotateX: -mouse.y * 0.15,
          }}
          exit={{ opacity: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 24 }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Glow — hanya muncul lembut saat hover, tidak mengejar mouse tiap saat */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(
            500px circle at ${50 + mouse.x}% ${50 + mouse.y}%,
            rgba(255,255,255,.08),
            transparent 70%
          )`,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Title */}
      <div className="relative z-20 h-full flex items-center px-6 md:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: -mouse.y * 0.2,
              x: -mouse.x * 0.2,
            }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="flex items-center gap-5"
          >
            <span className="w-2 h-[70px] rounded-full bg-primary" />

            <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-xl">
              {title}
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Breadcrumb */}
      <motion.div
        animate={{
          x: -mouse.x * 0.15,
          y: -mouse.y * 0.15,
        }}
        transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        className="absolute bottom-10 left-0 right-0 z-30"
      >
        <div
          className="bg-primary py-3 pl-10 pr-6 md:pl-16"
          style={{ clipPath: 'polygon(6% 0,100% 0,100% 100%,0 100%)' }}
        >
          <nav className="flex flex-wrap items-center gap-2 text-white font-medium">
            <Link href="/" className="hover:underline">
              Home
            </Link>

            {breadcrumb.map((item, index) => (
              <React.Fragment key={item.href}>
                <span>/</span>

                {index === breadcrumb.length - 1 ? (
                  <span className="font-bold">{item.label}</span>
                ) : (
                  <Link href={item.href} className="hover:underline">
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </motion.div>
    </div>
  );
}