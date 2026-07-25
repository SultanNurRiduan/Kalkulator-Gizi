"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { navbarLinks } from "@/constants/navbar";
import MobileMenu from "./MobileMenu";

// Ikon hamburger custom yang "morph" jadi X saat menu terbuka
const HamburgerIcon = ({ open }) => (
    <div className="relative w-5 h-4 flex flex-col justify-between">
        <span
            className={`block h-0.5 w-full bg-current rounded-full origin-center transition-all duration-300 ease-out ${open ? "rotate-45 translate-y-1.75" : ""
                }`}
        />
        <span
            className={`block h-0.5 w-full bg-current rounded-full transition-all duration-200 ease-out ${open ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                }`}
        />
        <span
            className={`block h-0.5 w-full bg-current rounded-full origin-center transition-all duration-300 ease-out ${open ? "-rotate-45 -translate-y-1.75" : ""
                }`}
        />
    </div>
);

// Cek rekursif: apakah pathname aktif cocok dengan salah satu submenu (termasuk nested seperti Snack Mpasi)
const matchesSubmenu = (submenu, pathname) =>
    submenu?.some(
        (sub) =>
            pathname === sub.href ||
            pathname?.startsWith(sub.href + "/") ||
            matchesSubmenu(sub.submenu, pathname)
    ) ?? false;

// Item dropdown yang bisa punya nested submenu (contoh: Snack Mpasi)
const DropdownItem = ({ item, closeAll }) => {
    const [openNested, setOpenNested] = useState(false);
    const hasNested = item.submenu && item.submenu.length > 0;

    if (!hasNested) {
        return (
            <Link
                href={item.href}
                onClick={closeAll}
                className="block px-4 py-2.5 text-sm text-foreground/70 hover:text-primary-dark hover:bg-primary/10 rounded-lg transition-colors duration-150"
            >
                {item.label}
            </Link>
        );
    }

    return (
        <div
            className="relative"
            onMouseEnter={() => setOpenNested(true)}
            onMouseLeave={() => setOpenNested(false)}
        >
            <button
                type="button"
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-foreground/70 hover:text-primary-dark hover:bg-primary/10 rounded-lg transition-colors duration-150"
                onClick={() => setOpenNested((prev) => !prev)}
            >
                <span>{item.label}</span>
                <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 -rotate-90 ${openNested ? "rotate-0" : ""
                        }`}
                />
            </button>

            {openNested && (
                <div
                    className="md:absolute md:top-0 md:left-full md:ml-1 mt-1 md:mt-0 w-full md:w-56
                     bg-white border border-primary/15
                     rounded-xl shadow-lg shadow-primary-dark/10 p-1.5 z-50"
                >
                    {item.submenu.map((sub) => (
                        <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeAll}
                            className="block px-4 py-2.5 text-sm text-foreground/70 hover:text-primary-dark hover:bg-primary/10 rounded-lg transition-colors duration-150"
                        >
                            {sub.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

// Menu utama (Home, Agenda, Informasi, Mpasi, Status Gizi)
const NavItem = ({ item, pathname }) => {
    const [open, setOpen] = useState(false);
    const timeoutRef = useRef(null);
    const hasSubmenu = item.submenu && item.submenu.length > 0;

    // Untuk item yang punya submenu (Informasi, Mpasi), status aktif ditentukan
    // dari submenu-nya, bukan dari item.href (karena href-nya cuma fallback ke Home).
    const isActive = hasSubmenu
        ? matchesSubmenu(item.submenu, pathname)
        : pathname === item.href || pathname?.startsWith(item.href + "/");

    const handleEnter = () => {
        clearTimeout(timeoutRef.current);
        setOpen(true);
    };
    const handleLeave = () => {
        timeoutRef.current = setTimeout(() => setOpen(false), 120);
    };

    if (!hasSubmenu) {
        return (
            <Link
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-150 ${isActive ? "text-primary-dark" : "text-foreground/70 hover:text-primary-dark"
                    }`}
            >
                {item.label}
                {isActive && (
                    <span className="absolute left-3 right-3 -bottom-px h-0.5 rounded-full bg-accent" />
                )}
            </Link>
        );
    }

    return (
        <div
            className="relative"
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
        >
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-150 ${isActive ? "text-primary-dark" : "text-foreground/70 hover:text-primary-dark"
                    }`}
            >
                {item.label}
                <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <div
                    className="absolute top-full left-0 mt-2 w-60
                     bg-white border border-primary/15
                     rounded-xl shadow-lg shadow-primary-dark/10 p-1.5 z-50"
                >
                    {item.submenu.map((sub) => (
                        <DropdownItem key={sub.href} item={sub} closeAll={() => setOpen(false)} />
                    ))}
                </div>
            )}
        </div>
    );
};

const Navbar = () => {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            const currentY = window.scrollY;
            setScrolled(currentY > 8);

            // Jangan sembunyikan navbar kalau mobile menu sedang terbuka
            if (mobileOpen) {
                lastScrollY.current = currentY;
                return;
            }

            const isScrollingDown = currentY > lastScrollY.current;
            const scrolledEnough = Math.abs(currentY - lastScrollY.current) > 4;

            // Selalu tampilkan navbar dekat top halaman, baru sembunyikan setelah scroll down melewati threshold
            if (currentY < 80) {
                setHidden(false);
            } else if (scrolledEnough) {
                setHidden(isScrollingDown);
            }

            lastScrollY.current = currentY;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [mobileOpen]);

    // Lock body scroll saat mobile menu terbuka
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    return (
        <header
            className={`sticky top-0 z-50 w-full bg-white transition-[transform,box-shadow] duration-300 motion-reduce:transition-none ${scrolled ? "shadow-md shadow-primary-dark/5 border-b border-primary/10" : "border-b border-transparent"
                } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
        >
            <nav className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-24 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 shrink-0">
                    <span className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-primary-dark">
                        Gizi<span className="text-accent">App</span>
                    </span>
                </Link>

                {/* Desktop menu */}
                <div className="hidden md:flex items-center gap-1">
                    {navbarLinks.map((item) => (
                        <NavItem key={item.label} item={item} pathname={pathname} />
                    ))}
                </div>

                {/* Mobile trigger */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="md:hidden p-2 rounded-lg text-primary-dark hover:bg-primary/10 active:scale-90 transition-all duration-150"
                    aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
                    aria-haspopup="true"
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-menu-drawer"
                >
                    <HamburgerIcon open={mobileOpen} />
                </button>
            </nav>

            <MobileMenu
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
                links={navbarLinks}
                pathname={pathname}
            />
        </header>
    );
};

export default Navbar;