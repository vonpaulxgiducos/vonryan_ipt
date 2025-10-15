<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class CourseController extends Controller
{
    public function index()
    {
        try {
            $courses = Course::with('department')->get();
            return response()->json($courses);
        } catch (\Exception $e) {
            Log::error('Error fetching courses: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to fetch courses'], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            DB::beginTransaction();

            $validated = $request->validate([
                'code' => 'required|string|unique:courses,code',
                'name' => 'required|string',
                'department_id' => 'required|exists:departments,id',
                'units' => 'required|integer',
                'status' => 'required|string'
            ]);

            $course = Course::create($validated);
            
            DB::commit();
            
            return response()->json([
                'message' => 'Course created successfully',
                'data' => $course
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error creating course: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to create course',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            DB::beginTransaction();

            $course = Course::findOrFail($id);
            
            $validated = $request->validate([
                'code' => 'required|string|unique:courses,code,' . $id,
                'name' => 'required|string',
                'department_id' => 'required|exists:departments,id',
                'units' => 'required|integer',
                'status' => 'required|string'
            ]);

            $course->update($validated);
            
            DB::commit();
            
            return response()->json([
                'message' => 'Course updated successfully',
                'data' => $course
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error updating course: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to update course',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            DB::beginTransaction();
            
            $course = Course::findOrFail($id);
            $course->delete();
            
            DB::commit();
            
            return response()->json([
                'message' => 'Course deleted successfully'
            ], 204);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error deleting course: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to delete course',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}