<?php

use Illuminate\Support\Facades\Route;


Route::get('/', function () {
    return view('landing::index');  // loads Modules/Landing/Resources/views/index.blade.php
});