import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiSearch } from 'react-icons/fi';
import { getAllProducts } from '../redux/slices/productSlice';
import Product from './Product';

function ProductList() {
    const [searchTerm, setSearchTerm] = useState('');
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.product);
    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch])
    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) || product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <section className="product-section">
            <div className="product-toolbar">
                <div>
                    <span className="product-toolbar-eyebrow">Ruukie / Studio Goods</span>
                    <h2 className="product-toolbar-title">
                        Collection <span className="product-toolbar-count">{filteredProducts.length}</span>
                    </h2>
                </div>

                <label className="product-search">
                    <FiSearch className="product-search-icon" />
                    <input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        type="search"
                        className="product-search-input"
                        placeholder="Search the collection"
                        aria-label="Search products"
                    />
                </label>
            </div>

            <div className="product-list">
                {filteredProducts.map((product) => (
                    <Product key={product.id} product={product} />
                ))}
            </div>

            {filteredProducts.length === 0 && searchTerm && (
                <p className="product-empty">No products match "{searchTerm}"</p>
            )}
        </section>
    )
}

export default ProductList
