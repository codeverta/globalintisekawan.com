// @/components/custom/category-form.tsx

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Category } from "@/lib/types"; // Import Category dari lib/types

// --- Skema Validasi dengan Zod ---
const formSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Nama kategori minimal 3 karakter." })
    .max(100),
  slug: z.string().optional().or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
});

export type CategoryFormValues = z.infer<typeof formSchema>;

interface CategoryFormProps {
  initialData?: Category;
  onSubmit: (data: CategoryFormValues) => Promise<void>;
  isLoading: boolean;
}

const CategoryForm: React.FC<CategoryFormProps> = ({
  initialData,
  onSubmit,
  isLoading,
}) => {
  // Konversi data awal ke format form
  const defaultValues: Partial<CategoryFormValues> = {
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
  };

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const handleSubmit = async (data: CategoryFormValues) => {
    // Hapus slug jika kosong agar backend bisa meng-generate
    const finalData = {
      ...data,
      slug: data.slug || undefined,
    };

    await onSubmit(finalData as any);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="space-y-6 max-w-xl"
      >
        {/* Nama Kategori */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Kategori</FormLabel>
              <FormControl>
                <Input placeholder="Misal: Teknologi Terbaru" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Slug */}
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug/URL</FormLabel>
              <FormControl>
                <Input
                  placeholder="Misal: teknologi-terbaru (kosongkan untuk auto-generate)"
                  {...field}
                />
              </FormControl>
              <FormDescription>URL unik untuk kategori ini.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Deskripsi */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Deskripsi singkat tentang kategori ini..."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Deskripsi ini bisa digunakan untuk SEO atau tampilan arsip
                kategori.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isLoading}>
          {isLoading
            ? "Sedang memproses..."
            : initialData
            ? "Update Kategori"
            : "Buat Kategori"}
        </Button>
      </form>
    </Form>
  );
};

export default CategoryForm;
