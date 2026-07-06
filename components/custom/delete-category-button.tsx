// @/components/custom/delete-category-button.tsx

"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/router";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";

interface DeleteCategoryButtonProps {
  categoryId: number;
  categoryName: string;
}

const DeleteCategoryButton: React.FC<DeleteCategoryButtonProps> = ({
  categoryId,
  categoryName,
}) => {
  const [isDeleting, setIsDeleting] = React.useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("auth_token="))
        ?.split("=")[1];

      if (!token) {
        toast.error("Sesi berakhir. Silakan login kembali.");
        router.push("/login");
        return;
      }

      await api.delete(`/categories/${categoryId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(`Kategori "${categoryName}" berhasil dihapus.`);
      // Refresh halaman atau data setelah berhasil hapus
      router.replace(router.asPath);
    } catch (error: any) {
      console.error("Gagal menghapus kategori:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Terjadi kesalahan saat menghapus kategori.";
      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="icon"
          className={cn(
            buttonVariants({ variant: "destructive", size: "icon" })
          )}
          disabled={isDeleting}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
          <AlertDialogDescription>
            Tindakan ini tidak dapat dibatalkan. Ini akan menghapus kategori{" "}
            <span className="font-semibold text-primary">"{categoryName}"</span>{" "}
            secara permanen.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className={cn(buttonVariants({ variant: "destructive" }))}
          >
            {isDeleting ? "Menghapus..." : "Ya, Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteCategoryButton;
