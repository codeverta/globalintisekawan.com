import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Heart, Sprout, BookOpen, ArrowRight, MapPinned } from "lucide-react";
import LandingLayout from "@/components/layout/Landing";
import { Button } from "@/components/ui/button";

export default function CSRPage() {
  return (
    <>
      <Head>
        <title>
          Tanggung Jawab Sosial Perusahaan (CSR) | Global Inti Sekawan
        </title>
        <meta
          name="description"
          content="CV. Global Inti Sekawan berkomitmen pada kegiatan CSR sosial dan lingkungan untuk menciptakan dampak positif berkelanjutan bagi masyarakat."
        />
      </Head>

      <div className="min-h-screen bg-[#F6F3EA]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#0C1F16] py-24 text-white">
          <div className="absolute inset-0">
            <Image
              src="/assets/backgroundhutan.jpg"
              alt="CSR Lingkungan Hidup Global Inti Sekawan"
              fill
              priority
              className="object-cover opacity-35"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1F16] via-[#0C1F16]/65 to-transparent" />
          </div>

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#6FAE85]">
              Corporate Social Responsibility
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-6xl text-white">
              Sinergi untuk Negeri &amp; Bumi
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-gray-300 leading-relaxed">
              Komitmen nyata CV. Global Inti Sekawan dalam memberikan kontribusi
              berkelanjutan demi masyarakat yang sejahtera dan lingkungan yang
              lestari.
            </p>
          </div>
        </section>

        {/* UTAMA / TENTANG CSR */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#6FAE85]/20 bg-white p-8 md:p-12 shadow-xl">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#2F6B45]/5" />
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#2F6B45]/10 text-[#2F6B45]">
                  <Heart className="h-7 w-7" />
                </span>
                <div className="space-y-6">
                  <h2 className="font-display text-2xl font-bold text-[#1B221D]">
                    Komitmen CSR Kami
                  </h2>
                  <p className="text-base text-[#1B221D]/80 leading-relaxed">
                    Tanggung jawab sosial perusahaan (CSR) adalah upaya untuk
                    memberikan kontribusi positif kepada masyarakat dan
                    lingkungan. CV. Global Inti Sekawan berkomitmen pada
                    kegiatan CSR sosial, terutama dengan mendukung panti asuhan
                    dan lembaga kesejahteraan masyarakat. Melalui berbagai
                    bentuk dukungan, kami berusaha menciptakan dampak positif
                    yang berkelanjutan bagi mereka yang membutuhkan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PILAR KEGIATAN CSR */}
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display text-3xl font-bold text-[#1B221D]">
                Pilar Utama Kegiatan CSR
              </h2>
              <p className="mt-4 text-sm md:text-base text-[#1B221D]/70">
                Kami memfokuskan kontribusi kami pada tiga bidang utama untuk
                memastikan dampak yang merata dan bermakna.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {/* Pilar 1 */}
              <div className="group rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2F6B45]/10 text-[#2F6B45] group-hover:bg-[#2F6B45] group-hover:text-white transition-colors duration-300">
                  <Sprout className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#1B221D]">
                  Kelestarian Lingkungan
                </h3>
                <p className="mt-3 text-sm text-[#1B221D]/70 leading-relaxed">
                  Berpartisipasi aktif dalam pelestarian alam, seperti penanaman
                  pandan laut untuk mitigasi abrasi pesisir dan edukasi
                  konservasi satwa dilindungi bersama komunitas lokal.
                </p>
              </div>

              {/* Pilar 2 */}
              <div className="group rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2F6B45]/10 text-[#2F6B45] group-hover:bg-[#2F6B45] group-hover:text-white transition-colors duration-300">
                  <BookOpen className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#1B221D]">
                  Dukungan Pendidikan
                </h3>
                <p className="mt-3 text-sm text-[#1B221D]/70 leading-relaxed">
                  Menyalurkan bantuan sarana belajar, buku bacaan, dan paket
                  alat tulis ke sekolah-sekolah dasar di daerah terpencil untuk
                  mendukung semangat belajar generasi masa depan.
                </p>
              </div>

              {/* Pilar 3 */}
              <div className="group rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2F6B45]/10 text-[#2F6B45] group-hover:bg-[#2F6B45] group-hover:text-white transition-colors duration-300">
                  <Heart className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#1B221D]">
                  Kesejahteraan Sosial
                </h3>
                <p className="mt-3 text-sm text-[#1B221D]/70 leading-relaxed">
                  Menjalin kemitraan dengan panti asuhan dan lembaga sosial
                  kemasyarakatan guna menyalurkan bantuan logistik, santunan,
                  serta mengadakan pelatihan keterampilan dasar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA LINGKUNGAN / HUBUNGI KAMI */}
        <section className="bg-[#0C1F16] py-16 text-white text-center">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Mari Berkolaborasi untuk Dampak yang Lebih Besar
            </h2>
            <p className="mt-4 text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Jika Anda merupakan panti asuhan, lembaga kesejahteraan, atau
              komunitas lingkungan yang ingin berkolaborasi dalam program CSR
              kami, jangan ragu untuk menghubungi kami.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-[#2F6B45] hover:bg-[#2F6B45]/90 text-white rounded-md"
              >
                <Link href="/#kontak">
                  Hubungi Kami <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

CSRPage.getLayout = function getLayout(page: React.ReactNode) {
  return <LandingLayout>{page}</LandingLayout>;
};
