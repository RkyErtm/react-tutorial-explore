import React from 'react'
import '../../../css/pages.css'

function Home() {
  return (
    <div className="page">
      <section className="home-hero">
        <h1>Welcome to MyApp</h1>
        <p>A small demo site built with React and React Router. Use the menu above to move between pages.</p>
        <span className="home-button">Get Started</span>
      </section>

      <section className="home-features">
        <div className="home-feature">
          <div className="home-feature-icon">⚡</div>
          <h3>Fast</h3>
          <p>Pages change without reloading the browser.</p>
        </div>
        <div className="home-feature">
          <div className="home-feature-icon">🧭</div>
          <h3>Easy Navigation</h3>
          <p>A simple menu that highlights the page you are on.</p>
        </div>
        <div className="home-feature">
          <div className="home-feature-icon">🧩</div>
          <h3>Nested Pages</h3>
          <p>The About page shows child pages inside it.</p>
        </div>
      </section>
    </div>
  )
}

export default Home
