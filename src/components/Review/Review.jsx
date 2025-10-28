import React, { useState } from 'react';
import { useEffect } from 'react';
import { getShoppingCart } from '../../utilities/fakedb';
import fakeData from "../../fakeData/products.json";


const Review = () => {
    const [cart, setCart] = useState ([]);

    useEffect(() => {
        const saveCart = getShoppingCart();
        
        const productIds = Object.keys(saveCart);
        const cartProducts = productIds.map(id => {
           const product = fakeData.find(p => p.id === id);
            return product;

        });
        setCart(cartProducts);

        console.log(cartProducts);
}, []);

    return (
        <div>
            <h1>This is Review</h1>
        </div>
    );
};

export default Review;