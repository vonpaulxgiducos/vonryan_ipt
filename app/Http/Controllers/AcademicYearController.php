<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use Illuminate\Http\Request;

class AcademicYearController extends Controller
{
    public function index()
    {
        try {
            $academicYears = AcademicYear::all();
            return response()->json($academicYears);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'year_label' => 'required|unique:academic_years',
            'status' => 'required'
        ]);

        $academicYear = AcademicYear::create($request->all());
        return response()->json($academicYear, 201);
    }

    public function update(Request $request, $id)
    {
        $academicYear = AcademicYear::find($id);
        $academicYear->update($request->all());
        return response()->json($academicYear);
    }

    public function destroy($id)
    {
        $academicYear = AcademicYear::find($id);
        $academicYear->delete();
        return response()->json(null, 204);
    }
}