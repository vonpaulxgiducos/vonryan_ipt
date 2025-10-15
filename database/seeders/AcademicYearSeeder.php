<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AcademicYear;

class AcademicYearSeeder extends Seeder
{
    public function run()
    {
        AcademicYear::create([
            'year_label' => '2022-2023',
            'enrolled_students' => 0,
            'current' => false,
            'status' => 'Active'
        ]);

        AcademicYear::create([
            'year_label' => '2023-2024',
            'enrolled_students' => 0,
            'current' => false,
            'status' => 'Active'
        ]);

        AcademicYear::create([
            'year_label' => '2024-2025',
            'enrolled_students' => 0,
            'current' => false,
            'status' => 'Active'
        ]);

        AcademicYear::create([
            'year_label' => '2025-2026',
            'enrolled_students' => 3,
            'current' => true,
            'status' => 'Active'
        ]);
    }
}