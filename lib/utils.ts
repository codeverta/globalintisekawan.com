import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const whatsappMessage =
  "Halo Global Inti Sekawan, saya ingin berdiskusi tentang kebutuhan survei, pemetaan, atau kajian lingkungan.";
const whatsappUrl = `https://wa.me/6281328633375?text=${encodeURIComponent(
  whatsappMessage
)}`;

export const RedirectToWhatsApp = {
  getLink: whatsappUrl,
  trackConversion: () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "conversion", {
        send_to: "AW-18165221117/PjNGCM3k060cEP2N7dVD",
      });
    }
  },
  open: () => {
    RedirectToWhatsApp.trackConversion();
    window.open(whatsappUrl, "_blank");
  },
};
