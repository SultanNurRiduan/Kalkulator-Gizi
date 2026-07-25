"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ChevronDown } from "lucide-react";

// Item accordion untuk submenu bertingkat (mis. Snack Mpasi di dalam Mpasi)
const MobileSubItem = ({ item, pathname, onNavigate, depth = 0 }) => {
  const [open, setOpen] = useState(false);
  const hasSubmenu = item.submenu && item.submenu.length > 0;
  const isActive = pathname === item.href;

  if (!hasSubmenu) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        style={{ paddingLeft: `${1 + depth * 1}rem` }}
        className={`block py-2.5 pr-4 text-sm rounded-lg transition-colors duration-150 ${
          isActive
            ? "text-primary-dark bg-primary/10 font-medium"
            : "text-foreground/70 hover:text-primary-dark hover:bg-primary/5"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        style={{ paddingLeft: `${1 + depth * 1}rem` }}
        className="w-full flex items-center justify-between py-2.5 pr-4 text-sm text-foreground/70 hover:text-primary-dark rounded-lg hover:bg-primary/5 transition-colors duration-150"
        aria-expanded={open}
      >
        <span>{item.label}</span>
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`grid transition-all duration-250 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-0.5 space-y-0.5 border-l border-primary/20 ml-4">
            {item.submenu.map((sub) => (
              <MobileSubItem
                key={sub.href}
                item={sub}
                pathname={pathname}
                onNavigate={onNavigate}
                depth={depth + 1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MobileTopItem = ({ item, pathname, onNavigate }) => {
  const [open, setOpen] = useState(false);
  const hasSubmenu = item.submenu && item.submenu.length > 0;
  const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");

  if (!hasSubmenu) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        className={`block px-4 py-3 text-[15px] font-medium rounded-xl transition-colors duration-150 ${
          isActive
            ? "text-primary-dark bg-primary/10"
            : "text-foreground/80 hover:text-primary-dark hover:bg-primary/5"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between px-4 py-3 text-[15px] font-medium rounded-xl transition-colors duration-150 ${
          isActive
            ? "text-primary-dark bg-primary/10"
            : "text-foreground/80 hover:text-primary-dark hover:bg-primary/5"
        }`}
        aria-expanded={open}
      >
        <span>{item.label}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`grid transition-all duration-250 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-1 mb-1 space-y-0.5">
            {item.submenu.map((sub) => (
              <MobileSubItem
                key={sub.href}
                item={sub}
                pathname={pathname}
                onNavigate={onNavigate}
                depth={1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MobileMenu = ({ open, onClose, links, pathname }) => {
  const closeButtonRef = useRef(null);
  const triggerFocusRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Portal hanya bisa dipakai di client, pastikan document sudah ada
  useEffect(() => {
    setMounted(true);
  }, []);

  // Tutup menu otomatis saat resize ke desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) onClose();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [onClose]);

  // Escape untuk menutup, auto-focus tombol close saat drawer terbuka,
  // dan kembalikan fokus ke elemen yang tadinya aktif (mis. tombol hamburger) saat ditutup
  useEffect(() => {
    if (open) {
      triggerFocusRef.current = document.activeElement;
      closeButtonRef.current?.focus();

      const onKeyDown = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }

    triggerFocusRef.current?.focus?.();
  }, [open, onClose]);

  // Kunci scroll body saat drawer terbuka (opsional tapi umum untuk drawer mobile)
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-primary-dark/30 backdrop-blur-sm transition-opacity duration-300 ease-out md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        id="mobile-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        aria-hidden={!open}
        className={`fixed top-0 right-0 z-50 h-dvh w-[82%] max-w-sm md:hidden
                    bg-white border-l border-primary/10
                    shadow-2xl shadow-primary-dark/20
                    transition-transform duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)]
                    ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-primary/10">
          <span className="text-primary-dark font-semibold tracking-tight">
            Gizi<span className="text-accent">App</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-primary-dark hover:bg-primary/10 active:scale-90 transition-all duration-150"
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-2 py-3 space-y-1 overflow-y-auto h-[calc(100dvh-4rem)]">
          {links.map((item, idx) => (
            <div
              key={item.href}
              className={`transition-all duration-300 ease-out ${
                open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
              }`}
              style={{ transitionDelay: open ? `${90 + idx * 45}ms` : "0ms" }}
            >
              <MobileTopItem item={item} pathname={pathname} onNavigate={onClose} />
            </div>
          ))}
        </div>
      </div>
    </>,
    document.body
  );
};

export default MobileMenu;