// @/pages/admin/categories/index.tsx

import api from "@/utils/api";
import { Category } from "@/lib/types";
import Link from "next/link";
import { PlusCircle, Pencil, Loader2 } from "lucide-react"; // Tambahkan Loader2
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import DeleteCategoryButton from "@/components/custom/delete-category-button";
import DashboardLayout from "@/components/layout/Dashboard";

// Import hooks untuk CSR
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useToast } from "@/hooks/use-toast";
// Hapus interface CategoriesPageProps karena data tidak lagi datang dari props SSR

function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true); // State untuk loading
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true); // Mulai loading

        // Panggilan API akan dijalankan di Browser Klien.
        // Asumsikan 'api' sudah dikonfigurasi untuk mengirim otentikasi (misalnya, via cookie/token di client)
        const response = await api.get("/categories", {
          headers: {
            Accept: "application/json",
            // Catatan: Jika Anda perlu mengirim token secara manual, gunakan library seperti 'js-cookie' di sini
            // 'Authorization': `Bearer ${Cookies.get('auth_token')}`,
          },
        });

        // Asumsi API mengembalikan data dalam format { data: Category[] }
        setCategories(response.data.data || []);
      } catch (error: any) {
        console.error("Gagal mengambil data categories:", error);

        // Penanganan error otentikasi di sisi klien
        if (error.response?.status === 401 || error.response?.status === 403) {
          toast({
            title: "Sesi Habis",
            description: "Silakan login kembali.",
            variant: "destructive",
          });
          // Redirect ke halaman login
          router.push("/login");
          return;
        }

        toast({
          title: "Gagal Memuat",
          description: "Gagal memuat daftar kategori.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false); // Akhiri loading
      }
    };

    fetchCategories();
  }, [router, toast]); // Dependensi: router dan toast

  // Tampilkan UI loading saat data sedang diambil
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
        <span className="text-xl font-medium ml-2">Memuat data...</span>
      </div>
    );
  }

  // --- Komponen UI Utama ---
  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manajemen Kategori</h1>
        <Link
          href="/admin/categories/create"
          className={cn(buttonVariants({ variant: "default" }))}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Buat Kategori Baru
        </Link>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">ID</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Post Count</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length > 0 ? (
              categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{category.id}</TableCell>
                  <TableCell>
                    <Link
                      href={`/admin/categories/${category.id}/edit`}
                      className="hover:underline font-semibold"
                    >
                      {category.name}
                    </Link>
                  </TableCell>
                  <TableCell>{category.slug}</TableCell>
                  <TableCell>{category.posts_count ?? 0}</TableCell>
                  <TableCell className="text-right flex justify-end space-x-2">
                    <Link
                      href={`/admin/categories/${category.id}/edit`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "icon" })
                      )}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <DeleteCategoryButton
                      categoryId={category.id}
                      categoryName={category.name}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  Belum ada kategori.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Hapus `getServerSideProps` sepenuhnya untuk CSR
// export const getServerSideProps: GetServerSideProps = async (context) => { ... };

export default DashboardLayout(CategoriesPage);
