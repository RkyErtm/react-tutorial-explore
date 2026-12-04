import '../css/Header.css';
import { CiShoppingBasket } from "react-icons/ci";
import { IoMdMoon } from "react-icons/io";
import { CiLight } from "react-icons/ci";
import { useEffect, useState } from 'react';
import { Badge, IconButton } from '@mui/material';
import { useSelector } from 'react-redux';
import BasketDrawer from './BasketDrawer';

function Header() {
    const [isDark, setIsDark] = useState(false);
    const [openDrawer, setOpenDrawer] = useState(false);
    const { products } = useSelector((store) => store.basket);
    const basketCount = products.reduce((total, product) => total + product.count, 0);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    }, [isDark]);

    const changeTheme = () => {
        setIsDark(!isDark);
    }

    return (
        <header className="header">
            <a href="/" className="header-logo">
                ruukie<span className="header-logo-accent">.store</span>
            </a>

            <div className="header-icon">
                <IconButton aria-label={`Basket, ${basketCount} items`} onClick={() => setOpenDrawer(true)}>
                    <Badge badgeContent={basketCount} color="primary">
                        <CiShoppingBasket className="header-nav-icon" />
                    </Badge>
                </IconButton>
                <BasketDrawer open={openDrawer} toggle={() => setOpenDrawer(false)} products={products} />
                {
                    isDark ?
                        (<CiLight className="header-nav-icon" onClick={changeTheme} />) :
                        (<IoMdMoon className="header-nav-icon" onClick={changeTheme} />)
                }
            </div>
        </header>
    )
}

export default Header
