import Link from "next/link";

const services = [
  {
    name: "Sistem Informasi Geografi",
    url: "/layanan/sistem-informasi-geografi",
  },
  { name: "UAV dan Foto Udara", url: "/layanan/uav-dan-foto-udara" },
  { name: "Pelatihan", url: "/layanan/pelatihan" },
  { name: "Kajian Lingkungan Hidup", url: "/layanan/kajian-lingkungan-hidup" },
  {
    name: "Perencanaan Pembangunan Wilayah",
    url: "/layanan/perencanaan-pembangunan-wilayah",
  },
  { name: "Survei Lahan", url: "/layanan/survei-lahan" },
  { name: "Penginderaan Jauh", url: "/layanan/penginderaan-jauh" },
];

const MegaMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    // top-[108px] matches the navbar's new height (utility bar + main nav) on
    // desktop, where the mega menu trigger actually lives.
    <div className="fixed left-0 right-0 top-[108px] z-40 border-t border-fern/15 bg-canopy shadow-2xl">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.url}
              href={service.url}
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 p-5 text-white transition hover:border-fern/50 hover:bg-white/10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-fern">
                Layanan
              </p>
              <h3 className="mt-2 font-display text-lg font-bold">
                {service.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
