<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;

class StorePostRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Ganti ini sesuai logic otorisasi Anda (e.g., Auth::user()->can('create posts'))
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'unique:posts,slug', 'max:255'],
            'content' => ['required', 'string'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'featured_image' => $this->hasFile('featured_image')
                ? ['nullable', 'image', 'mimes:jpeg,jpg,png,webp,gif', 'max:5120']
                : ['nullable', 'string', 'max:255'],
            'author' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published'],
            'published_at' => ['nullable', 'date'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['string', 'max:50'], // Validasi setiap elemen array
            'category_ids' => ['nullable', 'array'],
            'category_ids.*' => ['integer', 'exists:post_categories,id'],
            'meta_title' => ['nullable', 'string', 'max:100'],
            'meta_description' => ['nullable', 'string', 'max:300'],
        ];
    }

    /**
     * Persiapan data sebelum validasi.
     */
    protected function prepareForValidation()
    {
        // Secara otomatis membuat slug jika tidak disediakan
        if ($this->has('title') && !$this->filled('slug')) {
            $this->merge(['slug' => Str::slug($this->input('title'))]);
        }
        // Jika statusnya 'published' tetapi published_at kosong, set ke sekarang.
        if ($this->input('status') === 'published' && !$this->input('published_at')) {
            $this->merge(['published_at' => now()->toDateTimeString()]);
        }
    }
}
