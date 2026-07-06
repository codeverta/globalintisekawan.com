import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { toast } from "sonner";
import CategoryForm, {
  CategoryFormValues,
} from "@/components/custom/category-form";
import api from "@/utils/api";
import { Category } from "@/lib/types";
import DashboardLayout from "@/components/layout/Dashboard";

function EditCategoryPage() {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 🔹 Fetch data kategori di client
  useEffect(() => {
    if (!id) return;

    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchCategory = async () => {
      try {
        const response = await api.get(`/categories/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCategory(response.data);
      } catch (error: any) {
        console.error("Gagal mengambil kategori:", error);
        if (error.response?.status === 401 || error.response?.status === 403) {
          router.push("/login");
        } else if (error.response?.status === 404) {
          toast.error("Kategori tidak ditemukan");
        } else {
          toast.error("Gagal mengambil data kategori");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategory();
  }, [id, router]);

  // 🔹 Submit form
  const handleSubmit = async (data: CategoryFormValues) => {
    setIsSubmitting(true);
    try {
      await api.put(`/categories/${id}`, data);

      toast.success("Kategori berhasil diupdate! 👍");
      router.push("/admin/categories");
    } catch (error: any) {
      console.error("Gagal mengupdate kategori:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Terjadi kesalahan saat mengupdate kategori.";
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto py-10">
        <p>Loading kategori...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold mb-6">Kategori Tidak Ditemukan</h1>
        <p>Data kategori tidak tersedia.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">
        Edit Kategori: {category.name}
      </h1>
      <CategoryForm
        initialData={category}
        onSubmit={handleSubmit}
        isLoading={isSubmitting}
      />
    </div>
  );
}

export default DashboardLayout(EditCategoryPage);

// Tidak ada getServerSideProps karena data diambil di client
