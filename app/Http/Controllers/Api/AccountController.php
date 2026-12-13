<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AccessLog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AccountController extends Controller
{
    // Mengunduh salinan data milik pengguna yang sedang login
    public function export(Request $request)
    {
        $request->validate(['password' => 'required|string']);
        $user = $request->user();

        if (! Hash::check($request->input('password'), $user->password)) {
            throw ValidationException::withMessages(['password' => ['Password salah.']]);
        }

        AccessLog::create([
            'user_id' => $user->id,
            'action' => 'Ekspor data sendiri',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json([
            'exported_at' => now()->toIso8601String(),
            'akun' => $user,
            'profil' => $user->profile,
            'persetujuan' => $user->consents()->get(),
            'riwayat_akses' => $user->accessLogs()->get(),
        ]);
    }

    // Menghapus akun milik pengguna yang sedang login
    public function destroy(Request $request)
    {
        $request->validate(['password' => 'required|string']);
        $user = $request->user();

        if (! Hash::check($request->input('password'), $user->password)) {
            throw ValidationException::withMessages(['password' => ['Password salah.']]);
        }

        $hasOtherAdmin = User::where('role', 'admin')->where('is_active', true)
            ->whereKeyNot($user->id)->exists();

        if ($user->role === 'admin' && ! $hasOtherAdmin) {
            throw ValidationException::withMessages([
                'password' => ['Admin terakhir tidak bisa menghapus akunnya.'],
            ]);
        }

        DB::transaction(function () use ($user) {
            // Riwayat tetap ada, tetapi tidak lagi bisa dikaitkan ke orangnya.
            $user->accessLogs()->update(['user_id' => null, 'ip_address' => null, 'user_agent' => null]);
            AccessLog::create(['action' => 'Hapus akun']);

            $user->tokens()->delete();
            DB::table('sessions')->where('user_id', $user->id)->delete();
            DB::table('password_reset_tokens')->where('email', $user->email)->delete();

            // profiles dan consents ikut terhapus (cascade di database)
            $user->delete();
        });

        return response()->json(['message' => 'Akun berhasil dihapus.']);
    }
}