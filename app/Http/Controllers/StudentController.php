<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class StudentController extends Controller
{
    public function index()
    {
        try {
            $students = Student::with(['department', 'course'])->get();
            return response()->json($students);
        } catch (\Exception $e) {
            Log::error('Error fetching students: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to fetch students'], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            DB::beginTransaction();

            $validated = $request->validate([
                'student_id' => 'required|string|unique:students,student_id',
                'department_id' => 'required|exists:departments,id',
                'course_id' => 'required|exists:courses,id',
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'year_level' => 'required|string|max:50',
                'email' => 'required|email|unique:students,email',
                'phone' => 'required|string|max:50',
                'status' => 'required|string|max:50'
            ]);

            $student = Student::create($validated);
            
            DB::commit();
            
            return response()->json([
                'message' => 'Student created successfully',
                'data' => $student
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Failed to create student',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            DB::beginTransaction();

            $student = Student::findOrFail($id);
            
            $validated = $request->validate([
                'department_id' => 'required|exists:departments,id',
                'course_id' => 'required|exists:courses,id',
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'year_level' => 'required|string|max:50',
                'email' => 'required|email|unique:students,email,'.$id,
                'phone' => 'required|string|max:50',
                'status' => 'required|string|max:50'
            ]);

            $student->update($validated);
            
            DB::commit();
            return response()->json([
                'message' => 'Student updated successfully',
                'data' => $student
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Failed to update student:', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'message' => 'Failed to update student',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            DB::beginTransaction();

            $student = Student::findOrFail($id);
            $student->delete();
            
            DB::commit();
            return response()->json([
                'message' => 'Student deleted successfully'
            ], 204);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Failed to delete student:', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'message' => 'Failed to delete student',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}