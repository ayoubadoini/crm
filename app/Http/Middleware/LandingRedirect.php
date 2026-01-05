<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LandingRedirect
{
    public function handle(Request $request, Closure $next)
    {
        // only apply on root
        if ($request->is('/') && auth()->check()) {
            return redirect()->route('dashboard');
        }

        return $next($request);
    }
}
