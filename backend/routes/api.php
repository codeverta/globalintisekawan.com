<?php

use App\Http\Controllers\Api\V1\{UserController, ProductTranslationController, CurrencyController, PostImageController, PostController, PostCategoryController};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use LaravelJsonApi\Laravel\Facades\JsonApiRoute;
use LaravelJsonApi\Laravel\Http\Controllers\JsonApiController;
use App\Http\Controllers\AuthController;



/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::prefix('/v1')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/forgot', [AuthController::class, 'forgot']);
    Route::post('/auth/reset', [AuthController::class, 'reset']);
    Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('/auth/self', [AuthController::class, 'me'])->middleware('auth:sanctum');
    Route::prefix('posts')->group(function () {
        Route::get('/', [PostController::class, 'index']); // Blog list
        Route::get('/{slug}', [PostController::class, 'show']); // Single blog view
    });
    Route::apiResource('categories', PostCategoryController::class); 

    // Authenticated & Authorized Routes (e.g., for Admin/Blogger)
    Route::apiResource('posts', PostController::class); // CRUD for posts
    Route::post('images/upload', [PostImageController::class, 'store']); // Image upload for editor
});
