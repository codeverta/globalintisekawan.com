// pages/blog/[slug].tsx

import api from "@/utils/api";
import { Post } from "@/lib/types";
import { GetServerSideProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import {
  Calendar,
  User,
  Clock,
  Tag,
  ChevronRight,
  Home,
  Share2,
  Copy,
  MessageCircle,
  ArrowLeft,
  BookOpen,
  Check,
  ExternalLink,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import PostCard from "@/components/custom/post-card";
import LandingLayout from "@/components/layout/Landing";
import ScrollIndicator from "@/components/ScrollIndicator";
import DisqusThread from "@/components/DisqusThread";
import { RedirectToWhatsApp } from "@/lib/utils";

// --- Tipe Data untuk Props ---
interface PostPageProps {
  post: Post | null;
  relatedPosts: Post[];
}

type TocItem = {
  id: string;
  text: string;
  level: number;
};

const baseUrl = process.env.NEXT_PUBLIC_BASE;
const siteName = "Global Inti Sekawan";

const stripHtml = (value?: string | null) =>
  (value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/(&nbsp;|&#160;|\u00a0)/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();

const truncate = (value: string, max = 155) =>
  value.length > max ? `${value.slice(0, max - 1).trim()}...` : value;

const toAbsoluteUrl = (url?: string | null) => {
  if (!url) return `${baseUrl}/og-image.jpg`;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("/blog/")) return url;
  return `${baseUrl}${url.startsWith("/") ? url : `/${url}`}`;
};

const slugifyHeading = (value: string) =>
  value
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/&[^;]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const extractToc = (html: string): TocItem[] => {
  const headings: TocItem[] = [];
  const usedIds = new Map<string, number>();
  const headingRegex = /<h([2-3])([^>]*)>(.*?)<\/h\1>/gi;
  let match;

  while ((match = headingRegex.exec(html))) {
    const level = Number(match[1]);
    const attrs = match[2] || "";
    const text = stripHtml(match[3]);
    if (!text) continue;

    const existingId = attrs.match(/\sid=["']([^"']+)["']/i)?.[1];
    const baseId =
      existingId || slugifyHeading(text) || `section-${headings.length + 1}`;
    const count = usedIds.get(baseId) || 0;
    usedIds.set(baseId, count + 1);

    headings.push({
      id: count ? `${baseId}-${count + 1}` : baseId,
      text,
      level,
    });
  }

  return headings;
};

const addHeadingIds = (html: string) => {
  const usedIds = new Map<string, number>();

  return html.replace(
    /<h([2-3])([^>]*)>(.*?)<\/h\1>/gi,
    (full, level, attrs, content) => {
      if (/\sid=["'][^"']+["']/i.test(attrs)) return full;

      const baseId =
        slugifyHeading(stripHtml(content)) || `section-${usedIds.size + 1}`;
      const count = usedIds.get(baseId) || 0;
      usedIds.set(baseId, count + 1);
      const id = count ? `${baseId}-${count + 1}` : baseId;

      return `<h${level}${attrs} id="${id}">${content}</h${level}>`;
    }
  );
};

// --- Komponen Breadcrumb ---
const Breadcrumb = ({ post }: { post: Post }) => {
  const breadcrumbItems = [
    { name: "Beranda", href: "/" },
    { name: "Blog", href: "/blog" },
    ...(post.categories && post.categories.length > 0
      ? [
          {
            name: post.categories[0].name,
            href: `/blog?category=${post.categories[0].id}`,
          },
        ]
      : []),
    { name: post.title, href: null },
  ];

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm"
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-1 text-sm text-gray-600">
        {breadcrumbItems.map((item, index) => (
          <li key={index} className="flex min-w-0 items-center">
            {index > 0 && (
              <ChevronRight className="mx-1 h-4 w-4 flex-shrink-0 text-gray-400" />
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="inline-flex min-w-0 items-center hover:text-gold-600 transition-colors"
              >
                {index === 0 ? <Home className="w-4 h-4" /> : item.name}
              </Link>
            ) : (
              <span className="min-w-0 max-w-[42ch] truncate font-medium text-gray-900">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

// --- Komponen Utama Halaman Post ---
export default function PostPage({ post, relatedPosts }: PostPageProps) {
  const [copied, setCopied] = useState(false);

  if (!post) {
    return (
      <div className="container mx-auto min-h-screen px-4 pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold">Post Tidak Ditemukan</h1>
        <p className="mt-4">
          Post yang Anda cari mungkin sudah dihapus atau URL salah.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-block text-primary hover:underline"
        >
          Kembali ke Blog
        </Link>
      </div>
    );
  }

  const rawDate =
    post.published_at || post.created_at || new Date().toISOString();
  const publishedDateObject = new Date(rawDate);
  const publishedDate = publishedDateObject.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const publishedISO = publishedDateObject.toISOString();
  const modifiedISO = post.updated_at
    ? new Date(post.updated_at).toISOString()
    : publishedISO;

  const postUrl = `${baseUrl}/blog/${post.slug}`;
  const imageUrl = toAbsoluteUrl(post.featured_image);
  const metaTitle = truncate(
    post.meta_title || `${post.title} | ${siteName}`,
    62
  );
  const description = truncate(
    stripHtml(
      post.meta_description || post.excerpt || post.content || post.title
    )
  );
  const readingTime =
    post.reading_time ||
    Math.max(1, Math.ceil(stripHtml(post.content).split(/\s+/).length / 200));
  const tags = post.tags || [];
  const categories = post.categories || [];
  const category =
    categories[0]?.name || post.category_name || "Edukasi Perizinan";
  const contentHtml = addHeadingIds(post.content || "");
  const tocItems = extractToc(contentHtml);

  const markAsCopied = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const copyPostUrl = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(postUrl);
      markAsCopied();
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share({
        title: post.title,
        text: description,
        url: postUrl,
      });
      return;
    }

    await copyPostUrl();
  };

  const handleCopy = async () => {
    await copyPostUrl();
  };

  // JSON-LD Schema.org untuk Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || post.meta_description || post.title,
    image: imageUrl,
    datePublished: publishedISO,
    dateModified: modifiedISO,
    author: {
      "@type": "Person",
      name: post.author || "Global Inti Sekawan",
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    articleSection: category,
    keywords: tags.map((tag) => tag.name).join(", "),
    timeRequired: `PT${readingTime}M`,
    inLanguage: "id-ID",
  };

  // JSON-LD untuk Breadcrumb
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
      ...(categories.length > 0
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: categories[0].name,
              item: `${baseUrl}/blog?category=${categories[0].id}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: post.title,
              item: postUrl,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: postUrl,
            },
          ]),
    ],
  };

  // JSON-LD untuk Organization (jika belum ada di level site)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    sameAs: [
      "https://www.facebook.com/globalintisekawan",
      "https://www.instagram.com/globalintisekawan",
      "https://www.linkedin.com/company/globalintisekawan",
    ],
  };

  return (
    <>
      <Head>
        {/* Basic Meta Tags */}
        <title>{metaTitle}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content={tags.map((tag) => tag.name).join(", ")}
        />
        <meta name="author" content={post.author || siteName} />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <link rel="canonical" href={postUrl} />

        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={postUrl} />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={post.title} />
        <meta property="og:locale" content="id_ID" />
        <meta property="article:published_time" content={publishedISO} />
        <meta property="article:modified_time" content={modifiedISO} />
        <meta property="article:author" content={post.author || siteName} />
        {categories.map((cat) => (
          <meta key={cat.id} property="article:section" content={cat.name} />
        ))}
        {tags.map((tag) => (
          <meta key={tag.id} property="article:tag" content={tag.name} />
        ))}

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />
        <meta name="twitter:image:alt" content={post.title} />
        <meta name="twitter:site" content="@globalintisekawan" />
        <meta
          name="twitter:creator"
          content={`@${
            post.author?.toLowerCase().replace(/\s/g, "") || "globalintisekawan"
          }`}
        />

        {/* Additional SEO Meta Tags */}
        <meta name="language" content="Indonesian" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <meta name="distribution" content="global" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </Head>

      <ScrollIndicator />

      <article className="bg-white">
        <div className="container mx-auto max-w-6xl px-4 pt-28 pb-8 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Breadcrumb post={post} />

          {/* --- Header Post --- */}
          <header className="mb-10 border-b border-gray-200 pb-10 text-center">
            {/* Kategori Utama */}
            <div className="mb-5 flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <Badge
                  key={c.id}
                  variant="default"
                  className="bg-gold-500 text-navy-900 hover:bg-gold-600"
                >
                  <Link href={`/blog?category=${c.id}`}>{c.name}</Link>
                </Badge>
              ))}
            </div>

            {/* Judul Utama */}
            <h1 className="mx-auto mb-6 max-w-4xl break-words text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            {description && (
              <p className="mx-auto mb-7 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
                {description}
              </p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{post.author || siteName}</span>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <time dateTime={publishedISO}>{publishedDate}</time>
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{readingTime} menit baca</span>
              </span>
            </div>
          </header>

          {/* --- Gambar Unggulan --- */}
          <figure className="mb-10 overflow-hidden rounded-lg border border-gray-200 bg-gray-100 shadow-sm">
            <img
              src={imageUrl}
              alt={post.title}
              className="aspect-[1200/630] w-full object-cover"
              loading="eager"
              width={1200}
              height={630}
            />
          </figure>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="min-w-0">
              {/* --- Konten Post --- */}
              <div
                className="blog-content prose prose-lg max-w-none break-words prose-headings:scroll-mt-28 prose-headings:text-navy-900 prose-a:text-gold-700 prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-gray-200 prose-table:text-sm"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              <div className="mt-12 rounded-lg border border-gold-500/30 bg-gold-50 p-6">
                <p className="text-sm font-bold uppercase tracking-widest text-gold-700">
                  Butuh bantuan pemetaan?
                </p>
                <h2 className="mt-2 text-2xl font-bold text-navy-900">
                  Konsultasikan kebutuhan GIS, survei, atau kajian lingkungan
                  Anda.
                </h2>
                <p className="mt-3 text-gray-700">
                  Tim Global Inti Sekawan siap membantu kebutuhan data spasial,
                  UAV mapping, survei topografi, dan kajian lingkungan.
                </p>
                <Button
                  asChild
                  className="mt-5 bg-navy-900 text-gold-400 hover:bg-navy-800"
                >
                  <Link
                    href={RedirectToWhatsApp.getLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={RedirectToWhatsApp.trackConversion}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Konsultasi via WhatsApp
                  </Link>
                </Button>
              </div>

              {/* --- Tag Post --- */}
              <div className="mt-12 border-t border-gray-200 pt-6">
                <h3 className="mb-3 flex items-center text-xl font-semibold text-navy-900">
                  <Tag className="mr-2 h-5 w-5" /> Tagar
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tags.length > 0 ? (
                    tags.map((tag) => (
                      <Link key={tag.id} href={`/blog?tag=${tag.slug}`}>
                        <Badge
                          variant="outline"
                          className="text-base hover:bg-gray-100"
                        >
                          #{tag.name}
                        </Badge>
                      </Link>
                    ))
                  ) : (
                    <p className="text-gray-500">Tidak ada tag.</p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6">
                <Link
                  href="/blog"
                  className="inline-flex items-center text-sm font-semibold text-navy-900 hover:text-gold-700"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Kembali ke Blog
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleShare}
                  className="border-gray-300"
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  {copied ? "Link disalin" : "Bagikan artikel"}
                </Button>
              </div>

              {/* Disqus Comments */}
              <div className="mt-12 border-t border-gray-200 pt-6">
                <DisqusThread
                  url={postUrl}
                  identifier={post.slug}
                  title={post.title}
                />
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {tocItems.length > 0 && (
                <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                  <h2 className="mb-4 flex items-center text-sm font-bold uppercase tracking-widest text-navy-900">
                    <BookOpen className="mr-2 h-4 w-4 text-gold-600" />
                    Daftar Isi
                  </h2>
                  <nav className="space-y-2 text-sm">
                    {tocItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`block break-words text-gray-600 hover:text-gold-700 ${
                          item.level === 3 ? "pl-4" : ""
                        }`}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-navy-900">
                  Bagikan
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleShare}
                    className="justify-center"
                    aria-label="Bagikan artikel"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCopy}
                    className="justify-center"
                    aria-label="Salin link artikel"
                  >
                    {copied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <Link
                  href={RedirectToWhatsApp.getLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={RedirectToWhatsApp.trackConversion}
                  className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  WhatsApp
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* --- Bagian Post Terkait --- */}
      {relatedPosts.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-10 text-navy-900">
              Bacaan Lainnya
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((rPost) => (
                <PostCard key={rPost.id} post={rPost} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

PostPage.getLayout = (page: React.ReactNode) => (
  <LandingLayout>{page}</LandingLayout>
);

// --- Fungsi Pengambilan Data (Server-Side) ---
export async function getStaticPaths() {
  const fs = require("fs");
  const path = require("path");
  const postsDirectory = path.join(process.cwd(), "posts");

  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory);
  }

  const filenames = fs.readdirSync(postsDirectory);
  const paths = filenames
    .filter((filename: string) => filename.endsWith(".md"))
    .map((filename: string) => ({
      params: { slug: filename.replace(/\.md$/, "") },
    }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params, locale }: any) {
  const fs = require("fs");
  const path = require("path");
  const matter = require("gray-matter");
  const { marked } = require("marked");
  const { serverSideTranslations } = require("next-i18next/serverSideTranslations");

  const postsDirectory = path.join(process.cwd(), "posts");
  const filePath = path.join(postsDirectory, `${params.slug}.md`);

  if (!fs.existsSync(filePath)) {
    return { notFound: true };
  }

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const htmlContent = marked.parse(content || "");

  const post = {
    id: params.slug,
    slug: params.slug,
    title: data.title || "",
    content: htmlContent,
    excerpt: data.excerpt || "",
    category_name: data.category || "Umum",
    categories: [{ id: data.category || "Umum", name: data.category || "Umum" }],
    featured_image: data.image || null,
    author: data.author || "global inti sekawan",
    created_at: data.date || "",
    published_at: data.date || "",
    reading_time: Math.max(1, Math.ceil(content.split(/\s+/).length / 200)),
    status: "published",
  };

  // Fetch related posts
  const filenames = fs.readdirSync(postsDirectory);
  const relatedPosts = filenames
    .filter((filename: string) => filename.endsWith(".md") && filename !== `${params.slug}.md`)
    .slice(0, 3)
    .map((filename: string) => {
      const rPath = path.join(postsDirectory, filename);
      const rContents = fs.readFileSync(rPath, "utf8");
      const rMatter = matter(rContents);
      const rSlug = filename.replace(/\.md$/, "");
      return {
        id: rSlug,
        slug: rSlug,
        title: rMatter.data.title || "",
        excerpt: rMatter.data.excerpt || "",
        category_name: rMatter.data.category || "Umum",
        categories: [{ id: rMatter.data.category || "Umum", name: rMatter.data.category || "Umum" }],
        featured_image: rMatter.data.image || null,
        author: rMatter.data.author || "global inti sekawan",
        created_at: rMatter.data.date || "",
        published_at: rMatter.data.date || "",
        reading_time: Math.max(1, Math.ceil(rMatter.content.split(/\s+/).length / 200)),
      };
    });

  return {
    props: {
      post,
      relatedPosts,
      ...(await serverSideTranslations(locale || "id", ["common"])),
    },
  };
}
