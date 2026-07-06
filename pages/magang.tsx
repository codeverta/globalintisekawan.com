import Head from "next/head";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  CheckCircle,
  Briefcase,
  Instagram,
  Globe,
  Phone,
  ArrowRight,
  Clock,
  UserCheck,
} from "lucide-react";
import LandingLayout from "@/components/layout/Landing";
import { Button } from "@/components/ui/button";

export default function MagangPage() {
  return (
    <>
      <Head>
        <title>Program Magang 2025 | Global Inti Sekawan</title>
        <meta
          name="description"
          content="Pendaftaran Magang Batch 1 Tahun 2025 di CV. Global Inti Sekawan. Bergabunglah bersama kami untuk menambah pengalaman di bidang data spasial, GIS, perencanaan wilayah, dan kajian lingkungan."
        />
      </Head>

      <div className="min-h-screen bg-[#F6F3EA] pb-24">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#0C1F16] py-20 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#2F6B45]/40 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-[#6FAE85]/30 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#6FAE85]">
              Join Our Team
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl text-white">
              Program Magang 2025
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-gray-300">
              Tempat bertumbuh bagi talenta muda untuk menjelajahi pengalaman
              dunia kerja nyata di bidang analisis geospasial, perencanaan
              wilayah, dan kajian lingkungan hidup.
            </p>
          </div>
        </section>

        {/* INTERNSHIP DETAILS SECTION */}
        <section className="mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
              {/* Kolom Kiri: Detail Pekerjaan */}
              <div className="space-y-8">
                <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-10 shadow-sm space-y-8">
                  {/* Header Listing */}
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6B45]/10 px-3 py-1 font-mono text-xs font-semibold text-[#2F6B45]">
                      Active Position
                    </span>
                    <h2 className="mt-4 font-display text-3xl font-bold text-[#1B221D]">
                      Pendaftaran Magang 2025
                    </h2>
                    <p className="mt-2 text-sm text-[#1B221D]/60 flex items-center gap-2 font-medium">
                      <Calendar className="h-4 w-4 text-[#2F6B45]" />
                      Periode Magang: Maret – Juni (Batch 1 Tahun 2025)
                    </p>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Dibutuhkan Untuk */}
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-[#1B221D] flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-[#2F6B45]" />
                      Dibutuhkan Untuk:
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F6B45]/10">
                          <CheckCircle className="h-3 w-3 text-[#2F6B45]" />
                        </span>
                        <span className="text-sm text-[#1B221D]/80 leading-relaxed">
                          Membantu pekerjaan di bidang GIS, Perencanaan Wilayah,
                          Kajian Lingkungan, dan pekerjaan lain sejenis.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F6B45]/10">
                          <CheckCircle className="h-3 w-3 text-[#2F6B45]" />
                        </span>
                        <span className="text-sm text-[#1B221D]/80 leading-relaxed">
                          Membantu dalam analisis data, penyusunan laporan &amp;
                          survei lapangan.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Kualifikasi */}
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-[#1B221D] flex items-center gap-2">
                      <UserCheck className="h-5 w-5 text-[#2F6B45]" />
                      Kualifikasi:
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F6B45]/10">
                          <CheckCircle className="h-3 w-3 text-[#2F6B45]" />
                        </span>
                        <span className="text-sm text-[#1B221D]/80 leading-relaxed">
                          Mahasiswa tingkat akhir atau fresh graduate di bidang
                          studi Geografi, Perencanaan Wilayah, Ilmu Lingkungan,
                          atau bidang lain yang serumpun.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F6B45]/10">
                          <CheckCircle className="h-3 w-3 text-[#2F6B45]" />
                        </span>
                        <span className="text-sm text-[#1B221D]/80 leading-relaxed">
                          Memiliki keinginan menambah pengalaman di bidang
                          terkait dengan data spasial, manajemen lingkungan,
                          perencanaan wilayah, foto udara, media sosial, dll.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F6B45]/10">
                          <CheckCircle className="h-3 w-3 text-[#2F6B45]" />
                        </span>
                        <span className="text-sm text-[#1B221D]/80 leading-relaxed font-semibold">
                          Domisili Yogyakarta dan sekitarnya (WFO - Work From
                          Office).
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F6B45]/10">
                          <CheckCircle className="h-3 w-3 text-[#2F6B45]" />
                        </span>
                        <span className="text-sm text-[#1B221D]/80 leading-relaxed">
                          Memiliki keinginan dalam eksplorasi pekerjaan analisis
                          di studio maupun survei lapangan.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Timeline & Kontak */}
              <div className="space-y-6">
                {/* Card Timeline */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
                  <h3 className="font-display text-lg font-bold text-[#1B221D]">
                    Timeline Pendaftaran
                  </h3>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                        <Clock className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                          Batas Akhir Pendaftaran
                        </p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">
                          15 Februari 2025
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Pukul 23.59 WIB
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Calendar className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                          Wawancara Seleksi
                        </p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">
                          18 - 19 Februari 2025
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2F6B45]/10 text-[#2F6B45]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                          Lokasi Kerja
                        </p>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">
                          Yogyakarta (WFO)
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    asChild
                    className="w-full bg-[#2F6B45] hover:bg-[#2F6B45]/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-[#2F6B45]/20"
                  >
                    <a
                      href="https://wa.me/6282210401004?text=Halo%20Global%20Inti%20Sekawan%2C%20saya%20tertarik%20untuk%20mendaftar%20Program%20Magang%202025%20Batch%201."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Daftar Sekarang <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>

                {/* Card Contact Info */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                  <h4 className="font-display text-sm font-bold text-[#1B221D] uppercase tracking-wider">
                    Informasi Lebih Lanjut:
                  </h4>

                  <div className="space-y-3 font-mono text-xs">
                    <a
                      href="https://wa.me/6282210401004"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-slate-600 hover:text-[#2F6B45] transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#2F6B45]" />
                      WA: 082210401004
                    </a>

                    <a
                      href="https://instagram.com/studio.gis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-slate-600 hover:text-[#2F6B45] transition-colors"
                    >
                      <Instagram className="h-4 w-4 text-[#2F6B45]" />
                      Instagram: @studio.gis
                    </a>

                    <Link
                      href="/"
                      className="flex items-center gap-3 text-slate-600 hover:text-[#2F6B45] transition-colors"
                    >
                      <Globe className="h-4 w-4 text-[#2F6B45]" />
                      Website: www.globalintisekawan.com
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

MagangPage.getLayout = function getLayout(page: React.ReactNode) {
  return <LandingLayout>{page}</LandingLayout>;
};
