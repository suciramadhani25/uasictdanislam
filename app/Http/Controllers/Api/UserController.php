<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AccessLog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    private const ROLES = ['admin', 'pengurus', 'jamaah'];

    public function index()
    {
        return response()->json([
            'data' => User::orderBy('id')->get(['id', 'name', 'email', 'role', 'is_active']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => ['required', Rule::in(self::ROLES)],
            'is_active' => 'required|boolean',
        ]);

        $user = new User();
        $user->forceFill($validated)->save();
        $this->log($request, "Tambah pengguna #{$user->id}");

        return response()->json(['message' => 'Pengguna berhasil ditambahkan.', 'data' => $user], 201);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => ['sometimes', 'required', Rule::in(self::ROLES)],
            'is_active' => 'sometimes|required|boolean',
        ]);

        if ($user->is($request->user())) {
            return response()->json(['message' => 'Anda tidak bisa mengubah peran atau status akun sendiri.'], 422);
        }

        $user->forceFill($validated);

        if ($user->isDirty(['role', 'is_active'])) {
            $user->save();
            $user->tokens()->delete();
            $this->log($request, "Ubah peran/status pengguna #{$user->id}");
        }

        return response()->json(['message' => 'Pengguna berhasil diperbarui.', 'data' => $user]);
    }

    private function log(Request $request, string $action): void
    {
        AccessLog::create([
            'user_id' => $request->user()->id,
            'action' => $action,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);
    }
}