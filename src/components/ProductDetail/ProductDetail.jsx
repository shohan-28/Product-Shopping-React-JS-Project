import React from 'react';
import { useParams } from 'react-router-dom';
import fakeData from "../../fakeData/products.json";
import ProductCart from '../Product/Product';

const ProductDetail = () => {
    const {ProductId} = useParams();
    const ProductData = fakeData.find(pd => pd.id == ProductId);
    console.log(ProductData);
    
    
    return (
        <div>
            <h1 className='text-2xl font-bold'>{ProductData.name}-{ProductId}</h1>
            <ProductCart ShowAddToCard = {false} TotalProduct={ProductData}></ProductCart>
        </div>
    );
};

export default ProductDetail;