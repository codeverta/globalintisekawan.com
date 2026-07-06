<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
    Schema::create('post_images', function (Blueprint $table) {
        $table->id();
        $table->foreignId('post_id')->nullable()->constrained()->onDelete('cascade'); // Link to post (can be null if uploaded pre-save)
        $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Who uploaded it
        $table->string('file_path'); // Path to the file on the server (e.g., 'storage/images/post-uploads/...')
        $table->string('alt_text')->nullable(); // Good for SEO and accessibility
        $table->string('mime_type');
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('post_images');
    }
};
