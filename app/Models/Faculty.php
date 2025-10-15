<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Faculty extends Model
{
    protected $table = 'faculty';

    protected $fillable = [
        'faculty_id',
        'employee_number',
        'department_id',
        'first_name',
        'last_name',
        'position',
        'email',
        'phone',
        'status'
    ];

    public function department()
    {
        return $this->belongsTo(Department::class);
    }
}