import fs from "fs";
import path from "path";
import { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import LandingLayout from "@/components/layout/Landing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type ServiceSummary = {
  id: string;
  title: string;
  subtitleSnippet: string;
  label: string;
  backgroundImage: string;
};

interface ServiceListPageProps {
  services: ServiceSummary[];
}

const ServiceListPage: NextPage<ServiceListPageProps> = ({ services }) => {
  return (
    <>
      <Head>
        <title>Layanan Global Inti Sekawan</title>
      </Head>

      <div className="bg-white">
        <section className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-300">
              Our Services
            </p>
            <h1 className="mt-5 text-4xl font-bold md:text-6xl">
              Layanan GIS, pemetaan, dan kajian lingkungan.
            </h1>
            <p className="mt-5 text-slate-300">
              Solusi teknis untuk kebutuhan data spasial, survei wilayah, UAV,
              penginderaan jauh, dan perencanaan pembangunan.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
            {services.map((service) => (
              <article
                key={service.id}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48">
                  <Image
                    src={service.backgroundImage}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  {service.label && (
                    <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                      {service.label}
                    </Badge>
                  )}
                  <h2 className="mt-4 text-xl font-bold text-slate-950">
                    {service.title}
                  </h2>
                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">
                    {service.subtitleSnippet}
                  </p>
                  <Button
                    asChild
                    className="mt-6 w-full bg-emerald-700 hover:bg-emerald-800"
                  >
                    <Link href={`/layanan/${service.id}`}>
                      Lihat Detail <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default ServiceListPage;

ServiceListPage.getLayout = (page: React.ReactNode) => {
  return <LandingLayout>{page}</LandingLayout>;
};

export const getStaticProps: GetStaticProps = async () => {
  const filePath = path.join(process.cwd(), "services.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const servicesSummary = data.services.map((service: any) => ({
    id: service.id,
    title: service.heroData.title,
    subtitleSnippet: service.heroData.subtitle.substring(0, 180) + "...",
    label: service.heroData.bestseller.label,
    backgroundImage: service.backgroundImage,
  }));

  return {
    props: {
      services: servicesSummary,
    },
  };
};
