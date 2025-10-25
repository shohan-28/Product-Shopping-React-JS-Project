import React from 'react';
import Logo from "../../images/Logo.svg";

const Header = () => {
    return (
        <>
        <div className='bg-black'>
            <img className='flex justify-center items-center h-[80px] w-full ' src= {Logo} alt="" />
        </div>
        <div className='flex justify-center items-center space-x-5 font-bold bg-gray-400 h-[30px] w-full '>
            <a href="/home">Home</a>
            <a href="/shop">Shop</a>
            <a href="/about">About</a>
        </div>
        </>
    );
};

export default Header;