import products from '../../../data/products.json';
import Product from '../components/Product';

function Products() {
  return (
    <div className="rp-page">
      <h1 className="rp-page-title">Products <span className="text-sm">({products.length})</span></h1>
      <div className="rp-grid">
        {
          products.map((product) => (<Product key={product.id} product={product} />))
        }
      </div>
    </div>
  )
}

export default Products
