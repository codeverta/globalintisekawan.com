<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('post_category_post', function (Blueprint $table) {
            $table->id();
            // Kunci asing untuk Post
            $table->foreignId('post_id')->constrained()->onDelete('cascade');
            // Kunci asing untuk PostCategory
            $table->foreignId('category_id')->constrained('post_categories')->onDelete('cascade');

            // Mencegah duplikasi post di kategori yang sama
            $table->unique(['post_id', 'category_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('post_category_post');
    }
};