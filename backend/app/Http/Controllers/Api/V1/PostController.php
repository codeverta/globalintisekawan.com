<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PostController extends Controller
{
    private function storeFeaturedImage(Request $request): ?string
    {
        if (!$request->hasFile('featured_image')) {
            return null;
        }

        $path = $request->file('featured_image')->store('post-covers', 'public');

        return Storage::url($path);
    }

    private function deleteFeaturedImage(?string $imageUrl): void
    {
        if (!$imageUrl || !Str::startsWith($imageUrl, '/storage/')) {
            return;
        }

        $path = Str::after($imageUrl, '/storage/');
        Storage::disk('public')->delete($path);
    }

    /**
     * Tampilkan daftar post (PUBLIK & DI-CACHE).
     * Rute: GET /api/v1/posts
     */
    public function index(Request $request)
    {
        // 2. Buat cache key unik berdasarkan query (penting untuk pagination)
        $queryParams = http_build_query($request->query());
        $cacheKey = "posts.index.{$queryParams}";
        $cacheTags = ['posts'];
        $cacheDuration = now()->addMinutes(60); // Cache selama 1 jam

        // 3. Gunakan Cache::tags()->remember()
        $posts = Cache::tags($cacheTags)->remember($cacheKey, $cacheDuration, function () use ($request) {
            // Blok ini hanya berjalan jika data TIDAK ADA di cache
            return Post::with('categories')
                ->orderBy('id', 'desc')
                ->paginate($request->get('limit', 15));
        });

        return response()->json($posts);
    }

    /**
     * Tampilkan post tunggal (PUBLIK & DI-CACHE).
     * Rute: GET /api/v1/posts/{slug}
     */
    public function show($slug)
    {
        // 4. Kita harus jalankan increment di luar cache
        // Ini adalah trade-off: query view count berjalan setiap saat,
        // tapi query utama (post data) di-cache.
        Post::where('slug', $slug)->increment('views');

        $cacheKey = "posts.slug.{$slug}";
        $cacheTags = ['posts'];
        $cacheDuration = now()->addMinutes(60); // Cache selama 1 jam

        // 5. Ambil data post dari cache
        $post = Cache::tags($cacheTags)->remember($cacheKey, $cacheDuration, function () use ($slug) {
            // Blok ini hanya berjalan jika data TIDAK ADA di cache
            return Post::where('slug', $slug)
                ->with('categories', 'images')
                ->firstOrFail();
        });

        // Catatan: $post->views mungkin tidak menampilkan +1 dari increment di atas
        // jika datanya berasal dari cache. Ini normal untuk performa.
        return response()->json($post);
    }

    /**
     * Simpan post baru (CREATE).
     * Rute: POST /api/v1/posts
     */
    public function store(StorePostRequest $request)
    {
        DB::beginTransaction();
        try {
            $data = $request->validated();
            $categoryIds = $data['category_ids'] ?? [];
            unset($data['category_ids']);

            if ($coverUrl = $this->storeFeaturedImage($request)) {
                $data['featured_image'] = $coverUrl;
            }

            $post = Post::create($data);
            $post->categories()->sync($categoryIds);

            DB::commit();

            // 6. HAPUS SEMUA CACHE DENGAN TAG 'posts'
            Cache::tags(['posts'])->flush();

            return response()->json([
                'message' => 'Post berhasil dibuat',
                'post' => $post
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Gagal membuat post.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Tampilkan post tunggal (digunakan untuk CRUD Admin).
     * Rute: GET /api/v1/posts/{post}
     * Catatan: Metode ini BUKAN untuk publik dan tidak perlu di-cache.
     */
    public function edit(Post $post)
    {
        $post->load('categories', 'images');
        return response()->json($post);
    }


    /**
     * Update post yang ada (UPDATE).
     * Rute: PUT/PATCH /api/v1/posts/{post}
     */
    public function update(UpdatePostRequest $request, Post $post)
    {
        DB::beginTransaction();
        try {
            $data = $request->validated();
            $categoryIds = $data['category_ids'] ?? null;
            unset($data['category_ids']);

            if ($coverUrl = $this->storeFeaturedImage($request)) {
                $this->deleteFeaturedImage($post->featured_image);
                $data['featured_image'] = $coverUrl;
            }

            $post->update($data);

            if (!is_null($categoryIds)) {
                $post->categories()->sync($categoryIds);
            }

            DB::commit();

            // 7. HAPUS SEMUA CACHE DENGAN TAG 'posts'
            Cache::tags(['posts'])->flush();

            return response()->json([
                'message' => 'Post berhasil diperbarui',
                'post' => $post->load('categories')
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Gagal memperbarui post.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Hapus post (DELETE).
     * Rute: DELETE /api/v1/posts/{post}
     */
    public function destroy(Post $post)
    {
        $post->delete();

        // 8. HAPUS SEMUA CACHE DENGAN TAG 'posts'
        Cache::tags(['posts'])->flush();

        return response()->json(['message' => 'Post berhasil dihapus (soft delete).'], 204);
    }
}
