// pages/blog/index.tsx
import { Post, Category } from "@/lib/types";
import Link from "next/link";
import { Search, BookOpen, Clock, User, Crosshair } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import Head from "next/head";
import LandingLayout from "@/components/layout/Landing";

interface BlogPageProps {
  initialPosts: Post[];
  categories: Category[];
}

// ---------------------------------------------------------------------------
// Helpers: turn a post id/slug into a stable "map sheet" coordinate + number.
// Indonesia's bounding box is roughly 6°N to 11°S, 95°E to 141°E — every
// article gets pinned somewhere inside it, deterministically, so the same
// post always carries the same reference.
// ---------------------------------------------------------------------------
function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function sheetReference(id: string) {
  const hash = hashString(id);
  const lat = ((hash % 1700) / 100).toFixed(2); // 0.00 - 17.00 -> displayed as S
  const lng = (95 + ((hash >> 3) % 4600) / 100).toFixed(2); // 95.00 - 140.99
  const sheetNo = 100 + (hash % 899);
  return { lat, lng, sheetNo };
}

// Faint topographic contour lines used as ambient texture. Purely decorative,
// so it's hidden from assistive tech.
function ContourLines({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 400"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-20 60 C 150 20, 250 100, 400 60 S 650 20, 820 70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.18"
      />
      <path
        d="M-20 110 C 160 70, 260 150, 410 110 S 660 70, 820 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.15"
      />
      <path
        d="M-20 160 C 170 120, 270 200, 420 160 S 670 120, 820 170"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.12"
      />
      <path
        d="M-20 210 C 180 170, 280 250, 430 210 S 680 170, 820 220"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.1"
      />
      <path
        d="M-20 260 C 190 220, 290 300, 440 260 S 690 220, 820 270"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.08"
      />
      <path
        d="M-20 310 C 200 270, 300 350, 450 310 S 700 270, 820 320"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.06"
      />
    </svg>
  );
}

function CrosshairTicks() {
  return (
    <>
      <span
        className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#2F6B45]/50"
        aria-hidden="true"
      />
      <span
        className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#2F6B45]/50"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#2F6B45]/50"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#2F6B45]/50"
        aria-hidden="true"
      />
    </>
  );
}

