import React from 'react';
import './AboutUs.css';
import mdina from "../../assets/mdina.jpg"

function AboutUs() {
  return (
    <section className="about-us">
      <div className="container">
        <div className="about-hero">
          <h1>About Tunisian Coffee Culture</h1>
          <p className="subtitle">Where Tradition Meets Modernity</p>
          <div className="divider"></div>
        </div>

        <div className="about-content">
          <div className="about-image">
            <div className="image-placeholder">
              <img src={mdina} alt='img' />
            </div>
          </div>
          
          <div className="about-text">
            <h2>We Are A Cultural Coffee in Tunisia</h2>
            <p>
              At The Beautiful Gate, we are more than just a coffee shop - we are a cultural institution 
              celebrating Tunisia's rich heritage of coffee tradition. Nestled in the heart of Tunisia, 
              we blend centuries-old brewing techniques with modern coffee artistry.
            </p>
            <p>
              Our journey began with a vision to create a space where the ancient Tunisian coffee rituals 
              meet contemporary café culture. We source our beans from local Tunisian farmers in the 
              fertile regions of the north, supporting sustainable agriculture and preserving traditional 
              farming methods passed down through generations.
            </p>
            <p>
              Every cup we serve tells a story - a story of Tunisian hospitality, warm conversations 
              in the medina, and the aromatic spices that define our unique coffee blends. Our baristas 
              are trained in both traditional Tunisian coffee preparation and modern specialty coffee 
              techniques, ensuring each beverage is a perfect fusion of heritage and innovation.
            </p>
          </div>
        </div>

        <div className="cultural-elements">
          <div className="culture-card">
            <div className="culture-icon">☕</div>
            <h3>Traditional Tunisian Coffee</h3>
            <p>Experience authentic Tunisian coffee prepared the traditional way with cardamom and local spices</p>
          </div>
          
          <div className="culture-card">
            <div className="culture-icon">🏺</div>
            <h3>Heritage Ceramics</h3>
            <p>Served in handcrafted Tunisian pottery from Nabeul, each piece tells its own story</p>
          </div>
          
          <div className="culture-card">
            <div className="culture-icon">🎶</div>
            <h3>Cultural Evenings</h3>
            <p>Weekly Malouf music nights and poetry readings celebrating Tunisian arts</p>
          </div>
        </div>

        <div className="mission-section">
          <h2>Our Mission</h2>
          <p>
            To preserve and promote Tunisian coffee culture while creating a welcoming space for 
            community gatherings, cultural exchange, and the appreciation of quality coffee. We 
            believe in connecting people through the shared experience of coffee, just as our 
            ancestors did in the traditional Tunisian cafés.
          </p>
          <p className="signature">— Coffee The Beautiful Gate Team</p>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;