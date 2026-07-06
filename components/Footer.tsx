import Link from "next/link";
import { MapPinned } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white print:hidden">
      <div className="mx-auto grid max-w-screen-xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-600">
              <MapPinned className="h-6 w-6" />
            </span>
            <p className="font-bold uppercase tracking-wide">
              Global Inti Sekawan
            </p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            Konsultan GIS, survei pemetaan, UAV aerial mapping, dan kajian
            lingkungan hidup berbasis di Yogyakarta.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
            Other Pages
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/layanan">Services</Link>
            </li>
            <li>
              <Link href="/#work">Projects</Link>
            </li>
            <li>
              <Link href="/#kontak">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            <p>Gg. Melati II No.6, Bedreg Maguwoharjo</p>
            <p>(+62) 81 3286 33375</p>
            <p>Buka: Sen-Jum 09:00 - 17:00</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Global Inti Sekawan. All rights
        reserved.
      </div>
    </footer>
  );
}
