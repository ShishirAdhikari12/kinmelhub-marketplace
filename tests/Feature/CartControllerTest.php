<?php

use App\Models\CartItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;

test('cart stores selected variation option ids for an authenticated user', function () {
    $user = User::factory()->create();
    $departmentId = DB::table('departments')->insertGetId([
        'name' => 'Electronics',
        'slug' => 'electronics',
    ]);
    $categoryId = DB::table('categories')->insertGetId([
        'name' => 'Phones',
        'department_id' => $departmentId,
    ]);
    $product = Product::query()->create([
        'title' => 'Test Phone',
        'slug' => 'test-phone',
        'description' => 'A test phone.',
        'department_id' => $departmentId,
        'category_id' => $categoryId,
        'price' => 52000,
        'status' => 'published',
        'quantity' => 10,
        'created_by' => $user->id,
        'updated_by' => $user->id,
    ]);

    $response = $this
        ->actingAs($user)
        ->from('/')
        ->post(route('cart.store', $product), [
            'option_ids' => [4 => 8, 5 => 12],
            'quantity' => 1,
        ]);

    $response->assertRedirectBackWithoutErrors();

    $cartItem = CartItem::query()->sole();

    expect($cartItem->variation_type_option_ids)->toBe([4 => 8, 5 => 12]);
});
