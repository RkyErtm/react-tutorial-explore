import { useNavigate } from 'react-router-dom';
import '../css/Product.css';

function Product({ product }) {
    const { id, title, price, description, category, image } = product;

    const navigate = useNavigate();

    return (
        <article className="product-card">
            <div className="product-card-image">
                <img src={image} alt={title} />
            </div>

            <div className="product-card-body">
                <span className="product-card-number">{String(id).padStart(2, '0')}</span>
                <h3 className="product-card-title">{title}</h3>
                <p className="product-card-category">{category}</p>
                <p className="product-card-description">{description}</p>
            </div>

            <div className="product-card-footer">
                <span className="product-card-price">${price.toFixed(2)}</span>
                <button className="product-card-button" onClick={() => navigate(`/product-detail/${id}`)}>View details</button>
            </div>
        </article>
    )
}

export default Product
