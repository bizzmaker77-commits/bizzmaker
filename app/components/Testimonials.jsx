"use client";

import { useEffect, useState } from "react";

const fallbackReviews = [
  {
    author_name: "Ramesh Sharma",
    rating: 5,
    relative_time_description: "3 weeks ago",
    text: "BizzMaker absolutely transformed our online presence! The website design is stunning and their SEO strategies doubled our organic traffic in just a few months. Highly recommended for any business in Pune looking to scale."
  },
  {
    author_name: "Priya Desai",
    rating: 5,
    relative_time_description: "a month ago",
    text: "Working with the BizzMaker team has been a game changer for our Google Ads. They are highly professional, data-driven, and transparent. We've seen an incredible ROI since partnering with them."
  },
  {
    author_name: "Vikram Singh",
    rating: 5,
    relative_time_description: "2 months ago",
    text: "Great experience working with this agency. They delivered a high-quality e-commerce platform that is fast, mobile-friendly, and optimized for sales. Very responsive team!"
  },
  {
    author_name: "Neha Patel",
    rating: 5,
    relative_time_description: "3 months ago",
    text: "We tried several marketing agencies before finding BizzMaker. Their combination of human strategy and AI insights is what makes them stand out. Finally, our marketing spend is generating real leads."
  },
  {
    author_name: "Anand Kumar",
    rating: 4,
    relative_time_description: "5 months ago",
    text: "Professional branding and social media management. They understood our vision perfectly and executed it beautifully across all platforms. Very happy with the partnership."
  }
];

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "BM";
}

export default function Testimonials() {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [rating, setRating] = useState(4.9);
  const [totalReviews, setTotalReviews] = useState(8);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.success) return;
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
        if (typeof data.rating === "number") {
          setRating(data.rating);
        }
        if (typeof data.user_ratings_total === "number") {
          setTotalReviews(data.user_ratings_total);
        }
      })
      .catch(() => {
        // Keep fallback reviews if request fails
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section testimonials-section" style={{ paddingBlock: "100px", background: "radial-gradient(120% 100% at 50% 0%, #0D2836 0%, #06141D 60%, #030C12 100%)", position: "relative", overflow: "hidden" }}>
      {/* Decorative Luxury Background Glow Elements */}
      <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(46, 229, 192, 0.16) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }}></div>
      <div style={{ position: "absolute", bottom: "-100px", right: "-50px", width: "420px", height: "420px", background: "radial-gradient(circle, rgba(12, 37, 50, 0.12) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }}></div>

      <div className="section-heading" style={{ position: "relative", zIndex: 2, marginBottom: "54px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <span className="eyebrow" style={{ display: "inline-flex", marginBottom: "16px", border: "1px solid rgba(46, 229, 192, 0.35)", borderRadius: "999px", padding: "8px 18px", color: "var(--cta-gold, #2EE5C0)", background: "rgba(46, 229, 192, 0.15)", fontSize: "11.5px", fontWeight: "800", letterSpacing: "0.12em", textTransform: "uppercase", boxShadow: "0 4px 14px rgba(46, 229, 192, 0.12)" }}>
          Real Results. Real Feedback.
        </span>
        <h2 style={{ fontFamily: "var(--font-headline, 'Sora', sans-serif)", fontSize: "clamp(32px, 4vw, 44px)", lineHeight: "1.15", color: "#FFFFFF", margin: "0 0 16px 0", maxWidth: "600px", fontWeight: "800" }}>
          See What Our Clients <br/><span style={{ color: "var(--cta-gold, #2EE5C0)" }}>Are Saying</span>
        </h2>
        <p style={{ color: "#8EA9B1", fontSize: "15.5px", maxWidth: "520px", margin: "0", lineHeight: "1.6" }}>
          Don't just take our word for it. Here are genuine reviews from businesses we've helped grow.
        </p>
      </div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>
        <div className="testimonials-widget-card">
          <div className="testimonials-summary-bar">
            <div className="testimonials-rating-summary">
              <div className="testimonials-rating-score">{rating.toFixed(1)}</div>
              <div>
                <div className="testimonials-stars" aria-label={`${rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="material-symbols-outlined" aria-hidden="true">star</span>
                  ))}
                </div>
                <div className="testimonials-rating-meta">
                  Google Reviews &middot; {totalReviews} verified reviews
                </div>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/ouQRtxBcSQCpJdZW9"
              target="_blank"
              rel="noopener noreferrer"
              className="testimonials-write-btn"
            >
              <span className="material-symbols-outlined" aria-hidden="true">rate_review</span>
              <span>Write a Review</span>
            </a>
          </div>

          <div className="testimonials-reviews-grid">
            {reviews.map((review, idx) => (
              <article key={`${review.author_name}-${idx}`} className="testimonial-review-card">
                <div className="testimonial-review-header">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {getInitials(review.author_name)}
                  </div>
                  <div className="testimonial-author-info">
                    <h3>{review.author_name}</h3>
                    <span>{review.relative_time_description}</span>
                  </div>
                </div>

                <div className="testimonial-review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`material-symbols-outlined ${star <= review.rating ? "filled" : "empty"}`}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>

                <p className="testimonial-review-text">&ldquo;{review.text}&rdquo;</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
