<?php

namespace App\Services;

use App\Models\Product;

class CartService
{
    public function addItemToCart(Product $product, int $quantity = 1, $optionIds = null)
    {

    }

    public function updateItemQuantity(int $productId, int $quantity, $optionIds){

    }

    public function removeItemFromCart(int $productId, $optionIds)
    {
        
    }
}
