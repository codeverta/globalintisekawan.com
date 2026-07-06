import api from "@/utils/api";
import { toast } from "sonner";
// import { redirect } from "next/navigation"; // Hapus dari Pages Router
import { UpdatePostHandler } from "@/components/custom/update-handler"; // Klien komponen
import { GetServerSideProps, NextPage } from "next"; // Impor untuk Pages Router
import DashboardLayout from "@/components/layout/Dashboard";

// Tipe data kategori
interface Category {
  id: number;
  name: string;
}

// Tipe data untuk prop halaman
interface EditPostPageProps {
  post: any;
  categories: Category[];
}

// Fungsi pengambilan data post dan kategori menggunakan getServerSideProps (SSR)
export const getServerSideProps: GetServerSideProps<
  EditPostPageProps
> = async ({ params }) => {
  const slug = params?.slug as string;

  if (!slug) {
    // Jika slug tidak ada, redirect ke /posts
    return {
      redirect: {
        destination: "/admin/blog",
        permanent: false,
      },
    };
  }

  try {
    // Ambil data post untuk diedit
    const postResponse = await api.get(`/posts/${slug}`);

    // Ambil data kategori
    const categoryResponse = await api.get("/categories");

    const postData = postResponse.data.post || postResponse.data; // Sesuaikan dengan respons Laravel
    const categoriesData = categoryResponse.data.data || categoryResponse.data;

    return {
      props: {
        post: postData,
        categories: categoriesData,
      },
    };
  } catch (error: any) {
    console.error(
      "Gagal mengambil data:",
      error.response?.data || error.message
    );
    // Jika post tidak ditemukan atau error, redirect
    return {
      redirect: {
        destination: "/admin/blog",
        permanent: false,
      },
    };
  }
};

// Komponen halaman utama (tidak lagi async)
const EditPostPage: NextPage<EditPostPageProps> = ({ post, categories }) => {
  if (!post || !categories) {
    // Ini seharusnya sudah di-handle oleh getServerSideProps,
    // tapi sebagai fallback
    return <div>Loading atau terjadi kesalahan...</div>;
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 border-b pb-2">
        Edit Post: {post.title}
      </h1>
      {/* Menggunakan komponen klien terpisah untuk handling submit */}
      <UpdatePostHandler initialData={post} categories={categories} />
    </div>
  );
};

export default DashboardLayout(EditPostPage);
