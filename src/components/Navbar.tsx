"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar({ currentLocale = "en" }: { currentLocale?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const isId = currentLocale === "id";

  const links = [
    { href: "/#work", label: isId ? "Karya" : "Work" },
    { href: "/#experience", label: isId ? "Pengalaman" : "Experience" },
    { href: "/#about", label: isId ? "Tentang" : "About" },
    { href: "/#contact", label: isId ? "Kontak" : "Contact" },
  ];

  const switchLanguage = (lang: string) => {
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;
    router.refresh();
  };

  const language = (
    <div className="flex items-center gap-1 text-sm">
      {["en", "id"].map((lang) => (
        <button
          key={lang}
          onClick={() => switchLanguage(lang)}
          aria-pressed={currentLocale === lang}
          className={`px-1.5 py-1 uppercase ${currentLocale === lang ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
        >
          {lang}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-6 px-6">
        <Link href="/" className="font-semibold tracking-tight" onClick={() => setIsOpen(false)}>
          Abdul Azis Al Kahfi
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          {language}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="-mr-2 p-2 md:hidden"
            aria-label="Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="flex flex-col border-t border-line px-6 py-2 md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="py-3">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
