<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;

class AnnouncementController extends Controller
{
    // Menampilkan pengumuman sesuai siapa yang meminta:
    // - pengunjung (tanpa login): hanya yang terbit dan untuk publik
    // - jamaah: semua yang terbit
    // - admin dan pengurus: semuanya, termasuk draf
    public function index(Request $request)
    {
        $user = $request->user('sanctum');
        $query = Announcement::latest();

        if (! $user) {
            $query->where('is_published', true)->where('audience', 'publik');
        } elseif (! in_array($user->role, ['admin', 'pengurus'])) {
            $query->where('is_published', true);
        }

        return response()->json([
            'message' => 'Daftar pengumuman berhasil diambil.',
            'data' => $query->get(),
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
            'audience' => 'sometimes|in:publik,jamaah',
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
    // Pengumuman draf atau khusus jamaah dianggap tidak ada bagi yang tidak berhak
    public function show(Request $request, Announcement $announcement)
    {
        $user = $request->user('sanctum');
        $isStaff = $user && in_array($user->role, ['admin', 'pengurus']);

        if (! $isStaff) {
            $terlihat = $announcement->is_published
                && ($user !== null || $announcement->audience === 'publik');

            if (! $terlihat) {
                abort(404);
            }
        }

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
            'audience' => 'sometimes|in:publik,jamaah',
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