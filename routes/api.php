
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ActivityController;
use App\Http\Controllers\Api\AnnouncementController;
use App\Http\Controllers\Api\MosqueProfileController;

// Autentikasi tanpa login
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Autentikasi dengan token
Route::middleware('auth:sanctum')->group(function () {

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // Khusus Admin
    Route::middleware('role:admin')->get('/admin/dashboard', function () {
        return response()->json([
            'message' => 'Selamat datang di dashboard admin.',
        ]);
    });

    // Khusus Pengurus
    Route::middleware('role:pengurus')->get('/pengurus/dashboard', function () {
        return response()->json([
            'message' => 'Selamat datang di dashboard pengurus.',
        ]);
    });

    // Khusus Jamaah
    Route::middleware('role:jamaah')->get('/jamaah/dashboard', function () {
        return response()->json([
            'message' => 'Selamat datang di dashboard jamaah.',
        ]);
    });

    // CRUD Kegiatan Masjid
    // Admin dan Pengurus
    Route::middleware('role:admin,pengurus')->group(function () {
        Route::apiResource('/activities', ActivityController::class);
    });

    // CRUD Pengumuman Masjid
    // Admin dan Pengurus
    Route::middleware('role:admin,pengurus')->group(function () {
        Route::apiResource('/announcements', AnnouncementController::class);
    });

    // CRUD Profil Masjid
    // Khusus Admin
    Route::middleware('role:admin')->group(function () {
        Route::apiResource('/mosque-profiles', MosqueProfileController::class);
    });

});
