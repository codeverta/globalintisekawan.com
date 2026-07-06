import { useState, useEffect } from "react";
import fs from "fs";
import path from "path";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building,
  Camera,
  Database,
  GraduationCap,
  Leaf,
  Map,
  MapPinned,
  Mountain,
  Satellite,
  Sprout,
} from "lucide-react";
import LandingLayout from "@/components/layout/Landing";
import { Button } from "@/components/ui/button";
import { RedirectToWhatsApp } from "@/lib/utils";

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "services.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  return {
    props: {
      services: data.services,
    },
  };
}

const serviceIcons = [
  Map,
  Camera,
  GraduationCap,
  Leaf,
  Building,
  Mountain,
  Satellite,
];

const expertise = [
  {
    title: "Sistem Informasi Geografi",
    items: [
      "Geospatial Database",
      "Sistem Informasi Tata Ruang",
      "WEB-GIS",
      "GIS Mapping",
    ],
  },
  {
    title: "UAV dan Foto Udara",
    items: [
      "Thematic Aerial Mapping",
      "Videografi Udara",
      "UAV untuk survei lahan",
    ],
  },
  {
    title: "Pelatihan",
    items: [
      "Pelatihan GIS",
      "Pelatihan Penginderaan Jauh",
      "Pelatihan Detail Survei Topografi",
      "Pelatihan KLHS RPJMD/RTRW/RDTR/RTR",
    ],
  },
  {
    title: "Kajian Lingkungan Hidup",
    items: [
      "Kajian Kelayakan Lingkungan",
      "UKL/UPL",
      "IKPLHD atau SLHD",
      "IKLH",
      "Kajian Risiko Bencana",
    ],
  },
  {
    title: "Perencanaan Pembangunan Wilayah",
    items: [
      "Masterplan Kawasan",
      "Rencana Tata Ruang Wilayah",
      "Rencana Detail Tata Ruang",
      "Feasibility Study",
      "DED",
    ],
  },
  {
    title: "Survei Lahan",
    items: [
      "Survei Detail Topografi",
      "Survei Karakteristik Wilayah",
      "Survei Sosial Kependudukan",
    ],
  },
  {
    title: "Penginderaan Jauh",
    items: [
      "Pengolahan Data Citra Penginderaan Jauh",
      "Digitasi Tutupan Lahan",
      "Interpretasi Citra",
    ],
  },
];

const articles = [
  {
    title: "Tanam Pandan Laut",
    date: "March 26, 2026",
    excerpt:
      "Bantul - Studio GIS berkolaborasi dengan 4K Yogyakarta melaksanakan CSR penanaman pandan laut, edukasi konservasi penyu, dan pemanfaatan sampah laut menjadi kerajinan.",
  },
  {
    title: "CSR Bantuan Alat Tulis Untuk SDN Omba Key",
    date: "March 5, 2026",
    excerpt:
      "Sumba Barat - Global Inti Sekawan memberikan dukungan sarana belajar untuk SD Negeri Omba Key sebagai wujud kepedulian terhadap pendidikan di wilayah terpencil.",
  },
  {
    title: "Rekrutmen Magang Tahun 2025",
    date: "February 7, 2025",
    excerpt:
      "Dibuka kesempatan magang untuk membantu pekerjaan GIS, perencanaan wilayah, kajian lingkungan, analisis data, penyusunan laporan, dan survei lapangan.",
  },
];

