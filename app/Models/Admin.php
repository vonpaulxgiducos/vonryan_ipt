<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Admin extends Model
{
    protected $fillable = [
        'admin_id',
        'employee_number',
        'username',
        'user_id',
        'first_name',
        'last_name',
        'position',
        'phone',
        'email'
    ];

    protected $primaryKey = 'id';
    protected $keyType = 'integer';
    public $timestamps = true;
}