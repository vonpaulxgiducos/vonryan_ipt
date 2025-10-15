<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function show($id)
    {
        try {
            DB::enableQueryLog();
            $admin = Admin::findOrFail($id);
            Log::info('Admin query:', DB::getQueryLog());
            return response()->json($admin);
        } catch (\Exception $e) {
            Log::error('Admin show error: ' . $e->getMessage());
            Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'message' => 'Failed to fetch admin data',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            DB::beginTransaction();
            
            $admin = Admin::findOrFail($id);
            
            $validated = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'phone' => 'required|string|max:255',
                'position' => 'required|string|max:255'
            ]);

            $admin->update($validated);
            
            DB::commit();
            
            return response()->json($admin->fresh());
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Admin update error: ' . $e->getMessage());
            Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'message' => 'Failed to update admin data',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}