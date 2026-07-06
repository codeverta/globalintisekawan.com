"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import api from "@/utils/api";
import { toast } from "sonner";

interface DeletePostButtonProps {
  postId: number;
  postTitle: string;
}

const DeletePostButton: React.FC<DeletePostButtonProps> = ({
  postId,
  postTitle,
}) => {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // State untuk mengontrol dialog

  const handleDelete = async () => {
    setIsDeleting(true);
    setIsOpen(false); // Tutup dialog sebelum proses

    try {
      // Panggil API DELETE untuk soft delete
      await api.delete(`/posts/${postId}`);

      toast.success(`Post "${postTitle}" berhasil dihapus.`);

      // Refresh rute saat ini untuk memperbarui daftar post
      router.refresh();
    } catch (error: any) {
      console.error("Gagal menghapus post:", error);
      const message =
        error.response?.data?.message || "Gagal menghapus post. Coba lagi.";
      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="icon" disabled={isDeleting}>
          {isDeleting ? "..." : <Trash2 className="h-4 w-4" />}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Anda yakin ingin menghapus post ini?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Tindakan ini akan menghapus post **"{postTitle}"** secara *soft
            delete*. Anda dapat mengembalikannya dari database, tetapi tidak
            akan terlihat di daftar ini.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-red-600 text-white hover:bg-red-700"
            disabled={isDeleting}
          >
            {isDeleting ? "Menghapus..." : "Ya, Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeletePostButton;
