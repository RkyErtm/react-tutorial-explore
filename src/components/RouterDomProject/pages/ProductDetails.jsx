import { useNavigate, useParams } from 'react-router-dom';
import products from '../../../data/products.json';
import '../../../css/router-product.css';

function ProductDetails() {
    const { id } = useParams();   // URL'deki :id değeri (her zaman string gelir)
    const navigate = useNavigate();   // Kodla sayfa değiştirmek için

    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="rp-page">
                <div className="rp-details rp-details-empty">
                    <h2>Product not found</h2>
                    <p>There is no product with id <code>{id}</code>.</p>
                    <button className="rp-button" onClick={() => navigate('/products')}>
                        Back to Products
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="rp-page">
            <button className="rp-back" onClick={() => navigate(-1)}>← Back</button>

            <div className="rp-details">
                <div className="rp-details-image">{product.name.charAt(0)}</div>

                <div className="rp-details-info">
                    <span className="rp-card-id rp-details-id">#{product.id}</span>
                    <p className="rp-card-label">Product Details</p>
                    <h1 className="rp-details-name">{product.name}</h1>
                    <p className="rp-details-price">${product.price.toFixed(2)}</p>
                    <p className="rp-details-description">{product.description}</p>
                    <p className="rp-details-color">Color: {product.color}</p>
                    <p className="rp-details-weight">Weight: {product.weight}</p>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails
