<?php
use Illuminate\Support\Facades\Route;
Route::get('/business-levels', function () {
    return [
        ['level' => 1, 'category' => 'Retailer', 'capital' => 3988],
        ['level' => 2, 'category' => 'Dealer', 'capital' => 150000],
        ['level' => 3, 'category' => 'Mobile Stockist', 'capital' => 500000],
    ];
});