import api from "@/utils/api";
import { Post } from "@/lib/types";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/layout/Dashboard";

// Metadata generation for better SEO (Next.js 14 feature)
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPublicPost(params.slug);

  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    openGraph: {
      images: [post.featured_image || ""],
    },
    // ... dll
  };
}

// Fungsi pengambilan data post publik (SSR)
async function getPublicPost(slug: string): Promise<Post> {
  try {
    // Data diambil dari endpoint public /api/v1/posts/{slug}
    const response = await api.get(`/posts/${slug}`);
    return response.data;
  } catch (error) {
    console.error("Post tidak ditemukan atau error:", error);
    notFound();
  }
}

async function PublicPostPage({ params }: { params: { slug: string } }) {
  const post = await getPublicPost(params.slug);

  // Tampilan sederhana untuk post publik
  return (
    <article className="container mx-auto max-w-4xl py-12">
      <h1 className="text-4xl font-extrabold mb-4">{post.title}</h1>

      <div className="text-sm text-gray-500 mb-6">
        <span>
          Ditulis oleh {post.author} pada{" "}
          {new Date(post.published_at).toLocaleDateString()}
        </span>
        <div className="mt-2 space-x-2">
          {post.categories?.map((cat, index) => (
            <Badge key={index} variant="secondary">
              {cat.name}
            </Badge>
          ))}
        </div>
      </div>

      {post.featured_image && (
        // Gunakan komponen Image Next.js untuk optimasi
        <img
          src={post.featured_image}
          alt={post.title}
          className="w-full h-80 object-cover rounded-lg mb-8"
        />
      )}

      {/* Konten Artikel */}
      <div
        className="prose prose-lg max-w-none dark:prose-invert"
        // Render HTML yang dihasilkan oleh Quill editor
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.tags && (
        <div className="mt-10 pt-4 border-t">
          <span className="font-semibold mr-2">Tags:</span>
          {post.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="mr-2">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </article>
  );
}

export default DashboardLayout(PublicPostPage);
