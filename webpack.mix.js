const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel applications. We’ll compile React (JSX), SASS, and CSS.
 |
 */

mix.js('resources/js/app.js', 'public/js')
   .react() // for JSX/React
   .sass('resources/sass/app.scss', 'public/css')
   .postCss('resources/css/app.css', 'public/css', [
       //
   ]);
