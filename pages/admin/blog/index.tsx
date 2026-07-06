// pages/posts/index.tsx

import api from "@/utils/api";
import { Post } from "@/lib/types";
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
import { Badge } from "@/components/ui/badge";
import DeletePostButton from "@/components/custom/delete-post-button";
import DashboardLayout from "@/components/layout/Dashboard";

// Import hooks untuk CSR
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useToast } from "@/hooks/use-toast";
// Hapus interface PostsPageProps karena data tidak lagi datang dari props SSR

function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true); // State untuk loading
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Fungsi untuk mengambil data posts
    const fetchPosts = async () => {
      try {
        setIsLoading(true); // Mulai loading
        // Panggilan API di sini akan dijalankan di Browser Klien
        const response = await api.get("/posts");

        // Pastikan struktur data post Anda benar (response.data.data)
        setPosts(response.data.data || []);
      } catch (error: any) {
        console.error("Gagal mengambil data posts:", error);

        // Cek jika API mengembalikan 401 Unauthorized atau 403 Forbidden
        if (error.response?.status === 401 || error.response?.status === 403) {
          toast({
            title: "Sesi Habis",
            description: "Silakan login kembali.",
            variant: "destructive",
          });
          // Redirect ke halaman login jika tidak terautentikasi
          router.push("/login");
          return;
        }

        toast({
          title: "Gagal Memuat",
          description: "Gagal memuat daftar post.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false); // Akhiri loading
      }
    };

    fetchPosts();
  }, [router, toast]); // Dependensi: router dan toast

  // Tampilkan UI loading saat data sedang diambil
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="mr-2 h-8 w-8 animate-spin" />
        <span className="text-xl font-medium">Memuat data...</span>
      </div>
    );
  }

  // --- Komponen UI (sama seperti sebelumnya, tetapi menggunakan state 'posts') ---
  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manajemen Post</h1>
        <Link
          href="/admin/blog/create"
          className={cn(buttonVariants({ variant: "default" }))}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Buat Post Baru
        </Link>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">ID</TableHead>
              <TableHead>Judul</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.length > 0 ? (
              posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.id}</TableCell>
                  <TableCell>
                    <Link
                      href={`/admin/blog/${post.slug}/edit`}
                      className="hover:underline font-semibold"
                    >
                      {post.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        post.status === "published" ? "default" : "secondary"
                      }
                    >
                      {post.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {post.categories?.map((c) => c.name).join(", ") || "-"}
                  </TableCell>
                  <TableCell className="text-right flex justify-end space-x-2">
                    <Link
                      href={`/admin/blog/${post.slug}/edit`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "icon" })
                      )}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <DeletePostButton postId={post.id} postTitle={post.title} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              // Tampilkan "Belum ada post" hanya jika tidak sedang loading dan posts kosong
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  Belum ada post.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Hapus `getServerSideProps` sepenuhnya
// export const getServerSideProps: GetServerSideProps = async (context) => { ... };

export default DashboardLayout(PostsPage);
