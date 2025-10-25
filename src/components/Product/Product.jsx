import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';


const Product = (props) => {
    console.log(props);
    const {name, img, price, seller, stock, } = props.TotalProduct;

    return (
        <>
            <div className='flex border-b-gray-300 border-b-2 space-x-2 space-y-2'>
                <div className='h-[300px] w-[350px]  '>
                    <img src={img} alt="" className='h-full w-full'/>
                </div>

                <div className='space-y-5 '>
                    <h3 className='text-black font-bold text-xl'>{name}</h3>
                    <p className='text-lg'>By: {seller}</p>
                    <p className='text-red-500 text-2xl'>${price}</p>
                    <p className='text-lg'>Only {stock} Left in Stock - Order Soon</p>
                    <button className='h-[40px] w-[150px] text-base bg-gradient-to-r from-orange-200 to-red-400 rounded-md cursor-pointer'><FontAwesomeIcon icon={faCartShopping} /> Add To Card</button>
                </div>
            </div>
        </>
    );
};

export default Product;