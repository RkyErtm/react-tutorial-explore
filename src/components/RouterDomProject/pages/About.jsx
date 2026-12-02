import { NavLink, useLocation, useOutlet } from "react-router-dom"
import "../../../css/about.css"

function About() {
    const location = useLocation(); // O anki URL bilgisini verir
    const outlet = useOutlet();     // Aktif child route'un elementini verir, yoksa null

    return (
        <div className="about">
            {/* Parent (About) alanı: her child route'ta sabit kalır */}
            <div className="about-parent">
                <span className="about-badge">Parent Route: /about</span>
                <h1 className="about-title">About</h1>
                <p className="about-url">
                    Current URL: <code>{location.pathname}</code>
                </p>

                <nav className="about-tabs">
                    <NavLink to="employee" className="about-tab">Employee About</NavLink>
                    <NavLink to="company" className="about-tab">Company About</NavLink>
                </nav>
            </div>

            {/* Outlet alanı: URL'e göre child route'un component'i buraya gelir */}
            <div className="about-outlet">
                <span className="about-badge about-badge-child">&lt;Outlet /&gt;</span>
                {outlet ? (
                    outlet
                ) : (
                    <p className="about-empty">
                        Select a tab. The selected child route's component will appear here.
                    </p>
                )}
            </div>
        </div>
    )
}

export default About
