<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Department;

class DepartmentSeeder extends Seeder
{
    public function run()
    {
        Department::create([
            'code' => 'CSP',
            'name' => 'Computer Studies Program',
            'status' => 'Active'
        ]);

        // Add more departments as needed
    }
}