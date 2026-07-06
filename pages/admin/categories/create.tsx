// @/pages/admin/categories/create.tsx

import { useState } from "react";
import { useRouter } from "next/router";
import { toast } from "sonner";
import CategoryForm, {
  CategoryFormValues,
} from "@/components/custom/category-form";
import api from "@/utils/api";
import DashboardLayout from "@/components/layout/Dashboard";

function CreateCategoryPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: CategoryFormValues) => {
    setIsLoading(true);
    try {
      await api.post("/categories", data);

      toast.success("Kategori baru berhasil dibuat! 🎉");
      router.push("/admin/categories"); // Redirect ke daftar kategori
    } catch (error: any) {
      console.error("Gagal membuat kategori:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Terjadi kesalahan saat membuat kategori.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Buat Kategori Baru</h1>
      <CategoryForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}

export default DashboardLayout(CreateCategoryPage);
