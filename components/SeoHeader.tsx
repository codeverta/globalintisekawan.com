// components/SeoHeader.tsx
import Head from "next/head";

interface SeoProps {
  title: string;
  description: string;
  slug: string; // The canonical URL path
  imageUrl?: string; // For social sharing (OpenGraph)
  tags?: string[];
}

const SeoHeader: React.FC<SeoProps> = ({
  title,
  description,
  slug,
  imageUrl,
  tags,
}) => {
  const fullUrl = `https://globalintisekawan.com/blog/${slug}`;
  const defaultImage = "https://globalintisekawan.com/og-image.jpg";

  return (
    <Head>
      {/* Primary SEO Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />
      {tags && <meta name="keywords" content={tags.join(", ")} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl || defaultImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={imageUrl || defaultImage} />

      {/* Additional Meta (e.g., robots, author) */}
      <meta name="author" content="Global Inti Sekawan" />
      {/* You can add your Google/Bing verification tags here too */}
    </Head>
  );
};

export default SeoHeader;
