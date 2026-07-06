"use client";

import PostForm from "@/components/custom/post-form";
import api from "@/utils/api";
import { Post } from "@/lib/types";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Category {
  id: number;
  name: string;
}

interface UpdatePostHandlerProps {
  initialData: Post;
  categories: Category[];
}

export function UpdatePostHandler({
  initialData,
  categories,
}: UpdatePostHandlerProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const buildPostFormData = (data: Record<string, any>) => {
    const formData = new FormData();
    formData.append("_method", "PUT");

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

  const handleUpdate = async (data: Record<string, any>) => {
    setIsLoading(true);
    try {
      // Data dikirim ke endpoint PUT/PATCH /api/v1/posts/{id}
      await api.post(`/posts/${initialData.id}`, buildPostFormData(data), {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Post berhasil diperbarui!");
      // Navigasi ke slug baru jika ada perubahan
      router.push(`/admin/blog/${data.slug || initialData.slug}/edit`);
      router.refresh(); // Refresh data di page server
    } catch (error: any) {
      console.error("Error updating post:", error);
      const message =
        error.response?.data?.message ||
        "Terjadi kesalahan saat memperbarui post.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PostForm
      initialData={initialData}
      onSubmit={handleUpdate}
      isLoading={isLoading}
      categories={categories}
    />
  );
}
