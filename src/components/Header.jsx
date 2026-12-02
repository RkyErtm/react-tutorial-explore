import '../css/Header.css';

function Header() {
    return (
        <header className="header">
            <a href="/" className="header-logo">
                ruukie<span className="header-logo-accent">.wear</span>
            </a>

            <p className="header-tagline">Ruukie / Studio Goods</p>

            <nav className="header-nav">
                <a href="#" className="header-nav-link">Collection</a>
                <a href="#" className="header-nav-link header-nav-link-muted">About</a>
                <a href="#" className="header-nav-link">Bag (0)</a>
            </nav>
        </header>
    )
}

export default Header
