import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Menu, X, MapPinned, ChevronDown, ArrowUpRight } from "lucide-react";
import { RedirectToWhatsApp } from "@/lib/utils";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const translations: Record<string, Record<string, string>> = {
  id: {
    "nav.home": "Beranda",
    "nav.about": "Tentang Kami",
    "nav.services": "Layanan Kami",
    "nav.csr": "CSR",
    "nav.magang": "Magang",
    "nav.blog": "Blog",
    "nav.contact": "Hubungi Kami",
    "nav.address": "Gg. Melati II No.6, Bedreg Maguwoharjo",
    "nav.phone": "(+62) 81 3286 33375",
    "nav.hours": "Buka : Sen-Jum 09:00 – 17:00",
    "nav.services_items.sig": "Sistem Informasi Geografi",
    "nav.services_items.uav": "UAV dan Foto Udara",
    "nav.services_items.pelatihan": "Pelatihan",
    "nav.services_items.kajian": "Kajian Lingkungan Hidup",
    "nav.services_items.perencanaan": "Perencanaan Pembangunan Wilayah",
    "nav.services_items.survei": "Survei Lahan",
    "nav.services_items.remote": "Penginderaan Jauh",
    "footer.desc": "Global Inti Sekawan adalah perusahaan konsultan berbasis di Yogyakarta yang berfokus pada survei pemetaan, analisis SIG, dan konsultansi lingkungan hidup.",
    "footer.pages": "Halaman Lain",
    "footer.contact": "Kontak",
    "footer.rights": "Hak cipta dilindungi undang-undang.",
    "footer.created_by": "Dibuat oleh",
    "nav.projects": "Proyek",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.services": "Our Services",
    "nav.csr": "CSR",
    "nav.magang": "Internship",
    "nav.blog": "Blog",
    "nav.contact": "Contact Us",
    "nav.address": "Gg. Melati II No.6, Bedreg Maguwoharjo",
    "nav.phone": "(+62) 81 3286 33375",
    "nav.hours": "Open : Mon-Fri 09:00 – 17:00",
    "nav.services_items.sig": "Geographic Information System",
    "nav.services_items.uav": "UAV & Aerial Photo",
    "nav.services_items.pelatihan": "Training",
    "nav.services_items.kajian": "Environmental Impact Assessment",
    "nav.services_items.perencanaan": "Regional Development Planning",
    "nav.services_items.survei": "Land Survey",
    "nav.services_items.remote": "Remote Sensing",
    "footer.desc": "Global Inti Sekawan is a Yogyakarta-based consulting company focusing on mapping survey, GIS analysis, and environmental consulting.",
    "footer.pages": "Other Pages",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",
    "footer.created_by": "Created by",
    "nav.projects": "Projects",
  },
};

// Same signature contour texture used on the service page, kept subtle here.
function ContourPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 300"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path
          d="M -100 150 C 100 80, 200 220, 400 150 C 600 80, 700 220, 900 150"
          opacity="0.1"
        />
        <path
          d="M -100 180 C 100 110, 200 250, 400 180 C 600 110, 700 250, 900 180"
          opacity="0.15"
        />
        <path
          d="M -100 120 C 100 50, 200 190, 400 120 C 600 50, 700 190, 900 120"
          opacity="0.05"
        />
        <path
          d="M -100 210 C 100 140, 200 280, 400 210 C 600 140, 700 280, 900 210"
          opacity="0.2"
        />
      </g>
    </svg>
  );
}

