import React from 'react'
import "./Home.css"
import logo from "../assets/logo-2.png"

const Home = () => {
  return (
    <section className="coming-card-wrap">
      <div className="coming-card" role="region" aria-label="Coming soon announcement">
        {logo && (
          <div className="coming-image">
            <img src={logo} alt="The Beautiful Gate Cafe logo" className="logo2" />
          </div>
        )}

        <div className="coming-content">
          <h2 className="coming-title">Coming Soon</h2>
          <p className="coming-text">
            We’re currently improving the site — think of it like a little repair period.
            New features and a refreshed look are on the way. Thanks for your patience —
            we’ll be back online soon with something special.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Home
