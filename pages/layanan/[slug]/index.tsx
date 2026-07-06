// app/layanan/[slug]/page.tsx
//
// DESIGN SYSTEM (add to tailwind.config.js if these tokens aren't defined yet):
//
// theme: {
//   extend: {
//     colors: {
//       canopy: "#0C1F16",   // near-black forest green — deepest dark sections
//       pine:   "#14311F",   // secondary dark green — cards on dark bg
//       moss:   "#2F6B45",   // primary brand green — CTAs, links, active states
//       fern:   "#6FAE85",   // light accent green — hover states, small icons
//       sand:   "#F6F3EA",   // warm paper background (replaces pure white)
//       graphite: "#1B221D", // ink — body text on light bg
//     },
//     fontFamily: {
//       display: ["Space Grotesk", "sans-serif"], // headings
//       sans: ["Inter", "sans-serif"],            // body
//       mono: ["IBM Plex Mono", "monospace"],      // data labels / eyebrows
//     },
//   },
// }
//
// Load the three fonts once in app/layout.tsx via next/font/google and pass
// the resulting className/variables down — do not link them per-page.

import { CheckCircle, Compass, ArrowRight, Home, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Image from "next/image";
import LandingLayout from "@/components/layout/Landing";
import React from "react";
import Link from "next/link";
import { RedirectToWhatsApp } from "@/lib/utils";

export async function getStaticPaths() {
  const fs = require("fs");
  const path = require("path");
  const filePath = path.join(process.cwd(), "services.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);
  const paths = data.services.map((service: any) => ({
    params: { slug: service.id },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }: any) {
  const fs = require("fs");
  const path = require("path");
  const filePath = path.join(process.cwd(), "services.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);
  const service = data.services.find((s: any) => s.id === params.slug);

  if (!service) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      service,
      otherServicesData: data.services
        .filter((s: any) => s.id !== params.slug)
        .slice(0, 3),
    },
  };
}

// --- SIGNATURE ELEMENT: topographic contour pattern -----------------------
// Concentric hand-tuned contour lines, used at low opacity as ambient
// texture. currentColor so it can be recolored per section via text-*.
function ContourPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path
          d="M-20 420 C 120 380, 220 460, 340 400 S 560 320, 700 380 S 900 440, 1000 400"
          opacity="0.5"
        />
        <path
          d="M-20 360 C 100 320, 240 400, 360 340 S 580 260, 720 320 S 920 380, 1020 340"
          opacity="0.4"
        />
        <path
          d="M-20 300 C 110 260, 230 340, 350 280 S 570 200, 710 260 S 910 320, 1010 280"
          opacity="0.35"
        />
        <path
          d="M-20 240 C 120 200, 220 280, 340 220 S 560 140, 700 200 S 900 260, 1000 220"
          opacity="0.3"
        />
        <path
          d="M-20 180 C 130 140, 210 220, 330 160 S 550 80, 690 140 S 890 200, 990 160"
          opacity="0.22"
        />
        <path
          d="M-20 120 C 140 80, 200 160, 320 100 S 540 20, 680 80 S 880 140, 980 100"
          opacity="0.15"
        />
      </g>
    </svg>
  );
}

function CoordinateTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fern">
      <MapPin className="h-3 w-3" />
      {label}
    </span>
  );
}

