<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Str;

class PostCategory extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'description',
    ];

    /**
     * Nama tabel disesuaikan dengan migrasi 'post_categories'
     */
    protected $table = 'post_categories';

    /**
     * Relasi many-to-many dengan Post.
     */
    public function posts(): BelongsToMany
    {
        // Menggunakan pivot table 'post_category_post'
        return $this->belongsToMany(Post::class, 'post_category_post', 'category_id', 'post_id');
    }

    /**
     * Mutator untuk memastikan slug dibuat secara otomatis.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($category) {
            if (empty($category->slug)) {
                $category->slug = Str::slug($category->name);
            }
        });
        
        static::updating(function ($category) {
            // Perbarui slug hanya jika nama (name) berubah dan slug belum diset
            if ($category->isDirty('name') && empty($category->slug)) {
                $category->slug = Str::slug($category->name);
            }
        });
    }
}