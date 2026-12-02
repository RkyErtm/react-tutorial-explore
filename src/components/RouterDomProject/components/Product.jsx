import { useNavigate } from 'react-router-dom';
import '../../../css/router-product.css';

function Product({ product }) {
    const { id, name, price } = product;
    const navigate = useNavigate();

    return (
        <div className="rp-card">
            <span className="rp-card-id">#{id}</span>
            <p className="rp-card-label">Product</p>
            <h3 className="rp-card-name">{name}</h3>
            <div className="rp-card-footer">
                <p className="rp-card-price">${price.toFixed(2)}</p>
                <button className="rp-button" onClick={() => navigate(`/product-details/${id}`)}>
                    View Details
                </button>
            </div>
        </div>
    )
}

export default Product
