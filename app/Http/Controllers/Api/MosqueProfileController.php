<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MosqueProfile;
use Illuminate\Http\Request;

class MosqueProfileController extends Controller
{
    // Menampilkan profil masjid
    public function index()
    {
        return response()->json([
            'message' => 'Profil masjid berhasil diambil.',
            'data' => MosqueProfile::first(),
        ]);
    }

    // Menambahkan profil masjid
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'description' => 'nullable|string',
            'phone' => 'nullable|string|max:30',
            'email' => 'nullable|email|max:255',
            'logo' => 'nullable|string|max:255',
            'prayer_schedule' => 'nullable|string|max:255',
        ]);

        if (MosqueProfile::exists()) {
            return response()->json([
                'message' => 'Profil masjid sudah tersedia. Silakan perbarui data.',
            ], 409);
        }

        $profile = MosqueProfile::create($validated);

        return response()->json([
            'message' => 'Profil masjid berhasil ditambahkan.',
            'data' => $profile,
        ], 201);
    }

    // Menampilkan detail profil masjid
    public function show(MosqueProfile $mosqueProfile)
    {
        return response()->json([
            'data' => $mosqueProfile,
        ]);
    }

    // Memperbarui profil masjid
    public function update(Request $request, MosqueProfile $mosqueProfile)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'address' => 'sometimes|required|string',
            'description' => 'nullable|string',
            'phone' => 'nullable|string|max:30',
            'email' => 'nullable|email|max:255',
            'logo' => 'nullable|string|max:255',
            'prayer_schedule' => 'nullable|string|max:255',
        ]);

        $mosqueProfile->update($validated);

        return response()->json([
            'message' => 'Profil masjid berhasil diperbarui.',
            'data' => $mosqueProfile,
        ]);
    }

    // Menghapus profil masjid
    public function destroy(MosqueProfile $mosqueProfile)
    {
        $mosqueProfile->delete();

        return response()->json([
            'message' => 'Profil masjid berhasil dihapus.',
        ]);
    }
}
