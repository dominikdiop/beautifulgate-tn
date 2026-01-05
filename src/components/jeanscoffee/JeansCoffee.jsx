import React from 'react';
import './JeansCoffee.css';
import coffee1 from "../../assets/sidibos3id.jpg"

function JeansCoffee() {
  return (
    <section id="about" className="jeans-coffee">
      <div className="container">
        <h2 className="section-title">The Beautiful Gate's Coffee</h2>
        <div className="jeans-content">
          <div className="jeans-text">
            <p>The Beautiful Gate is an upcoming café in Tunisia, created for people who take coffee seriously, not as a trend but as a ritual. We focus on quality beans, precise brewing, and a calm atmosphere where taste and experience matter more than noise and gimmicks. Every cup is crafted with intention, whether you’re stopping by for a quiet moment or meaningful conversation. We’re opening soon, and we’re not here to imitate what already exists—we’re here to raise the standard..</p>
          </div>
          <div className="jeans-image">
            <div className="image-placeholder">
              <img src={coffee1} alt='img' />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JeansCoffee;