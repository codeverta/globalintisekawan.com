export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category_id: number;
  category_name?: string; // Optional, jika Anda ingin menampilkan nama kategori
  featured_image?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  author?: string | null;
  reading_time?: number | null;
  categories?: Category[];
  tags?: any[];
  status: "draft" | "published";
  published_at: string | null; // Bisa null jika status draft
  created_at: string;
  updated_at: string;
}

export interface PostFormValues {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category_id: number;
  status: "draft" | "published";
  published_at: string | null;
  featured_image: File | null; // Untuk unggahan gambar
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  posts_count: number; // Opsional: jumlah post dalam kategori
  created_at: string;
  updated_at: string;
}
