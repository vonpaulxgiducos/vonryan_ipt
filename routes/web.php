<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('auth');  // This points to auth.blade.php
});

Route::get('/contacts', function () {
    return view('contacts');
});

Route::get('/contact-manager', function () {
    return view('contact-manager');
});

// API Routes for Contact Management
Route::prefix('api')->group(function () {
    Route::get('/contacts', [ContactController::class, 'index']);
    Route::post('/contacts', [ContactController::class, 'store']);
    Route::get('/contacts/{id}', [ContactController::class, 'show']);
    Route::put('/contacts/{id}', [ContactController::class, 'update']);
    Route::delete('/contacts/{id}', [ContactController::class, 'destroy']);
});

// Single route to handle all React routes
// Make sure this is the last route
Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');
