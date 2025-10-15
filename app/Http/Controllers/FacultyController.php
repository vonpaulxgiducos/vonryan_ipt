<?php

namespace App\Http\Controllers;

use App\Models\Faculty;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class FacultyController extends Controller
{
    public function index()
    {
        try {
            DB::beginTransaction();
            
            $faculty = Faculty::with('department')->get();
            
            DB::commit();
            return response()->json($faculty);
            
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error fetching faculty: ' . $e->getMessage());
            Log::error($e->getTraceAsString());
            
            return response()->json([
                'message' => 'Failed to fetch faculty members',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            DB::beginTransaction();

            $validated = $request->validate([
                'faculty_id' => 'required|string|unique:faculty,faculty_id',
                'employee_number' => 'required|string|unique:faculty,employee_number',
                'department_id' => 'required|exists:departments,id',
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'position' => 'required|string|max:255',
                'email' => 'required|email|unique:faculty,email',
                'phone' => 'required|string|max:50',
                'status' => 'required|string|max:50'
            ]);

            $faculty = Faculty::create($validated);
            
            DB::commit();
            
            return response()->json([
                'message' => 'Faculty created successfully',
                'data' => $faculty
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error creating faculty: ' . $e->getMessage());
            
            return response()->json([
                'message' => 'Failed to create faculty member',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            DB::beginTransaction();

            $faculty = Faculty::findOrFail($id);
            
            $validated = $request->validate([
                'department_id' => 'required|exists:departments,id',
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'position' => 'required|string|max:255',
                'email' => 'required|email|unique:faculty,email,'.$id,
                'phone' => 'required|string|max:50',
                'status' => 'required|string|max:50'
            ]);

            $faculty->update($validated);
            
            DB::commit();
            
            return response()->json([
                'message' => 'Faculty updated successfully',
                'data' => $faculty
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error updating faculty: ' . $e->getMessage());
            
            return response()->json([
                'message' => 'Failed to update faculty member',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            DB::beginTransaction();

            $faculty = Faculty::findOrFail($id);
            $faculty->delete();
            
            DB::commit();
            
            return response()->json([
                'message' => 'Faculty deleted successfully'
            ], 204);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error deleting faculty: ' . $e->getMessage());
            
            return response()->json([
                'message' => 'Failed to delete faculty member',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}