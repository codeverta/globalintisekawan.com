<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\PostImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class PostImageController extends Controller
{
    /**
     * Simpan gambar baru (CREATE).
     * Rute: /api/v1/images/upload (POST)
     * Digunakan untuk mengunggah gambar dari editor, sebelum post disimpan.
     */
    public function store(Request $request)
    {
        // 1. Validasi
        $request->validate([
            'image' => ['required', 'image', 'max:5120'], // Max 5MB
            'alt_text' => ['nullable', 'string', 'max:255'],
        ]);

        try {
            // 2. Simpan file ke storage (misalnya, di 'public/post-uploads')
            $path = $request->file('image')->store('post-uploads', 'public');

            // 3. Buat entri di database
            $postImage = PostImage::create([
                // Asumsi user sudah login
                'user_id' => Auth::id() ?? 1, // Ganti dengan logika user ID yang sebenarnya
                'file_path' => Storage::url($path), // Simpan URL publik
                'alt_text' => $request->input('alt_text') ?? pathinfo($request->file('image')->getClientOriginalName(), PATHINFO_FILENAME),
                'mime_type' => $request->file('image')->getMimeType(),
                'post_id' => null, // post_id null karena belum terikat dengan post
            ]);

            return response()->json([
                'message' => 'Gambar berhasil diunggah',
                'image_data' => $postImage,
                'url' => $postImage->file_path // URL yang bisa digunakan di editor
            ], 201);
        } catch (\Exception $e) {
            // Hapus file jika gagal menyimpan ke DB
            if (isset($path)) {
                Storage::disk('public')->delete($path);
            }
            return response()->json([
                'message' => 'Gagal mengunggah gambar',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Metode lain (e.g., destroy) bisa ditambahkan untuk menghapus gambar yang tidak terpakai
}