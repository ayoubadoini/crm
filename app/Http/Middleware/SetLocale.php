<?php
namespace App\Http\Middleware;
use Closure;
use Illuminate\Http\Request;
use Inertia\Middleware;
class SetLocale extends Middleware
{
 public function handle($request, Closure $next)
 {
  if (session('locale')) {
   app()->setLocale(session('locale'));
  }

  return $next($request);
 }
}