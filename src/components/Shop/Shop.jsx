import React, { useState } from 'react';
import fakeData from "../../fakeData/products.json";
import Product from '../Product/Product';
import { addToDb } from '../../utilities/fakedb';

const Shop = () => {
    const TenData = fakeData.slice(0, 10);
    const [products, setProducts] = useState(TenData);
    const [cart, setCart] = useState([]);
    const handleAddProduct = (product) => {
        let newCart = [...cart, product];

        // AGER CARD GULO K AMRA ARRAY ER MODDHE COPY KORBO TAI - ...cart

        setCart(newCart);

        let sameProduct = newCart.filter (pd => pd.id == product.id);
        let count = sameProduct.length;
        addToDb(product.id , count);
       

    }
        let TotalPrice = cart.reduce((acc, item) => acc + item.price, 0);
        let ShippingPrice = 5;
        if (TotalPrice > 200) {
            ShippingPrice = 0;
        }
        else  {
            ShippingPrice = 5;
        }

        


    return (
        <>
            <div className='flex justify-between '>
                <div className='w-full space-y-4 '>
                    {
                        products.map(p => <Product
                            ShowAddToCard = {true}
                            handleAddProduct={handleAddProduct}
                            TotalProduct={p}
                        ></Product>)
                    }
                </div>
                <div className='border-l-2 w-1/5 p-5 space-y-2'>

                    <p className='text-3xl font-bold '>Order Summary:</p>
                    <p className='text-sm font-bold '>items: {cart.length}</p>
                    <p className='text-sm font-bold '>Shipping & Handing: {ShippingPrice}</p>
                    <p className='text-sm font-bold '>Total Before Vat: {TotalPrice}</p>
                    <p className='text-sm font-bold '>Estimated Vat: {TotalPrice + 0.12}</p>
                    <p className='text-xl font-bold '>Order total: {TotalPrice + 0.12 + 3}</p>
                    <button className='w-[240px] h-[40px] rounded-md bg-amber-400 cursor-pointer active:opacity-70 active:scale-95 transition duration-150'>Review Your Order</button>
                </div>
            </div>

        </>
    );
};

export default Shop;