const heroImages = [
  {
    src: "/assets/hero-roadmap-ekonomi-yahukimo.jpeg",
    alt: "Peta roadmap ekonomi wilayah Yahukimo hasil analisis SIG",
  },
  {
    src: "/assets/backgroundhutan.jpg",
    alt: "Kawasan hutan yang dipetakan melalui penginderaan jauh",
  },
  {
    src: "/assets/global-inti-sekawan-hero.png",
    alt: "Tim Global Inti Sekawan melakukan survei pemetaan lapangan",
  },
];

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-canopy pt-28 text-white">
      {/* IMAGE LAYER — opacity raised, gradient softened so photos read clearly */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={image.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImage ? "opacity-80" : "opacity-0"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-canopy via-canopy/55 to-canopy/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-canopy/70 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[640px] max-w-7xl items-center px-4 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-fern">
            // Global Inti Sekawan
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Membangun sinergi menuju harmoni
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-200">
            Konsultan GIS, survei pemetaan, UAV aerial mapping, kajian
            lingkungan, dan perencanaan wilayah berbasis data spasial.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-moss text-white hover:bg-fern"
            >
              <Link href="/layanan">
                Lihat layanan <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white hover:text-canopy"
            >
              <a
                href={RedirectToWhatsApp.getLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={RedirectToWhatsApp.trackConversion}
              >
                Contact Us
              </a>
            </Button>
          </div>

          {/* Slide indicators — functional, tied to the actual carousel state */}
          <div className="mt-14 flex items-center gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                aria-label={`Tampilkan gambar ${index + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentImage
                    ? "w-8 bg-fern"
                    : "w-3 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ services }: { services: any[] }) {
  return (
    <section id="layanan" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Our Services
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-950">
            Solusi spasial dari akuisisi data sampai rekomendasi.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <Link
                key={service.id}
                href={`/layanan/${service.id}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={service.backgroundImage}
                    alt={service.heroData.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-emerald-700 shadow backdrop-blur-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-grow flex-col p-6">
                  <h3 className="text-xl font-bold text-slate-950 group-hover:text-emerald-700 transition-colors">
                    {service.heroData.title}
                  </h3>
                  <p className="mt-3 flex-grow line-clamp-4 text-sm leading-6 text-slate-600">
                    {service.heroData.subtitle}
                  </p>
                  <span className="mt-5 inline-flex items-center text-sm font-semibold text-emerald-700">
                    Lihat detail{" "}
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sekawan" className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Tentang Kami
          </p>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-slate-950">
            Mitra terpercaya dalam analisis ruang & lingkungan
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Global Inti Sekawan hadir sebagai konsultan profesional yang
            memadukan teknologi pemetaan mutakhir dengan analisis lingkungan
            mendalam. Kami membantu instansi pemerintah dan swasta dalam
            mengambil keputusan berbasis data spasial yang presisi, akurat, dan
            dapat dipertanggungjawabkan.
          </p>
          <p className="mt-5 text-sm font-semibold text-slate-900">
            Pendi Sutrisno, Tim Ahli Global Inti Sekawan
          </p>
          <Button
            asChild
            variant="outline"
            className="mt-8 border-emerald-700 text-emerald-800"
          >
            <Link href="/about">Read more</Link>
          </Button>
        </div>

        <div className="relative overflow-hidden rounded-lg">
          <Image
            src="/assets/global-inti-sekawan-hero.png"
            alt="Pengambilan foto udara wilayah Kota Yogyakarta bagian selatan"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-slate-950/80 p-5 text-sm text-white">
            Pengambilan foto udara wilayah Kota Yogyakarta bagian selatan
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="work" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 p-6"
            >
              <Map className="h-7 w-7 text-emerald-700" />
              <h3 className="mt-4 text-lg font-bold text-slate-950">
                {item.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                {item.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section id="artikel" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Artikel
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-950">
            Berita & Artikel Terbaru
          </h2>
          <p className="mt-4 text-slate-600">
            Dapatkan wawasan terbaru mengenai proyek lapangan, riset lingkungan,
            dan informasi rekrutmen tim kami.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <p className="text-sm font-semibold text-emerald-700">
                {article.date}
              </p>
              <h3 className="mt-3 text-xl font-bold text-slate-950">
                {article.title}
              </h3>
              <p className="mt-4 line-clamp-5 text-sm leading-6 text-slate-600">
                {article.excerpt}
              </p>
              <Link
                href="/blog"
                className="mt-5 inline-flex items-center text-sm font-semibold text-emerald-700"
              >
                Read More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section id="kontak" className="bg-emerald-800 py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-3xl">
          <Sprout className="h-9 w-9 text-emerald-200" />
          <h2 className="mt-4 text-3xl font-bold">
            Tertarik Memulai Proyek Pemetaan Anda?
          </h2>
          <p className="mt-3 text-emerald-50">
            Jangan ragu untuk mendiskusikan kebutuhan survei, pemetaan, atau
            kajian lingkungan Anda. Tim ahli kami siap memberikan solusi teknis
            terbaik yang efektif dan efisien.
          </p>
        </div>
        <Button
          asChild
          size="lg"
          className="bg-white text-emerald-900 hover:bg-emerald-50"
        >
          <a
            href={RedirectToWhatsApp.getLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={RedirectToWhatsApp.trackConversion}
          >
            Contact Us <MapPinned className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </section>
  );
}

export default function LandingPage({ services }) {
  return (
    <>
      <Head>
        <title>Global Inti Sekawan | Konsultan GIS dan Pemetaan</title>
      </Head>
      <Hero />
      <Services services={services} />
      <About />
      <Expertise />
      <Articles />
      <ContactCta />
    </>
  );
}

LandingPage.getLayout = function getLayout(page) {
  return <LandingLayout>{page}</LandingLayout>;
};
