<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Admin;
use App\Models\Faculty;
use App\Models\Student;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:admin,faculty,student',
            'email' => 'required_if:type,admin|email',
            'faculty_id' => 'required_if:type,faculty',
            'student_id' => 'required_if:type,student',
            'password' => 'required'
        ]);

        // Add your authentication logic here
        return response()->json(['message' => 'Login successful']);
    }
}