function TileCard({ post }: { post: Post }) {
  const { lat, lng, sheetNo } = useMemo(
    () => sheetReference(String(post.id)),
    [post.id]
  );

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative block bg-[#FBF9F2] border border-[#D9D2BC] hover:border-[#2F6B45] transition-colors duration-200"
    >
      <CrosshairTicks />

      {/* Image / plate area */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0F1B14]">
        {post.featured_image ? (
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#6FAE85]/40">
            <BookOpen className="h-10 w-10" strokeWidth={1} />
          </div>
        )}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-3 py-2 text-[10px] font-mono tracking-wider text-[#F1EDE0]/90 bg-gradient-to-b from-black/50 to-transparent">
          <span>SHEET {String(sheetNo).padStart(3, "0")}</span>
          <span>{post.category_name?.toUpperCase() ?? "UMUM"}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="font-mono text-[11px] tracking-wider text-[#2F6B45] mb-3">
          {lat}°S&nbsp;&nbsp;{lng}°E
        </p>
        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-[#14201A] leading-snug mb-2 group-hover:text-[#2F6B45] transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-[#5B6158] leading-relaxed mb-5 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-[11px] font-mono text-[#8A8875] pt-4 border-t border-dashed border-[#D9D2BC]">
          <span className="flex items-center gap-1.5">
            <User className="h-3 w-3" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3 w-3" /> {post.reading_time} MIN
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPage({ initialPosts, categories }: BlogPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [coord, setCoord] = useState({ lat: 7.8, lng: 110.36 });

  const filteredPosts = initialPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory
      ? post.category_name === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  const handleCategoryFilter = (categoryId: string) => {
    setSelectedCategory(categoryId === selectedCategory ? "" : categoryId);
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCoord({
      lat: 6 - py * 17, // 6°N down to -11°S
      lng: 95 + px * 46, // 95°E to 141°E
    });
  };

  return (
    <>
      <Head>
        <title>Blog &amp; Edukasi - Global Inti Sekawan</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="bg-[#F1EDE0] min-h-screen font-['Inter'] [background-image:radial-gradient(#00000009_1px,transparent_1px)] [background-size:22px_22px]">
        {/* HERO */}
        <header
          onMouseMove={handleHeroMouseMove}
          className="relative bg-[#0F1B14] pt-28 pb-24 overflow-hidden cursor-crosshair"
        >
          <ContourLines className="absolute inset-0 w-full h-full text-[#6FAE85]" />

          {/* Map-sheet border ticks along the top edge */}
          <div className="absolute top-0 left-0 right-0 hidden md:flex justify-between px-6 pt-3 text-[10px] font-mono text-[#6FAE85]/40">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i}>{95 + i * 6}°E</span>
            ))}
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col items-center text-center">
              <span className="font-mono text-[#6FAE85] tracking-[0.3em] uppercase text-xs mb-5 border border-[#6FAE85]/30 rounded-full px-4 py-1.5">
                Knowledge Base
              </span>
              <h1 className="font-['Space_Grotesk'] text-4xl md:text-6xl font-bold text-[#F1EDE0] mb-6 tracking-tight">
                Wawasan <span className="text-[#6FAE85]">GIS</span> &amp;
                Pemetaan
              </h1>
              <p className="max-w-xl text-[#B7C2B9] text-base md:text-lg">
                Catatan lapangan, teknik, dan referensi seputar sistem informasi
                geografis, disusun seperti peta yang presisi, berlapis, dan mudah
                dibaca.
              </p>
            </div>
          </div>

          {/* Live coordinate readout, like a GIS viewer's status bar */}
          <div className="absolute bottom-4 right-4 z-10 hidden md:flex items-center gap-2 font-mono text-[11px] text-[#6FAE85] bg-black/30 border border-[#6FAE85]/25 rounded px-3 py-1.5 backdrop-blur-sm">
            <Crosshair className="h-3 w-3" />
            {Math.abs(coord.lat).toFixed(4)}°{coord.lat >= 0 ? "N" : "S"}{" "}
            {coord.lng.toFixed(4)}°E
          </div>
        </header>

        <div className="container mx-auto px-4 relative z-20">
          {/* SEARCH & FILTER — styled as a map legend / layer panel */}
          <div className="-mt-10 bg-[#FBF9F2] border border-[#D9D2BC] shadow-xl p-6 md:p-8 mb-16 relative">
            <CrosshairTicks />
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                  <Search className="h-4 w-4 text-[#8A8875]" />
                </div>
                <Input
                  placeholder="Cari artikel..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="!pl-11 py-6 rounded-none bg-transparent border-[#D9D2BC] font-mono text-sm placeholder:text-[#8A8875] focus-visible:ring-[#2F6B45]"
                />
              </div>

              <div className="lg:col-span-2 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] tracking-widest text-[#8A8875] uppercase mr-1">
                  Layer:
                </span>
                <button
                  onClick={() => handleCategoryFilter("")}
                  className={`px-3.5 py-1.5 text-xs font-mono tracking-wide uppercase border transition-colors ${
                    !selectedCategory
                      ? "bg-[#2F6B45] text-white border-[#2F6B45]"
                      : "bg-transparent text-[#5B6158] border-[#D9D2BC] hover:border-[#2F6B45]"
                  }`}
                >
                  Semua
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryFilter(cat.id.toString())}
                    className={`px-3.5 py-1.5 text-xs font-mono tracking-wide uppercase border transition-colors ${
                      selectedCategory === cat.id.toString()
                        ? "bg-[#2F6B45] text-white border-[#2F6B45]"
                        : "bg-transparent text-[#5B6158] border-[#D9D2BC] hover:border-[#2F6B45]"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="pb-24">
            <div className="flex items-center justify-between mb-10 border-b border-[#D9D2BC] pb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#0F1B14]">
                  <BookOpen
                    className="h-5 w-5 text-[#6FAE85]"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#14201A] uppercase tracking-tight">
                    {searchTerm ? `Hasil: ${searchTerm}` : "Artikel Terbaru"}
                  </h2>
                  <p className="text-sm font-mono text-[#8A8875]">
                    {filteredPosts.length} artikel ditemukan
                  </p>
                </div>
              </div>
            </div>

            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <TileCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="relative text-center py-24 bg-[#FBF9F2] border border-dashed border-[#D9D2BC]">
                <Crosshair
                  className="h-8 w-8 text-[#8A8875] mx-auto mb-4"
                  strokeWidth={1}
                />
                <p className="font-mono text-xs tracking-widest text-[#8A8875] uppercase mb-2">
                  No Coordinates Found
                </p>
                <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#14201A] mb-2">
                  Tidak Ada Artikel
                </h3>
                <p className="text-[#5B6158] mb-6">
                  Coba cari kata kunci lain atau pilih kategori lain.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("");
                  }}
                  className="rounded-none border-[#2F6B45] text-[#2F6B45] hover:bg-[#2F6B45] hover:text-white font-mono text-xs uppercase tracking-wider"
                >
                  Reset Filter
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

BlogPage.getLayout = function getLayout(page: React.ReactElement) {
  return <LandingLayout>{page}</LandingLayout>;
};

export async function getStaticProps({ locale }: any) {
  const fs = require("fs");
  const path = require("path");
  const matter = require("gray-matter");
  const { serverSideTranslations } = require("next-i18next/serverSideTranslations");

  const postsDirectory = path.join(process.cwd(), "posts");
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory);
  }

  const filenames = fs.readdirSync(postsDirectory);
  const posts = filenames
    .filter((filename: string) => filename.endsWith(".md"))
    .map((filename: string) => {
      const filePath = path.join(postsDirectory, filename);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data } = matter(fileContents);
      const slug = filename.replace(/\.md$/, "");

      return {
        id: slug,
        slug,
        title: data.title || "",
        excerpt: data.excerpt || "",
        category_name: data.category || "Umum",
        categories: [
          { id: data.category || "Umum", name: data.category || "Umum" },
        ],
        featured_image: data.image || null,
        author: data.author || "global inti sekawan",
        created_at: data.date || "",
        published_at: data.date || "",
        reading_time: Math.max(
          1,
          Math.ceil(fileContents.split(/\s+/).length / 200)
        ),
        status: "published",
      };
    });

  // Sort posts by date descending
  posts.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  // Collect unique categories
  const categoriesMap = new Map();
  posts.forEach((post) => {
    const cat = post.category_name;
    if (cat && !categoriesMap.has(cat)) {
      categoriesMap.set(cat, { id: cat, name: cat });
    }
  });
  const categories = Array.from(categoriesMap.values());

  return {
    props: {
      initialPosts: posts,
      categories,
      ...(await serverSideTranslations(locale || "id", ["common"])),
    },
  };
}
