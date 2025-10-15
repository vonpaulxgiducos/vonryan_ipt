<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Admin;

class AdminSeeder extends Seeder
{
    public function run()
    {
        Admin::create([
            'admin_id' => 'ADM-001',
            'employee_number' => 'ADM-4801',
            'username' => 'admin001',
            'user_id' => '1',
            'first_name' => 'Robert',
            'last_name' => 'Johnson',
            'position' => 'System Administrator',
            'phone' => '09123456789',
            'email' => 'robert.johnson@university.edu'
        ]);
    }
}