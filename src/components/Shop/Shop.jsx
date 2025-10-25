import React, { useState } from 'react';
import fakeData from "../../fakeData/products.json";
import Product from '../Product/Product';

const Shop = () => {
    const TenData = fakeData.slice(0, 10);
    const [products, setProducts] = useState(TenData);


    return (
        <>
            <div className='flex justify-between'> 
                <div className=''>
                    {
                        products.map(p => <Product TotalProduct = {p}></Product>)
                    }
                </div>
                <div className='border-l-2'>
                    <h1 className='text-xl font-bold px-20'>This is Cart:</h1>
                </div>
            </div>

        </>
    );
};

export default Shop;