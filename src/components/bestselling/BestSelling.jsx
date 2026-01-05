import React from 'react';
import './BestSelling.css';

function BestSelling() {
  const items = [
    { name: 'Cappuccino', description: 'Rich espresso with steamed milk and foam' },
    { name: 'Americano', description: 'Espresso with hot water for a smooth taste' },
    { name: 'Espresso', description: 'Strong and concentrated coffee shot' }
  ];

  return (
    <section id="menu" className="best-selling">
      <div className="container">
        <h2 className="section-title">Best Selling Items</h2>
        <div className="items-grid">
          {items.map((item, index) => (
            <div key={index} className="item-card">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <button className="btn order-btn">Order Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSelling;