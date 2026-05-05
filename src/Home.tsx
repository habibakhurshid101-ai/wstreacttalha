import React from "react";
import "./index.css";

const Home: React.FC = () => {
  return (
    <>
      {/* Header */}
      <header className="container">
        <nav>
          <ul className="nav-list">
            <li><a href="#">Home</a></li>
            <li><a href="#">Listings</a></li>
            <li><a href="#">Details</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Main */}
      <main>

        {/* Intro Section */}
        <section id="intro" className="card">
          <h1>Welcome to Our Real Estate Agency</h1>
          <p>
            Find your dream home with us. We offer a wide range of properties to suit your needs.
          </p>
          <p>
            Explore our listings and contact us for more information.
          </p>
        </section>

        {/* Featured Property */}
        <section className="card">
          <h2>Featured Property</h2>
          <img
            src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
            alt="Luxury House"
          />
          <p>Luxury modern house in a prime location.</p>
        </section>

        {/* Top Listings */}
        <section className="card">
          <h2>Top Listings</h2>

          <div className="listing">
            <img
              src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c"
              alt="House 1"
            />
            <p>Modern Villa - Islamabad</p>
          </div>

          <div className="listing">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="House 2"
            />
            <p>Luxury Apartment - Karachi</p>
          </div>

          <div className="listing">
            <img
              src="https://images.unsplash.com/photo-1592595896551-12b371d546d5"
              alt="House 3"
            />
            <p>Family Home - Lahore</p>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="container">
        <p>&copy; 2026 Real Estate Agency. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Home;