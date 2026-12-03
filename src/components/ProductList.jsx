import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/productSlice';

function ProductList() {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.product);
    console.log(products)
    useEffect(() => {
        dispatch(getAllProducts())
    }, [])
    return (
        <div>

        </div>
    )
}

export default ProductList
