<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;

class AnnouncementController extends Controller
{
    // Menampilkan semua pengumuman
    public function index()
    {
        return response()->json([
            'message' => 'Daftar pengumuman berhasil diambil.',
            'data' => Announcement::latest()->get(),
        ]);
    }

    // Menambahkan pengumuman baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'published_at' => 'nullable|date',
            'is_published' => 'sometimes|boolean',
        ]);

        $announcement = Announcement::create([
            ...$validated,
            'created_by' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Pengumuman berhasil ditambahkan.',
            'data' => $announcement,
        ], 201);
    }

    // Menampilkan detail pengumuman
    public function show(Announcement $announcement)
    {
        return response()->json([
            'data' => $announcement,
        ]);
    }

    // Mengubah pengumuman
    public function update(Request $request, Announcement $announcement)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            'published_at' => 'nullable|date',
            'is_published' => 'sometimes|boolean',
        ]);

        $announcement->update($validated);

        return response()->json([
            'message' => 'Pengumuman berhasil diperbarui.',
            'data' => $announcement,
        ]);
    }

    // Menghapus pengumuman
    public function destroy(Announcement $announcement)
    {
        $announcement->delete();

        return response()->json([
            'message' => 'Pengumuman berhasil dihapus.',
        ]);
    }
}
