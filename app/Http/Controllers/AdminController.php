<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Student;
use App\Models\Faculty;
use App\Models\Department;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function show($id)
    {
        try {
            $admin = Admin::findOrFail($id);
            
            if (!$admin) {
                return response()->json([
                    'message' => 'Admin not found'
                ], 404);
            }

            return response()->json($admin);

        } catch (\Exception $e) {
            Log::error('Admin show error: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to fetch admin data',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $admin = Admin::findOrFail($id);
            
            if (!$admin) {
                return response()->json([
                    'message' => 'Admin not found'
                ], 404);
            }

            $validated = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'phone' => 'required|string|max:255',
                'position' => 'required|string|max:255'
            ]);

            $admin->update($validated);
            
            return response()->json($admin->fresh());

        } catch (\Exception $e) {
            Log::error('Admin update error: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to update admin data',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function getDashboardStats()
    {
        try {
            $stats = [
                'students' => Student::where('status', 'Active')->count(),
                'faculty' => Faculty::where('status', 'Active')->count(),
                'departments' => Department::where('status', 'Active')->count(),
                'courses' => Course::where('status', 'Active')->count()
            ];

            return response()->json($stats);
        } catch (\Exception $e) {
            Log::error('Dashboard stats error: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to fetch dashboard stats',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}