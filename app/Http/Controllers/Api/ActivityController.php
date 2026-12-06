<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Activity;
use Illuminate\Http\Request;

class ActivityController extends Controller
{
    // Menampilkan semua kegiatan
    public function index(Request $request)
    {
        $query = Activity::query();

        // Filter jadwal berdasarkan status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filter kegiatan berdasarkan tanggal
        if ($request->filled('date')) {
            $query->whereDate('activity_date', $request->date);
        }

        return response()->json([
            'message' => 'Daftar kegiatan berhasil diambil.',
            'data' => $query->orderBy('activity_date', 'asc')->get(),
        ]);
    }

    // Menambahkan kegiatan baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'activity_date' => 'required|date',
            'location' => 'nullable|string|max:255',
        ]);

        $activity = Activity::create([
            ...$validated,
            'created_by' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Kegiatan berhasil ditambahkan.',
            'data' => $activity,
        ], 201);
    }

    // Menampilkan detail kegiatan
    public function show(Activity $activity)
    {
        return response()->json([
            'data' => $activity,
        ]);
    }

    // Mengubah kegiatan
    public function update(Request $request, Activity $activity)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'activity_date' => 'sometimes|required|date',
            'location' => 'nullable|string|max:255',
            'status' => 'sometimes|in:akan_datang,berlangsung,selesai',
        ]);

        $activity->update($validated);

        return response()->json([
            'message' => 'Kegiatan berhasil diperbarui.',
            'data' => $activity,
        ]);
    }

    // Menghapus kegiatan
    public function destroy(Activity $activity)
    {
        $activity->delete();

        return response()->json([
            'message' => 'Kegiatan berhasil dihapus.',
        ]);
    }
}
