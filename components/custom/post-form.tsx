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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import QuillEditor from "./quill-editor";
import { Post } from "@/lib/types"; // Asumsi Anda mendefinisikan tipe data Post di sini
import { ChevronsUpDown, Check, ImagePlus, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";

// --- Skema Validasi dengan Zod ---
const formSchema = z.object({
  title: z.string().min(5, { message: "Judul minimal 5 karakter." }).max(255),
  slug: z.string().optional().or(z.literal("")),
  excerpt: z.string().optional().or(z.literal("")),
  content: z
    .string()
    .min(20, { message: "Konten artikel minimal 20 karakter." }),
  featured_image: z.any().optional(),
  status: z.enum(["draft", "published"]),
  // Asumsi category_ids adalah array angka
  category_ids: z.array(z.number()).optional(),
  meta_title: z.string().optional().or(z.literal("")),
  meta_description: z.string().optional().or(z.literal("")),
  tags: z.string().optional().or(z.literal("")), // Kita akan memproses ini di submit
});

type PostFormValues = z.infer<typeof formSchema>;

const formatTags = (tags?: any[]) => {
  if (!tags?.length) return "";

  return tags
    .map((tag) => (typeof tag === "string" ? tag : tag?.name))
    .filter(Boolean)
    .join(", ");
};

interface PostFormProps {
  initialData?: Post;
  onSubmit: (data: PostFormValues) => Promise<void>;
  isLoading: boolean;
  categories: { id: number; name: string }[]; // Data kategori
}

const PostForm: React.FC<PostFormProps> = ({
  initialData,
  onSubmit,
  isLoading,
  categories,
}) => {
  const [coverPreview, setCoverPreview] = useState(
    initialData?.featured_image || ""
  );

  // Konversi data awal ke format form
  const defaultValues: Partial<PostFormValues> = {
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    excerpt: initialData?.excerpt || "",
    content: initialData?.content || "",
    featured_image: initialData?.featured_image || "",
    status: initialData?.status || "draft",
    // Asumsi initialData.categories adalah array objek {id, name}
    category_ids: initialData?.categories?.map((c) => c.id) || [],
    tags: formatTags(initialData?.tags),
    meta_title: initialData?.meta_title || "",
    meta_description: initialData?.meta_description || "",
  };

  const form = useForm<PostFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  // Handler submit yang akan memproses tags dan meneruskannya ke prop onSubmit
  const handleSubmit = async (data: PostFormValues) => {
    // Memproses string tags menjadi array
    const tagsArray = data.tags
      ? data.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0)
      : [];

    // Siapkan data akhir yang akan dikirim ke API
    const finalData = {
      ...data,
      tags: tagsArray, // Kirim sebagai array string
      // Pastikan category_ids ada (jika tidak, kirim array kosong)
      category_ids: data.category_ids || [],
      // Hapus slug jika kosong agar backend bisa meng-generate
      slug: data.slug || undefined,
    };

    await onSubmit(finalData as any);
  };

  const handleCoverChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: File | string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      form.setError("featured_image", {
        message: "File cover harus berupa gambar.",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      form.setError("featured_image", {
        message: "Ukuran cover maksimal 5MB.",
      });
      return;
    }

    form.clearErrors("featured_image");
    onChange(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const removeCover = (onChange: (value: string) => void) => {
    onChange("");
    setCoverPreview("");
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Judul Post</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Tulis judul artikel Anda di sini..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Konten Artikel</FormLabel>
                  <FormControl>
                    {/* Menggunakan QuillEditor yang mendukung image upload */}
                    <QuillEditor
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Tuliskan konten artikel secara mendetail di sini..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="excerpt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ringkasan (Excerpt)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ringkasan singkat untuk list artikel (maks. 500 karakter)"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Kolom 2: Pengaturan & SEO */}
          <div className="space-y-6 lg:col-span-1">
            <h3 className="text-lg font-semibold border-b pb-2">
              Pengaturan Post
            </h3>

            {/* Featured Image */}
            <FormField
              control={form.control}
              name="featured_image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cover Blog</FormLabel>
                  <FormControl>
                    <div className="space-y-3">
                      <label
                        htmlFor="featured-image"
                        className="group flex min-h-[220px] cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40 transition-colors hover:border-primary hover:bg-muted"
                      >
                        {coverPreview ? (
                          <img
                            src={process.env.NEXT_PUBLIC_BASE + coverPreview}
                            alt="Preview cover blog"
                            className="h-full min-h-[220px] w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-3 px-6 text-center text-muted-foreground">
                            <span className="rounded-full bg-background p-3 shadow-sm">
                              <ImagePlus className="h-6 w-6 text-foreground" />
                            </span>
                            <span className="text-sm font-medium text-foreground">
                              Upload cover artikel
                            </span>
                            <span className="text-xs">
                              PNG, JPG, WEBP, atau GIF. Maksimal 5MB.
                            </span>
                          </div>
                        )}
                      </label>
                      <Input
                        id="featured-image"
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
                        className="hidden"
                        onChange={(event) =>
                          handleCoverChange(event, field.onChange)
                        }
                      />
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1"
                          onClick={() =>
                            document.getElementById("featured-image")?.click()
                          }
                        >
                          <ImagePlus className="mr-2 h-4 w-4" />
                          Pilih Gambar
                        </Button>
                        {coverPreview && (
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => removeCover(field.onChange)}
                            aria-label="Hapus cover"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Status */}
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Atur apakah post ini sudah siap tayang.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Category Multiselect */}
            <FormField
              control={form.control}
              name="category_ids"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Kategori</FormLabel>
                  <CategoryMultiSelect
                    categories={categories}
                    selectedIds={field.value || []}
                    onSelect={(ids) => field.onChange(ids)}
                  />
                  <FormDescription>
                    Pilih kategori yang relevan.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Tags Input */}
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <Input placeholder="tag1, tag2, tag3" {...field} />
                  </FormControl>
                  <FormDescription>Pisahkan tag dengan koma.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <h3 className="text-lg font-semibold border-b pb-2 pt-4">
              SEO Metadata
            </h3>

            {/* Meta Title */}
            <FormField
              control={form.control}
              name="meta_title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meta Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Judul untuk SEO (maks 100 char)"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Meta Description */}
            <FormField
              control={form.control}
              name="meta_description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meta Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Deskripsi untuk SEO (maks 300 char)"
                      {...field}
                    />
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
                      placeholder="biarkan kosong untuk auto-generate"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Button type="submit" disabled={isLoading}>
          {isLoading
            ? "Sedang memproses..."
            : initialData
            ? "Update Post"
            : "Buat Post"}
        </Button>
      </form>
    </Form>
  );
};

