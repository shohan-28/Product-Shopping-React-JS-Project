import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import Product from './Product';


const ProductCart = (props) => {
    console.log(props);
    const {name, img, price, seller, stock, id } = props.TotalProduct;

    return (
        <>
            <div className='flex w-full space-x-2 space-y-0 shadow-md'>
                
                <div className='h-[300px] w-[350px]  '>
                    <img src={img} alt="" className='h-full w-full'/>
                </div>

                <div className='space-y-5 '>
                    <h3 className='text-black font-bold text-xl pt-8'><Link to={"/ProductCart/" + id}>{name}</Link></h3>
                    <p className='text-lg'>By: {seller}</p>
                    <p className='text-red-500 text-2xl'>${price}</p>
                    <p className='text-lg'>Only {stock} Left in Stock - Order Soon</p>
                    {props.ShowAddToCard && <button
                    onClick={()=>props.handleAddProduct(props.TotalProduct)}
                    className='h-[40px] w-[150px] text-base bg-gradient-to-r from-orange-200 to-red-400 rounded-md cursor-pointer active:opacity-70 active:scale-95 transition duration-150'><FontAwesomeIcon icon={faCartShopping} /> Add To Cart</button>}
                </div>
            </div>
        </>
    );
};

export default ProductCart;