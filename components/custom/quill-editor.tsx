"use client";

import "react-quill-new/dist/quill.snow.css";
import React, { useCallback, useMemo, useRef, RefObject } from "react";
import dynamic from "next/dynamic";
import { type Range } from "react-quill-new";
import { type ReactQuillProps } from "react-quill-new";
import api from "@/utils/api";
import { toast } from "sonner";

// Tipe kustom untuk ref Quill, menggabungkan metode yang dibutuhkan
interface QuillRefInstance {
  getEditor: () => {
    getSelection: () => Range | null;
    insertEmbed: (index: number, type: string, value: string) => void;
    getLength: () => number;
  };
}

// 1. Dynamic import yang dimodifikasi untuk menangani ref
const ReactQuillComponent = dynamic(
  async () => {
    const { default: RQ } = await import("react-quill-new");

    // Component wrapper yang menerima 'forwardedRef' dan meneruskannya sebagai 'ref' ke RQ
    const Component = ({
      forwardedRef,
      ...props
    }: { forwardedRef: RefObject<QuillRefInstance> } & ReactQuillProps) => (
      // Perhatikan: Menggunakan 'ref' untuk komponen RQ yang sebenarnya
      <RQ ref={forwardedRef} {...props} />
    );

    Component.displayName = "ReactQuillForwarder";
    return Component;
  },
  {
    ssr: false,
    loading: () => <div>Loading editor...</div>,
  }
);

interface QuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

const QuillEditor: React.FC<QuillEditorProps> = ({
  value,
  onChange,
  className,
  placeholder,
}) => {
  // Gunakan tipe kustom QuillRefInstance
  const quillRef = useRef<QuillRefInstance>(null);

  const imageHandler = useCallback(() => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files ? input.files[0] : null;
      if (!file) return;

      const formData = new FormData();
      formData.append("image", file);

      try {
        const response = await api.post("/images/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        // HANYA menggunakan getEditor() yang kini sudah dijamin ada melalui forwardedRef
        let quill = null;
        if (
          quillRef.current &&
          typeof quillRef.current.getEditor === "function"
        ) {
          quill = quillRef.current.getEditor();
        }

        if (quill) {
          const urlRelative = response.data.url;
          // PASTIKAN BASE URL INI BENAR dan dapat diakses publik!
          // Ganti dengan domain server backend Anda
          const baseURL = "http://localhost:8000";
          const urlAbsolute = `${baseURL}${urlRelative}`;

          const range = quill.getSelection();

          if (range) {
            quill.insertEmbed(range.index, "image", urlAbsolute);
          } else {
            const length = quill.getLength();
            quill.insertEmbed(length - 1, "image", urlAbsolute);
          }
          toast.success("Gambar berhasil diunggah dan disisipkan!");
        } else {
          // Error ini seharusnya tidak terjadi lagi dengan solusi forwardedRef
          toast.error("Editor belum siap. Coba lagi dalam beberapa saat.");
          console.error("Quill editor not found:", quillRef.current);
        }
      } catch (error) {
        toast.error("Gagal mengunggah gambar. Cek konsol untuk detail.");
        console.error("Image Upload Error:", error);
      }
    };
  }, []);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [
            { list: "ordered" },
            { list: "bullet" },
            { indent: "-1" },
            { indent: "+1" },
          ],
          ["link", "image"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
      clipboard: {
        matchVisual: false,
      },
    }),
    [imageHandler]
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
  ];

  return (
    <div className={className}>
      <ReactQuillComponent
        // 2. Berikan ref melalui prop 'forwardedRef'
        forwardedRef={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        style={{ height: "350px", marginBottom: "40px" }}
      />
    </div>
  );
};

export default QuillEditor;
