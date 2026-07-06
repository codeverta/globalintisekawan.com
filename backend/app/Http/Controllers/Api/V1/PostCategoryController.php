<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\PostCategory;
use App\Http\Requests\StorePostCategoryRequest;
use App\Http\Requests\UpdatePostCategoryRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PostCategoryController extends Controller
{
    /**
     * Tampilkan daftar semua kategori (READ - Index).
     * Rute: /api/v1/categories (GET)
     */
    public function index(Request $request)
    {
        $categories = PostCategory::orderBy('name')
            // Hitung jumlah post di setiap kategori (opsional tapi bagus)
            ->withCount('posts')
            ->paginate($request->get('limit', 20));

        // Mengembalikan data dalam format array 'data' jika menggunakan pagination
        return response()->json($categories); 
    }

    /**
     * Simpan kategori baru (CREATE - Store).
     * Rute: /api/v1/categories (POST)
     */
    public function store(StorePostCategoryRequest $request)
    {
        $data = $request->validated();
        
        // Pastikan slug dibuat jika tidak disediakan
        if (empty($data['slug']) && isset($data['name'])) {
            $data['slug'] = Str::slug($data['name']);
        }
        
        $category = PostCategory::create($data);

        return response()->json([
            'message' => 'Kategori berhasil dibuat.',
            'category' => $category,
        ], 201); // 201 Created
    }

    /**
     * Tampilkan kategori tunggal (READ - Show).
     * Rute: /api/v1/categories/{category} (GET)
     */
    public function show(PostCategory $category)
    {
        // Sertakan jumlah post dan deskripsi relasi post
        $category->loadCount('posts');
        
        return response()->json($category);
    }

    /**
     * Perbarui kategori yang ada (UPDATE - Update).
     * Rute: /api/v1/categories/{category} (PUT/PATCH)
     */
    public function update(UpdatePostCategoryRequest $request, PostCategory $category)
    {
        $data = $request->validated();
        
        // Pastikan slug dibuat jika nama diubah dan slug di request kosong/tidak ada
        if ($request->has('name') && empty($request->input('slug'))) {
            $data['slug'] = Str::slug($request->input('name'));
        }

        $category->update($data);

        return response()->json([
            'message' => 'Kategori berhasil diperbarui.',
            'category' => $category,
        ]);
    }

    /**
     * Hapus kategori (DELETE - Destroy).
     * Rute: /api/v1/categories/{category} (DELETE)
     */
    public function destroy(PostCategory $category)
    {
        // Laravel akan secara otomatis menghapus relasi di pivot table
        // berkat 'onDelete('cascade')' di migrasi pivot table.
        $category->delete(); 

        return response()->json(['message' => 'Kategori berhasil dihapus.'], 204); // 204 No Content
    }
}