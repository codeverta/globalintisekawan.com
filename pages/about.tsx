import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import {
  CheckCircle2,
  Eye,
  Target,
  ShieldCheck,
  Users,
  MapPinned,
} from "lucide-react";
import LandingLayout from "@/components/layout/Landing";
import { Button } from "@/components/ui/button";
import { RedirectToWhatsApp } from "@/lib/utils";

export async function getStaticProps({ locale }: any) {
  return {
    props: {
      ...(await serverSideTranslations(locale || "id", ["common"])),
    },
  };
}

const stats = [
  { labelKey: "about.statProjects", value: "30+" },
  { labelKey: "about.statProvinces", value: "17+" },
  { labelKey: "about.statPartners", value: "6+" },
];

const values = [
  {
    titleKey: "about.valueAccurate",
    descKey: "about.valueAccurateDesc",
    icon: <ShieldCheck className="h-6 w-6 text-emerald-700" />,
  },
  {
    titleKey: "about.valueCollaborative",
    descKey: "about.valueCollaborativeDesc",
    icon: <Users className="h-6 w-6 text-emerald-700" />,
  },
  {
    titleKey: "about.valueResponsible",
    descKey: "about.valueResponsibleDesc",
    icon: <CheckCircle2 className="h-6 w-6 text-emerald-700" />,
  },
];

export default function Tentang() {
  const { t } = useTranslation("common");

  return (
    <>
      <Head>
        <title>{t("nav.about")} | Global Inti Sekawan</title>
      </Head>
      <div className="bg-white">
        <section className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-300">
              {t("about.badge")}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              {t("about.headline")}
            </h1>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/assets/global-inti-sekawan-hero.png"
                alt="Tim Global Inti Sekawan melakukan pemetaan dan analisis GIS"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
                priority
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">
                {t("about.whoWeAreTitle")}
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                {t("about.whoWeAreP1")}
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                {t("about.whoWeAreP2")}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {stats.map((s) => (
                  <div
                    key={s.labelKey}
                    className="rounded-lg border border-slate-200 p-4 text-center"
                  >
                    <p className="text-3xl font-bold text-emerald-700">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase text-slate-500">
                      {t(s.labelKey)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Eye className="h-8 w-8 text-emerald-700" />
              <h3 className="mt-5 text-2xl font-bold text-slate-950">
                {t("about.visionTitle")}
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                {t("about.visionDesc")}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Target className="h-8 w-8 text-emerald-700" />
              <h3 className="mt-5 text-2xl font-bold text-slate-950">
                {t("about.missionTitle")}
              </h3>
              <ul className="mt-4 space-y-3 leading-7 text-slate-600">
                <li>{t("about.mission1")}</li>
                <li>{t("about.mission2")}</li>
                <li>{t("about.mission3")}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold text-slate-950">
              {t("about.valuesTitle")}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {values.map((v) => (
                <div
                  key={v.titleKey}
                  className="rounded-lg border border-slate-200 p-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-emerald-50">
                    {v.icon}
                  </div>
                  <h4 className="mt-5 text-xl font-bold text-slate-950">
                    {t(v.titleKey)}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {t(v.descKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-emerald-800 py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <MapPinned className="h-8 w-8 text-emerald-200" />
              <h2 className="mt-4 text-3xl font-bold">
                {t("about.ctaTitle")}
              </h2>
              <p className="mt-3 max-w-2xl text-emerald-50">
                {t("about.ctaDesc")}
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
                {t("about.ctaButton")}
              </a>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}

Tentang.getLayout = function getLayout(page: any) {
  return <LandingLayout>{page}</LandingLayout>;
};
