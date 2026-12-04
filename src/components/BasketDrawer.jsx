import Drawer from '@mui/material/Drawer';
import { IoMdClose } from 'react-icons/io';
import { FiTrash2 } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { decreaseCount, increaseCount, removeFromBasket } from '../redux/slices/basketSlice';
import '../css/BasketDrawer.css';
import { showAlert } from '../redux/slices/appSlice';

function BasketDrawer({ open, toggle, products }) {
    const dispatch = useDispatch();
    const totalCount = products.reduce((total, product) => total + product.count, 0);
    const subtotal = products.reduce((total, product) => total + product.price * product.count, 0);

    const removeProduct = (product) => {
        dispatch(removeFromBasket(product.id));
        dispatch(showAlert({ message: `${(product.title).slice(0, 20)}... removed from basket`, severity: 'error' }));
    }

    return (
        <Drawer open={open} onClose={toggle} anchor="right" slotProps={{ paper: { className: 'basket-drawer' } }}>
            <div className="basket-drawer-header">
                <div>
                    <h2 className="basket-drawer-title">Your basket</h2>
                    <span className="basket-drawer-count">{totalCount} {totalCount === 1 ? 'item' : 'items'}</span>
                </div>
                <button className="basket-drawer-close" onClick={toggle} aria-label="Close basket">
                    <IoMdClose />
                </button>
            </div>

            {products.length === 0 ? (
                <div className="basket-drawer-empty">
                    <p className="basket-drawer-empty-title">Your basket is empty</p>
                    <p className="basket-drawer-empty-text">Add something you love from the collection.</p>
                    <button className="basket-drawer-button" onClick={toggle}>Continue shopping</button>
                </div>
            ) : (
                <>
                    <ul className="basket-drawer-list">
                        {products.map((product) => (
                            <li key={product.id} className="basket-item">
                                <div className="basket-item-image">
                                    <img src={product.image} alt={product.title} />
                                </div>
                                <div className="basket-item-info">
                                    <p className="basket-item-title">{product.title}</p>
                                    <span className="basket-item-meta">${product.price.toFixed(2)}</span>
                                    <div className="basket-item-stepper">
                                        <button
                                            onClick={() => dispatch(decreaseCount(product.id))}
                                            className="basket-item-stepper-button" disabled={product.count === 1} aria-label="Decrease quantity">&minus;</button>
                                        <span className="basket-item-stepper-value">{product.count}</span>
                                        <button
                                            onClick={() => dispatch(increaseCount(product.id))}
                                            className="basket-item-stepper-button" aria-label="Increase quantity">+</button>
                                    </div>
                                </div>
                                <div className="basket-item-side">
                                    <span className="basket-item-total">${(product.price * product.count).toFixed(2)}</span>
                                    <button className="basket-item-remove" onClick={() => removeProduct(product)} aria-label="Remove from basket">
                                        <FiTrash2 />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="basket-drawer-footer">
                        <div className="basket-drawer-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="basket-drawer-row basket-drawer-row-muted">
                            <span>Shipping</span>
                            <span>{subtotal >= 100 ? 'Free' : 'Calculated at checkout'}</span>
                        </div>
                        <button className="basket-drawer-button">Checkout</button>
                    </div>
                </>
            )}
        </Drawer>
    )
}

export default BasketDrawer
