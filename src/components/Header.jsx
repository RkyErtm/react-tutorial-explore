import '../css/Header.css';
import { CiShoppingBasket } from "react-icons/ci";
import { IoMdMoon } from "react-icons/io";
import { CiLight } from "react-icons/ci";
import { useEffect, useState } from 'react';

function Header() {
    const [isDark, setIsDark] = useState(false);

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

            <p className="header-tagline">Ruukie / Studio Goods</p>

            <nav className="header-nav">
                <a href="#" className="header-nav-link">Collection</a>
                <a href="#" className="header-nav-link header-nav-link-muted">About</a>
            </nav>

            <div className="header-icon">
                <CiShoppingBasket className="header-nav-icon" />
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
