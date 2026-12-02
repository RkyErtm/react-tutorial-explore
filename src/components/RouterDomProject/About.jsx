import { NavLink, useLocation, useOutlet } from "react-router-dom"
import '../../css/about.css'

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
                    Şu anki adres: <code>{location.pathname}</code>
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
                        Bir sekme seç. Seçilen child route'un component'i bu alanda görünecek.
                    </p>
                )}
            </div>
        </div>
    )
}

export default About
