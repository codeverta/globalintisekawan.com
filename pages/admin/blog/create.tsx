"use client";

import PostForm from "@/components/custom/post-form";
import api from "@/utils/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/Dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Tipe data kategori (sesuaikan dengan backend Anda)
interface Category {
  id: number;
  name: string;
}

function CreatePostPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  // Ambil data kategori saat komponen dimuat
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Asumsi ada endpoint untuk list kategori
        const response = await api.get("/categories");
        setCategories(response.data.data || response.data); // Sesuaikan dengan respons API
      } catch (error) {
        toast.error("Gagal memuat kategori.");
      }
    };
    fetchCategories();
  }, []);

  const buildPostFormData = (data: Record<string, any>) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") return;

      if (key === "category_ids" || key === "tags") {
        (value as any[]).forEach((item) => {
          formData.append(`${key}[]`, String(item));
        });
        return;
      }

      formData.append(key, value);
    });

    return formData;
  };

  const handleCreate = async (data: Record<string, any>) => {
    setIsLoading(true);
    try {
      // Data dikirim ke endpoint POST /api/v1/posts
      await api.post("/posts", buildPostFormData(data), {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Post berhasil dibuat!");
      router.push("/admin/blog"); // Redirect kembali ke daftar post
    } catch (error: any) {
      console.error("Error creating post:", error);
      const message =
        error.response?.data?.message || "Terjadi kesalahan saat membuat post.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-7xl space-y-6 py-8">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Admin Blog</p>
        <h1 className="text-3xl font-bold tracking-tight">Buat Post Baru</h1>
      </div>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>Konten Artikel</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <PostForm
            onSubmit={handleCreate}
            isLoading={isLoading}
            categories={categories}
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default DashboardLayout(CreatePostPage);
