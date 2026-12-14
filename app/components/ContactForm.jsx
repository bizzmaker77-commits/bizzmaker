"use client";

import React, { useState } from "react";
import { isValidEmail, isValidMobileNumber, isValidName } from "../../lib/validation";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      const cleaned = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData((prev) => ({ ...prev, [name]: cleaned }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validations
    if (!isValidName(formData.name)) {
      setStatus("error");
      setErrorMessage("Please enter a valid name (at least 2 letters).");
      return;
    }
    if (!isValidEmail(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address with a domain (e.g. user@domain.com).");
      return;
    }
    if (!isValidMobileNumber(formData.phone)) {
      setStatus("error");
      setErrorMessage("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      // Submit enquiry via internal API route (which handles CRM forwarding + Google Sheets + WhatsApp)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          source: "Website (aidigital.biz)"
        })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong while submitting your enquiry.");
      }

      setStatus("success");
      
      // Push event to Google Tag Manager
      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "contact_form_success",
          userName: formData.name,
          userEmail: formData.email,
          userPhone: formData.phone,
          selectedService: formData.service,
          message: formData.message,
          source: "Website (aidigital.biz)"
        });
      }

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });
    } catch (err) {
      console.error("Failed to submit enquiry:", err);
      setStatus("error");
      setErrorMessage(err.message || "Connection error. Please try again later.");
    }
  };

  return (
    <div className="contact-card">
      <span className="contact-label">Contact Us</span>
      <h2>Let's build something great together</h2>
      <p>Tell us about your project and we'll respond within one business day.</p>
      
      {status === "success" && (
        <div style={{
          backgroundColor: "#F0FDF4",
          border: "1px solid #BBF7D0",
          color: "#166534",
          padding: "16px",
          borderRadius: "8px",
          fontSize: "14px",
          fontWeight: "600",
          textAlign: "center",
          marginBottom: "16px"
        }}>
          Thank you! Your enquiry has been received. Our sales team will contact you shortly.
        </div>
      )}

      {status === "error" && (
        <div style={{
          backgroundColor: "#FEF2F2",
          border: "1px solid #FEE2E2",
          color: "#991B1B",
          padding: "16px",
          borderRadius: "8px",
          fontSize: "14px",
          fontWeight: "600",
          textAlign: "center",
          marginBottom: "16px"
        }}>
          Error: {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          aria-label="Your name"
          placeholder="Your name"
          required
          disabled={status === "submitting"}
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          aria-label="Email address"
          placeholder="Email address"
          type="email"
          required
          disabled={status === "submitting"}
        />
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          aria-label="Phone"
          placeholder="Phone"
          required
          disabled={status === "submitting"}
        />
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          aria-label="Service of interest"
          required
          disabled={status === "submitting"}
        >
          <option value="" disabled>Service of interest</option>
          <option value="Google Ads Management (₹7,500)">Google Ads Management (₹7,500)</option>
          <option value="Meta Ads (₹3,500)">Meta Ads - FB & Instagram (₹3,500)</option>
          <option value="Performance Marketing - Meta (₹5,000)">Performance Marketing - Meta (₹5,000)</option>
          <option value="Performance Marketing - Google (₹10,000)">Performance Marketing - Google (₹10,000)</option>
          <option value="Reel Shoot (Starting ₹6,000)">Reel Shoot (Starting ₹6,000)</option>
          <option value="AI Videos (Starting ₹599)">AI Videos (Starting ₹599)</option>
          <option value="Social Media Graphics - 10 Posts (₹500)">Social Media Graphics - 10 Posts (₹500)</option>
          <option value="Website Development (Starting ₹5,000)">Website Development (Starting ₹5,000)</option>
          <option value="Brand Development Program (Starting ₹20,000)">Brand Development Program (Starting ₹20,000)</option>
        </select>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          aria-label="Project brief"
          placeholder="Tell us about your project"
          rows="5"
          required
          disabled={status === "submitting"}
        />
        <div className="contact-actions">
          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending..." : "Send message"}
          </button>
          <a
            href="tel:+919096090701"
            className="contact-action-btn contact-call-btn"
            aria-label="Call +91 9096090701"
          >
            <span className="material-symbols-outlined" aria-hidden="true">call</span>
            <span>Call Now</span>
          </a>
          <a
            href="https://wa.me/919096090701?text=Hi%20BizzMaker!%20I%20would%20like%20to%20discuss%20my%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-btn contact-whatsapp-btn"
            aria-label="Chat on WhatsApp"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
