<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class DepartmentController extends Controller
{
    public function index()
    {
        try {
            $departments = Department::all();
            return response()->json($departments);
        } catch (\Exception $e) {
            Log::error('Department index error: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to fetch departments'], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            DB::beginTransaction();
            
            $validated = $request->validate([
                'code' => 'required|string|unique:departments,code',
                'name' => 'required|string',
                'status' => 'required|string'
            ]);

            $department = Department::create($validated);
            
            DB::commit();
            return response()->json($department, 201);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Department store error: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to create department'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            DB::beginTransaction();
            
            $department = Department::findOrFail($id);
            $validated = $request->validate([
                'code' => 'required|string|unique:departments,code,' . $id,
                'name' => 'required|string',
                'status' => 'required|string'
            ]);

            $department->update($validated);
            
            DB::commit();
            return response()->json($department);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Department update error: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to update department'], 500);
        }
    }

    public function destroy($id)
    {
        try {
            DB::beginTransaction();
            
            $department = Department::findOrFail($id);
            $department->delete();
            
            DB::commit();
            return response()->json(null, 204);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Department delete error: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to delete department'], 500);
        }
    }
}