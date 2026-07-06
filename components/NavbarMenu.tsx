import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import LanguageDropdown from "./molecules/LanguageDropodown";
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import MegaMenu from "./MegaMenu";

// Same tokens used across the site: canopy, moss, fern, sand, graphite,
// font-display (Space Grotesk), font-mono (IBM Plex Mono).

function NavbarMenu({ menus, handleOpenLogin, handleDrawer, open }) {
  const router = useRouter();
  const { t } = useTranslation("common");
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (megaMenuOpen) setMegaMenuOpen(false);
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [megaMenuOpen]);

  const toggleMegaMenu = () => setMegaMenuOpen(!megaMenuOpen);
  const closeMegaMenu = () => setMegaMenuOpen(false);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        {/* Contact utility bar — desktop only, keeps the main nav uncluttered */}
        <div className="border-b border-fern/10 bg-canopy md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-4 py-1.5 font-mono text-[11px] text-gray-300 sm:px-6 lg:px-8">
            <a
              href="https://g.page/ndalem-sutrisnan-2?share"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-fern"
            >
              <MapPin className="h-3 w-3" />
              {t("address", "Gg. Melati II No.6, Bedreg Maguwoharjo")}
            </a>
            <a
              href="tel:+622813286333375"
              className="flex items-center gap-1.5 transition-colors hover:text-fern"
            >
              <Phone className="h-3 w-3" />
              {t("phone", "(+62) 81 3286 33375")}
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3 w-3" />
              {t("hours", "Buka : Sen-Jum 09:00 – 17:00")}
            </span>
          </div>
        </div>

        {/* Main nav */}
        <nav
          className={`w-full border-b backdrop-blur-md transition-all duration-300
                     ${
                       scrolled
                         ? "border-fern/20 bg-canopy/95 shadow-lg"
                         : "border-fern/10 bg-canopy/90"
                     }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between">
              {/* Logo */}
              <Link
                href="/"
                className="group flex flex-shrink-0 items-center gap-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-moss transition-transform group-hover:scale-105">
                  <span className="font-display text-xl font-bold text-white">
                    {t("logo_initial", "G")}
                  </span>
                </div>
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  {t("brand_part1", "Global")}
                  <span className="text-fern">{t("brand_part2", "Inti")}</span>
                  {t("brand_part3", "Sekawan")}
                </span>
              </Link>

              {/* Desktop menu */}
              <div className="hidden items-center space-x-8 md:flex">
                {menus.map((menu, index) => {
                  const isActive =
                    router.pathname === menu.url ||
                    (menu.url !== "/" && router.pathname.startsWith(menu.url));

                  if (menu?.children) {
                    return (
                      <button
                        key={index}
                        onClick={toggleMegaMenu}
                        className={`flex items-center gap-1 font-medium transition-colors hover:text-fern
                          ${
                            megaMenuOpen || isActive
                              ? "text-fern"
                              : "text-gray-300"
                          }`}
                      >
                        {menu.label}
                        {megaMenuOpen ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={index}
                      href={menu.url}
                      className={`font-medium transition-colors hover:text-fern
                        ${
                          isActive
                            ? "border-b-2 border-moss text-fern"
                            : "text-gray-300"
                        }`}
                    >
                      {menu.label}
                    </Link>
                  );
                })}
              </div>

              {/* Right actions */}
              <div className="hidden items-center gap-4 md:flex">
                <LanguageDropdown />
                <button
                  onClick={handleOpenLogin}
                  className="rounded-lg bg-moss px-5 py-2 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-fern"
                >
                  {t("login", "Log in")}
                </button>
              </div>

              {/* Mobile toggle */}
              <div className="flex items-center gap-3 md:hidden">
                <LanguageDropdown />
                <button
                  onClick={handleDrawer}
                  className="p-1 text-white hover:text-fern"
                  aria-label={open.drawer ? "Tutup menu" : "Buka menu"}
                >
                  {open.drawer ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile drawer */}
          <div
            className={`${
              open.drawer ? "block" : "hidden"
            } border-t border-fern/15 bg-canopy md:hidden`}
          >
            <div className="space-y-1 px-4 pb-6 pt-2">
              {menus.map((menu, index) =>
                menu?.children ? (
                  <div key={index}>
                    <button
                      onClick={() =>
                        setOpenMobileSubmenu(
                          openMobileSubmenu === index ? null : index
                        )
                      }
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-gray-300 transition-colors hover:bg-white/5 hover:text-fern"
                      aria-expanded={openMobileSubmenu === index}
                    >
                      {menu.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          openMobileSubmenu === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileSubmenu === index && (
                      <div className="ml-3 border-l border-moss/30 pl-3">
                        {menu.children.map((child, childIndex) => (
                          <Link
                            key={childIndex}
                            href={child.url}
                            onClick={handleDrawer}
                            className="block rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-fern"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={index}
                    href={menu.url}
                    className="block rounded-md px-3 py-2.5 text-gray-300 transition-colors hover:bg-white/5 hover:text-fern"
                    onClick={handleDrawer}
                  >
                    {menu.label}
                  </Link>
                )
              )}

              <button
                onClick={() => {
                  handleOpenLogin();
                  handleDrawer();
                }}
                className="w-full rounded-md px-3 py-2.5 text-left font-semibold text-fern hover:bg-white/5"
              >
                {t("login", "Log in")}
              </button>

              {/* Contact info repeated here since the utility bar is desktop-only */}
              <div className="mt-3 space-y-2 border-t border-white/10 px-3 pt-4 font-mono text-xs text-gray-400">
                <a
                  href="https://g.page/ndalem-sutrisnan-2?share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-fern"
                >
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  {t("address", "Gg. Melati II No.6, Bedreg Maguwoharjo")}
                </a>
                <a
                  href="tel:+622813286333375"
                  className="flex items-center gap-2 hover:text-fern"
                >
                  <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                  {t("phone", "(+62) 81 3286 33375")}
                </a>
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 flex-shrink-0" />
                  {t("hours", "Buka : Sen-Jum 09:00 – 17:00")}
                </span>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Spacer for fixed header — shorter on mobile since the utility bar is hidden there */}
      <div className="h-20 md:h-[108px]" />

      <MegaMenu isOpen={megaMenuOpen} onClose={closeMegaMenu} />
    </>
  );
}

export default NavbarMenu;
