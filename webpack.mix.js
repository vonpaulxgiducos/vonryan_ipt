const mix = require('laravel-mix');
const path = require('path');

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
    .react()
    .sass('resources/sass/app.scss', 'public/css');

// Add this for development
if (mix.inProduction()) {
    mix.version();
} else {
    mix.sourceMaps();
}

/*
 |--------------------------------------------------------------------------
 | Additional Configuration
 |--------------------------------------------------------------------------
 |
 | Here we define additional configuration for our React and SASS setup,
 | including the resolution of URL paths in our SASS files.
 |
 */

mix.webpackConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js/')
        }
    }
});
