// components/custom/post-card.tsx

// import { Post } from "@/lib/types";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Tag } from "lucide-react";

interface PostCardProps {
  post: any;
}

export default function PostCard({ post }: PostCardProps) {
  const getImageUrl = (image: string | null, slug: string) => {
    if (!image) return `https://picsum.photos/seed/${slug}/1200/630`;
    if (image.startsWith("/blog/")) return image;
    return (process.env.NEXT_PUBLIC_BASE || "") + image;
  };

  // Format tanggal (contoh: 10 Okt 2025)
  const formattedDate = new Date(
    post.published_at || post.created_at
  ).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block h-full transition-transform duration-300 hover:scale-[1.02]"
    >
      <Card className="overflow-hidden h-full flex flex-col">
        {/* Gambar Unggulan */}
        <div className="w-full h-48 bg-gray-100 dark:bg-gray-700">
          <img
            src={getImageUrl(post.featured_image, post.slug)}
            alt={`Gambar untuk ${post.title}`}
            className="w-full h-full object-cover"
          />
        </div>

        <CardHeader className="pb-2 flex-grow">
          {/* Kategori dan Info */}
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{formattedDate}</span>
            </span>
            <Badge variant="secondary" className="px-2 py-0.5">
              {post.categories?.[0]?.name || "Umum"}
            </Badge>
          </div>

          <CardTitle className="text-xl font-bold leading-snug hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-2 flex-grow">
          <CardDescription className="text-gray-600 dark:text-gray-400 line-clamp-3">
            {post.excerpt || post.meta_description}
          </CardDescription>
        </CardContent>

        <CardFooter className="pt-4 border-t">
          <div className="flex items-center justify-between w-full text-sm text-gray-500 dark:text-gray-400">
            <span>Oleh: {post.author}</span>
            <span>{post.reading_time} min baca</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
