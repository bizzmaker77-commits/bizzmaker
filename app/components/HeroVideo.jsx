"use client";

import React from "react";

export default function HeroVideo() {
  return (
    <section className="modern-hero-section" aria-label="BizzMaker Header">
      {/* Top Ambient Glow */}
      <div className="modern-hero-ambient-glow" aria-hidden="true" />

      <div className="modern-hero-container">

        {/* 2. Main High-Converting Headline (H1) */}
        <h1 className="modern-hero-title reveal delay-100">
          Scale Your Business with <br />
          <span className="modern-hero-gradient-text">High-ROI Digital Marketing</span>
        </h1>

        {/* 3. Persuasive Subheading */}
        <p className="modern-hero-subtitle reveal delay-150">
          BizzMaker builds high-intent Google Search &amp; P-Max campaigns, laser-targeted Meta Ads,
          conversion-optimized websites, and viral reel production engineered to lower CAC and maximize your ROAS.
        </p>

        {/* 4. Action CTA */}
        <div className="modern-hero-cta-group reveal delay-200">
          <a href="/pricing" className="modern-hero-btn-primary">
            <span className="material-symbols-outlined">rocket_launch</span>
            Explore Growth Plans &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
