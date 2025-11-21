import React from 'react';
import officeImage from '../src/assets/office-team.jpg';

export default function CompanyOverview() {
  return (
    <section className="company-overview">
      <div className="overview-content">
        <div className="text-section">
          <h2>About Our Company</h2>
          <p>
            At <strong>Optimal Dynamics</strong>, we deliver cutting-edge AI-driven logistics
            solutions that optimize routes, minimize costs, and empower smarter
            decision-making for trucking and supply chain companies worldwide.
          </p>
          <button className="learn-more-btn">Learn More →</button>
        </div>
        <div className="image-section">
          <img src={officeImage} alt="Our Team" />
        </div>
      </div>
    </section>
  );
}