export function SiteHeader() {
  const router = useRouter();
  const { locale, pathname, query, asPath } = router;
  const currentLocale = locale === "en" ? "en" : "id";

  const t = (key: string, defaultValue?: string) => {
    return translations[currentLocale]?.[key] || defaultValue || key;
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  const languages = [
    { code: "id", name: "Bahasa Indonesia", flag: "🇮🇩" },
    { code: "en", name: "English", flag: "🇬🇧" },
  ];

  const currentLanguage = languages.find((lang) => lang.code === currentLocale) || languages[0];

  const handleLocaleChange = (newLocale: string) => {
    router.push({ pathname, query }, asPath, { locale: newLocale });
  };

  const serviceLinks = [
    {
      name: t("nav.services_items.sig", "Sistem Informasi Geografi"),
      href: "/layanan/sistem-informasi-geografi",
    },
    {
      name: t("nav.services_items.uav", "UAV dan Foto Udara"),
      href: "/layanan/uav-dan-foto-udara",
    },
    {
      name: t("nav.services_items.pelatihan", "Pelatihan"),
      href: "/layanan/pelatihan",
    },
    {
      name: t("nav.services_items.kajian", "Kajian Lingkungan Hidup"),
      href: "/layanan/kajian-lingkungan-hidup",
    },
    {
      name: t("nav.services_items.perencanaan", "Perencanaan Pembangunan Wilayah"),
      href: "/layanan/perencanaan-pembangunan-wilayah",
    },
    {
      name: t("nav.services_items.survei", "Survei Lahan"),
      href: "/layanan/survei-lahan",
    },
    {
      name: t("nav.services_items.remote", "Penginderaan Jauh"),
      href: "/layanan/penginderaan-jauh",
    },
  ];

  const mainLinks = [
    { name: t("nav.home", "Home"), href: "/" },
    { name: t("nav.about", "About Us"), href: "/about" },
    { name: t("nav.csr", "CSR"), href: "/csr" },
    { name: t("nav.magang", "Internship"), href: "/magang" },
    { name: t("nav.blog", "Blog"), href: "/blog" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-moss/10 bg-sand/95 backdrop-blur">
      {/* 1. Contact utility bar - solid black background, modern clean sans text */}
      <div className="bg-black py-2.5 text-center text-[10px] sm:text-[11px] text-slate-300 font-sans tracking-wide border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-center gap-1.5 md:gap-6">
          <span className="flex items-center gap-1">📍 {t("nav.address", "Gg. Melati II No.6, Bedreg Maguwoharjo")}</span>
          <span className="hidden md:inline opacity-30">•</span>
          <span className="flex items-center gap-1">📞 {t("nav.phone", "(+62) 81 3286 33375")}</span>
          <span className="hidden md:inline opacity-30">•</span>
          <span className="flex items-center gap-1">⏰ {t("nav.hours", "Buka : Sen-Jum 09:00 – 17:00")}</span>
        </div>
      </div>

      {/* 2. Main navigation bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="group flex items-center gap-3"
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-emerald-100 bg-white shadow-sm transition-all duration-300 group-hover:shadow-md ">
            <Image
              src="/logo.jpg"
              alt="Global Inti Sekawan"
              fill
              className="object-contain p-1.5 rounded-full"
            />
          </div>

          <div className="leading-none">
            <h1 className="font-display text-lg font-bold tracking-tight text-graphite">
              Global Inti
            </h1>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.28em] text-emerald-700">
              SEKAWAN
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {mainLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm font-semibold text-graphite/80 transition-colors hover:text-moss"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-moss transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <Link
              href="/layanan"
              className="flex items-center gap-1 text-sm font-semibold text-graphite/80 transition-colors hover:text-moss"
            >
              {t("nav.services", "Our Services")}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
              />
            </Link>
            {isServicesOpen && (
              <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4">
                <div className="overflow-hidden rounded-xl border border-graphite/10 bg-white shadow-xl">
                  <div className="border-b border-graphite/10 bg-canopy px-4 py-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fern">
                      Layanan // {serviceLinks.length}
                    </span>
                  </div>
                  <div className="p-2">
                    {serviceLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-graphite/80 transition-colors hover:bg-sand hover:text-moss"
                      >
                        {link.name}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {mainLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm font-semibold text-graphite/80 transition-colors hover:text-moss"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-moss transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {/* Language Switcher Dropdown (Shadcn UI DropdownMenu style) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-1.5 px-3 py-1.5 text-graphite hover:bg-moss/10 hover:text-moss rounded-lg font-medium text-xs border border-graphite/10"
              >
                <span>{currentLanguage.flag}</span>
                <span className="uppercase">{currentLanguage.code}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-white border border-graphite/10 rounded-xl shadow-xl p-1 z-50 min-w-[150px]"
            >
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => handleLocaleChange(lang.code)}
                  className="flex items-center gap-2.5 cursor-pointer rounded-lg hover:bg-sand px-3 py-2 text-sm font-medium text-graphite transition-colors focus:bg-sand focus:text-moss outline-none"
                >
                  <span className="text-base">{lang.flag}</span>
                  <span>{lang.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild className="bg-moss text-white hover:bg-canopy">
            <a
              href={RedirectToWhatsApp.getLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={RedirectToWhatsApp.trackConversion}
            >
              {t("nav.contact", "Contact Us")}
            </a>
          </Button>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="rounded-md p-2 text-graphite md:hidden flex items-center gap-2"
          aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {/* Active Locale Flag on Mobile Navbar right next to hamburger menu */}
          <span className="text-base border border-graphite/10 px-1.5 py-0.5 rounded bg-white/50">{currentLanguage.flag}</span>
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="border-t border-graphite/10 bg-white px-4 py-4 md:hidden max-h-[85vh] overflow-y-auto">
          {mainLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className="block rounded-md px-3 py-3 text-sm font-semibold text-graphite/80 hover:bg-sand hover:text-moss"
            >
              {link.name}
            </Link>
          ))}

          <button
            onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
            className="flex w-full items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-graphite/80 hover:bg-sand hover:text-moss"
            aria-expanded={isMobileServicesOpen}
          >
            {t("nav.services", "Our Services")}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isMobileServicesOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {isMobileServicesOpen && (
            <div className="ml-3 border-l border-moss/20 pl-3">
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-graphite/70 hover:bg-sand hover:text-moss"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}

          {mainLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className="block rounded-md px-3 py-3 text-sm font-semibold text-graphite/80 hover:bg-sand hover:text-moss"
            >
              {link.name}
            </Link>
          ))}

          {/* Language Switcher in Mobile Drawer */}
          <div className="mt-4 border-t border-graphite/10 pt-4 px-3">
            <span className="block text-xs font-semibold text-graphite/50 mb-2 uppercase tracking-wider">
              Bahasa / Language
            </span>
            <div className="flex gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    handleLocaleChange(lang.code);
                    closeMobileMenu();
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold border transition-all ${
                    currentLocale === lang.code
                      ? "bg-moss text-white border-moss shadow-sm"
                      : "bg-white text-graphite/80 border-graphite/10 hover:bg-sand"
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 px-3">
            <Button
              asChild
              className="w-full bg-moss text-white hover:bg-canopy"
            >
              <a
                href={RedirectToWhatsApp.getLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  RedirectToWhatsApp.trackConversion();
                  closeMobileMenu();
                }}
              >
                {t("nav.contact", "Contact Us")}
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  const router = useRouter();
  const { locale } = router;
  const currentLocale = locale === "en" ? "en" : "id";

  const t = (key: string, defaultValue?: string) => {
    return translations[currentLocale]?.[key] || defaultValue || key;
  };

  return (
    <footer className="relative overflow-hidden bg-canopy text-white">
      <ContourPattern className="absolute inset-0 h-full w-full text-fern/10" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-moss">
              <MapPinned className="h-6 w-6" />
            </span>
            <p className="font-display font-bold uppercase tracking-wide">
              Global Inti Sekawan
            </p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-gray-300">
            {t("footer.desc", "Global Inti Sekawan adalah perusahaan konsultan berbasis di Yogyakarta yang berfokus pada survei pemetaan, analisis SIG, dan konsultansi lingkungan hidup.")}
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fern">
            Yogyakarta, ID // Est. Konsultan SIG
          </p>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-fern">
            {t("footer.pages", "Other Pages")}
          </h3>
          <div className="mt-4 grid gap-2 text-sm text-gray-300">
            <Link href="/" className="transition-colors hover:text-fern">
              {t("nav.home", "Home")}
            </Link>
            <Link href="/about" className="transition-colors hover:text-fern">
              {t("nav.about", "About Us")}
            </Link>
            <Link href="/layanan" className="transition-colors hover:text-fern">
              {t("nav.services", "Services")}
            </Link>
            <Link href="/#work" className="transition-colors hover:text-fern">
              {t("nav.projects", "Projects")}
            </Link>
            <Link href="/#kontak" className="transition-colors hover:text-fern">
              {t("nav.contact", "Contact")}
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-fern">
            {t("footer.contact", "Contact")}
          </h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-gray-300">
            <p>{t("nav.address", "Gg. Melati II No.6, Bedreg Maguwoharjo")}</p>
            <p>{t("nav.phone", "(+62) 81 3286 33375")}</p>
            <p>{t("nav.hours", "Buka: Sen–Jum 09:00 – 17:00")}</p>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 px-4 py-5 text-xs text-gray-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} Global Inti Sekawan. {t("footer.rights", "All rights reserved.")}
          </span>
          <span className="text-gray-500">
            {t("footer.created_by", "Dibuat oleh")}{" "}
            <a
              href="https://codeverta.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fern hover:text-[#6FAE85] font-semibold transition-colors"
            >
              codeverta.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const isHome = router.pathname === "/";

  return (
    <main className={isHome ? "" : "pt-[116px]"}>
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}
