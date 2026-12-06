<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MosqueProfile extends Model
{
    protected $fillable = [
        'name',
        'address',
        'description',
        'phone',
        'email',
        'logo',
        'prayer_schedule',
    ];
}
