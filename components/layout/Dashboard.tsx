// @/layouts/DashboardLayout.tsx (Atau file tempat Anda mendefinisikan HOC ini)

import React, { useState, useEffect } from "react";
// Hapus Collapsible karena tidak digunakan di sini
import { Home, LogOut, Menu, BookOpen, Newspaper } from "lucide-react";
// Hapus useNavigate, NavLink, useLocation (diganti dengan useRouter dari next/navigation)
import { toast } from "sonner";
import api from "@/utils/api";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

// Definisikan tipe untuk navigasi item
interface NavItem {
  name: string;
  href: string;
  icon: typeof Home; // Menggunakan tipe lucide-react icon
}

const navItems: NavItem[] = [
  // { name: "Beranda", href: "/", icon: Home }, // Contoh item navigasi
  { name: "Post", href: "/admin/blog", icon: Newspaper }, // Sesuaikan href
  { name: "Category", href: "/admin/categories", icon: BookOpen }, // Sesuaikan href
];

// Helper function untuk cek role access (Dipertahankan karena logikanya penting)
const checkRoleAccess = (userRoles: any[], requiredAuth: string[]): boolean => {
  if (!requiredAuth || requiredAuth.length === 0) return true;

  const userRoleNames = userRoles.map((role) => role.name);
  const adminRoles = ["superadmin", "admin", "super_admin_no_delete"];
  const hasAdminRole = adminRoles.some((role) => userRoleNames.includes(role));

  if (hasAdminRole) return true;
  return requiredAuth.some((role) => userRoleNames.includes(role));
};

// HOC (Higher-Order Component) untuk Layout
export default function DashboardLayout(
  WrappedComponent: React.ComponentType<any>
) {
  return (props: any) => {
    // Menggunakan useRouter dari next/navigation
    const router = useRouter();

    // State untuk pengguna dan status otentikasi
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeHref, setActiveHref] = useState(router.pathname); // Gunakan router.pathname
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
      // const savedState = localStorage.getItem("sidebarOpen");
      // return savedState !== null ? JSON.parse(savedState) : true;
      return true;
    });

    // Simpan state sidebar ke localStorage
    useEffect(() => {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      setUser(user);
      console.log("user loaded in layout:", user);
      localStorage.setItem("sidebarOpen", JSON.stringify(isSidebarOpen));
      setIsLoading(false);
    }, [isSidebarOpen]);

    const handleToggleSidebar = () => {
      setIsSidebarOpen((prev) => !prev);
    };

    const handleLogout = async () => {
      try {
        await api.post("/auth/logout");
        toast.success("Anda telah berhasil log out dari aplikasi.");
      } catch (error) {
        console.error("Logout failed silently:", error);
      } finally {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("authToken");
        // Hapus cookie otentikasi jika ada
        document.cookie = "auth_token=; Max-Age=0; path=/;";
        router.push("/login");
      }
    };

    const handleMenuSelect = (href: string) => {
      setActiveHref(href);
      // Di Next.js, navigasi dilakukan oleh Link atau router.push
      // Kita cukup update activeHref
    };

    console.log({ isLoading, user });
    if (isLoading || !user) {
      // Tampilkan loading screen atau redirect logic
      return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
          <p>Memuat sesi...</p>
        </div>
      );
    }

    // Tampilkan pesan jika sesi tidak valid
    if (!user?.me?.email) {
      return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">
              Sesi Anda telah berakhir.
            </h1>
            <Button onClick={() => router.push("/login")}>Login Kembali</Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex bg-white">
        <Sidebar
          onMenuSelect={handleMenuSelect}
          activeHref={activeHref}
          user={user}
          onLogout={handleLogout}
          isOpen={isSidebarOpen}
          onToggle={handleToggleSidebar}
          items={navItems}
        />
        <main
          className={`flex-1 h-screen overflow-y-auto transition-all duration-300 px-4 my-4 p-6 bg-gray-50 rounded-lg shadow-lg`}
        >
          {/* Component utama akan menerima props yang dibutuhkan */}
          <WrappedComponent {...props} />
        </main>
      </div>
    );
  };
}
