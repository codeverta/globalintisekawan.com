<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePostCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Ambil ID kategori dari route (Route Model Binding)
        $categoryId = $this->route('category');

        return [
            'name' => [
                'sometimes', // Hanya wajib jika ada di request
                'required', 
                'string', 
                'max:255', 
                // Name harus unik kecuali untuk record ini sendiri
                Rule::unique('post_categories')->ignore($categoryId),
            ],
            'slug' => [
                'nullable', 
                'string', 
                'max:255', 
                // Slug harus unik kecuali untuk record ini sendiri
                Rule::unique('post_categories')->ignore($categoryId),
            ],
            'description' => ['nullable', 'string', 'max:500'],
        ];
    }
}