export default PostForm;

// --- Komponen CategoryMultiSelect (untuk ComboBox/Multi-select) ---
interface CategoryMultiSelectProps {
  categories: { id: number; name: string }[];
  selectedIds: number[];
  onSelect: (ids: number[]) => void;
}

const CategoryMultiSelect: React.FC<CategoryMultiSelectProps> = ({
  categories,
  selectedIds,
  onSelect,
}) => {
  const [open, setOpen] = useState(false);

  const toggleId = (categoryId: number) => {
    if (selectedIds.includes(categoryId)) {
      onSelect(selectedIds.filter((id) => id !== categoryId));
    } else {
      onSelect([...selectedIds, categoryId]);
    }
  };

  const selectedNames =
    categories
      .filter((c) => selectedIds.includes(c.id))
      .map((c) => c.name)
      .join(", ") || "Pilih kategori...";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          <span className="truncate">{selectedNames}</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Cari kategori..." />
          <CommandEmpty>Kategori tidak ditemukan.</CommandEmpty>
          <CommandGroup>
            {categories.map((category) => (
              <CommandItem
                key={category.id}
                value={category.name}
                onSelect={() => {
                  toggleId(category.id);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selectedIds.includes(category.id)
                      ? "opacity-100"
                      : "opacity-0"
                  )}
                />
                {category.name}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
