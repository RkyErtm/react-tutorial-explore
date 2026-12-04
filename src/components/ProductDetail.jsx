import axios from 'axios';
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { setSelectedProduct } from '../redux/slices/productSlice';
import { addToBasket } from '../redux/slices/basketSlice';
import '../css/ProductDetail.css';
import { showAlert } from '../redux/slices/appSlice';

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { selectedProduct } = useSelector((store) => store.product);
    const { title, price, description, category, image, rating } = selectedProduct;
    const dispatch = useDispatch();
    const [count, setCount] = useState(1);

    const addBasket = () => {
        dispatch(addToBasket({ id: selectedProduct.id, title, price, image, count }));
        dispatch(showAlert({ message: `${count} × ${(title.slice(0, 10))}... added to basket` }));
    }

    useEffect(() => {
        const getProductById = async () => {
            const product = await axios.get(`https://fakestoreapi.com/products/${id}`).then(res => res.data);
            if (product) {
                dispatch(setSelectedProduct(product));
                setCount(1);
            }
        }
        getProductById();
    }, [id, dispatch])

    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        if (count > 1) setCount(count - 1);
    }

    if (selectedProduct.id !== parseInt(id)) return null;

    return (
        <section className="product-detail">
            <button className="product-detail-back" onClick={() => navigate(-1)}>&larr; Back to collection</button>

            <div className="product-detail-grid">
                <div className="product-detail-image">
                    <img src={image} alt={title} />
                </div>

                <div className="product-detail-info">
                    <span className="product-detail-number">{String(id).padStart(2, '0')} / {category}</span>
                    <h1 className="product-detail-title">{title}</h1>

                    {rating && (
                        <p className="product-detail-rating">
                            <span className="product-detail-rating-star">&#9733;</span>
                            {rating.rate} <span className="product-detail-rating-count">({rating.count} reviews)</span>
                        </p>
                    )}

                    <span className="product-detail-price">${price.toFixed(2)}</span>

                    <div className="product-detail-description">
                        <h3 className="product-detail-label">Description</h3>
                        <p>{description}</p>
                    </div>

                    <div className="product-detail-quantity">
                        <h3 className="product-detail-label">Quantity</h3>
                        <div className="quantity-stepper">
                            <button className="quantity-stepper-button" onClick={decrement} disabled={count === 1} aria-label="Decrease quantity">&minus;</button>
                            <span className="quantity-stepper-value">{count}</span>
                            <button className="quantity-stepper-button" onClick={increment} aria-label="Increase quantity">+</button>
                        </div>
                        <span className="product-detail-total">Total: ${(price * count).toFixed(2)}</span>
                    </div>

                    <div className="product-detail-actions">
                        <button className="product-detail-button" onClick={addBasket}>Add to basket</button>
                        <button className="product-detail-button product-detail-button-outline">Save for later</button>
                    </div>

                    <ul className="product-detail-meta">
                        <li><span>Shipping</span>Free over $100</li>
                        <li><span>Returns</span>30 days</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default ProductDetail