export default function ServicesPage({ service, otherServicesData }: any) {
  const { navigationData, heroData, pengantarData } = service;

  return (
    <div className="bg-sand min-h-screen font-sans text-graphite">


      {/* PAGE HEADER / BREADCRUMB */}
      <section className="relative bg-canopy py-8 border-b border-fern/15 overflow-hidden">
        <ContourPattern className="absolute inset-0 w-full h-full text-fern/25" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/"
                  className="text-gray-400 hover:text-fern flex items-center gap-1"
                >
                  <Home className="h-3 w-3" /> Beranda
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-gray-600" />
              {navigationData.links.map((link: string, index: number) => (
                <React.Fragment key={link}>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href={`/${
                        link.toLowerCase() === "home" ? "" : link.toLowerCase()
                      }`}
                      className={
                        index === navigationData.links.length - 1
                          ? "font-semibold text-fern"
                          : "text-gray-400 hover:text-fern"
                      }
                    >
                      {link}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  {index < navigationData.links.length - 1 && (
                    <BreadcrumbSeparator className="text-gray-600" />
                  )}
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* HERO */}
        <section id="hero" className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              <CoordinateTag label="Detail Layanan // SIG" />
              <h1 className="font-display text-4xl md:text-5xl font-bold text-graphite leading-[1.1] tracking-tight">
                {heroData.title}
              </h1>
              <p className="text-lg text-graphite/70 leading-relaxed max-w-xl">
                {heroData.subtitle}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {heroData.features.map((feature: string) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 p-3 bg-white rounded-lg border border-graphite/10"
                  >
                    <CheckCircle className="h-4 w-4 text-moss flex-shrink-0" />
                    <span className="font-medium text-graphite text-sm">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-moss hover:bg-canopy text-white font-semibold px-8 rounded-md shadow-lg shadow-moss/20 transition-colors"
                >
                  <a
                    href={RedirectToWhatsApp.getLink}
                    onClick={RedirectToWhatsApp.trackConversion}
                    target="_blank"
                  >
                    Konsultasi Sekarang <ArrowRight className="h-4 w-4 ml-1" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[420px] w-full rounded-2xl overflow-hidden border border-graphite/10 shadow-2xl">
                <Image
                  src={service.backgroundImage}
                  alt={heroData.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canopy/70 via-canopy/0 to-transparent" />
                <ContourPattern className="absolute inset-0 w-full h-full text-white/20 mix-blend-overlay" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-white/90 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5" /> Citra Terverifikasi
                  </span>
                  <span>EPSG:4326</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PENGANTAR / OVERVIEW */}
        <section id="overview" className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-graphite/10 space-y-6">
              <h2 className="font-display text-2xl font-bold text-graphite flex items-center gap-3">
                <span className="w-8 h-1 bg-moss rounded-full" />
                {pengantarData.title}
              </h2>
              <p className="text-graphite/75 leading-relaxed text-lg">
                {pengantarData.description}
              </p>

              <div className="space-y-3 pt-2">
                {pengantarData.facts.map((fact: any) => (
                  <div
                    key={fact.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-sand border border-graphite/5"
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-moss/10">
                      <CheckCircle className="h-3.5 w-3.5 text-moss" />
                    </span>
                    <div>
                      <p className="font-semibold text-graphite">
                        {fact.title}
                      </p>
                      <p className="text-graphite/60 text-sm">
                        {fact.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* STRENGTHS */}
          <div className="space-y-5">
            <h3 className="font-display text-xl font-bold text-graphite px-1">
              Keunggulan Kami
            </h3>
            <div className="grid gap-4">
              {pengantarData.strengths.map((item: any) => (
                <div
                  key={item.title}
                  className="relative overflow-hidden p-6 bg-canopy rounded-xl border border-fern/15 shadow-lg"
                >
                  <ContourPattern className="absolute inset-0 w-full h-full text-fern/10" />
                  <div className="relative">
                    <h4 className="font-display font-bold text-fern text-lg mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OTHER SERVICES */}
        <section id="other-services" className="mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-mono text-moss font-semibold tracking-widest uppercase text-xs">
                Rekomendasi
              </span>
              <h2 className="font-display text-3xl font-bold text-graphite mt-2">
                Layanan Lainnya
              </h2>
            </div>
            <Link
              href="/layanan"
              className="text-moss font-semibold flex items-center gap-2 hover:gap-3 transition-all"
            >
              Lihat semua layanan <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {otherServicesData.map((s: any) => (
              <div
                key={s.id}
                className="group bg-white rounded-xl overflow-hidden border border-graphite/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={s.backgroundImage}
                    alt={s.heroData.title}
                    fill
                    className="object-cover"
                  />
                  {s.heroData.bestseller?.label && (
                    <span className="absolute top-4 right-4 bg-moss text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                      {s.heroData.bestseller.label}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-canopy/20 group-hover:bg-transparent transition-colors" />
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-display text-xl font-bold text-graphite group-hover:text-moss transition-colors">
                    {s.heroData.title}
                  </h3>
                  <p className="text-graphite/60 text-sm line-clamp-2 leading-relaxed">
                    {s.heroData.subtitle}
                  </p>
                  <Separator className="bg-graphite/10" />
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-graphite font-semibold text-sm">
                      {s.price}
                    </span>
                    <Link
                      href={`/layanan/${s.id}`}
                      className="w-10 h-10 bg-sand text-graphite rounded-full flex items-center justify-center group-hover:bg-moss group-hover:text-white transition-colors"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

ServicesPage.getLayout = function getLayout(page: React.ReactNode) {
  return <LandingLayout>{page}</LandingLayout>;
};
