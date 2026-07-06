"use client";

import React, { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const ContactForm = () => {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email");
  const formRef = useRef(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    company: "",
    role: "",
    message: "",
  });

  useEffect(() => {
    if (emailParam) {
      setForm((prev) => ({ ...prev, email: emailParam }));
      if (formRef.current) {
        setTimeout(() => {
          formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
      }
    }
  }, [emailParam]);

  const [consent, setConsent] = useState(false);
  const [captcha, setCaptcha] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Basic validation
    if (!form.firstName || !form.lastName || !form.company || !form.role) {
      setError("These fields are required.");
      return;
    }

    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      toast.error("Please accept the consent to proceed.");
      return;
    }

    if (!captcha) {
      toast.error("Please verify that you are not a robot.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("https://crconidigital.com/backend/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, captcha }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        toast.success("Thank you! Your form has been submitted.");

        setForm({
          firstName: "",
          lastName: "",
          email: "",
          department: "",
          company: "",
          role: "",
          message: "",
        });

        setConsent(false);
        setCaptcha(null);
      } else {
        toast.error(data.error || "Submission failed.");
      }
    } catch (error) {
      toast.error("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form ref={formRef} className="space-y-4" onSubmit={handleSubmit}>
      {success && (
        <p className="text-green-600 font-semibold">
          ✅ We’ve received your message. We’ll contact you soon.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="First Name*"
          className="flex-grow bg-white py-3 ps-4 pe-14 border w-full border-gray-200 rounded"
          required
        />

        <input
          type="text"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Last Name*"
          className="flex-grow bg-white py-3 ps-4 pe-14 border w-full border-gray-200 rounded"
          required
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email*"
          className="flex-grow bg-white py-3 ps-4 pe-14 border w-full border-gray-200 rounded"
          required
        />

        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          className="flex-grow bg-white py-3 ps-4 pe-14 border w-full border-gray-200 rounded"
          required
        >
          <option value="" disabled>
            Inquiry type
          </option>
          <option value="Services">Our services</option>
          <option value="Proposal">Request for proposal or quote</option>
          <option value="Business">Other business enquiries</option>
        </select>

        <input
          type="text"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company / Organisation*"
          className="flex-grow bg-white py-3 ps-4 pe-14 border w-full border-gray-200 rounded"
          required
        />

        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
          placeholder="Your role / function*"
          className="flex-grow bg-white py-3 ps-4 pe-14 border w-full border-gray-200 rounded"
          required
        />
      </div>

      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        className="flex-grow bg-white py-3 ps-4 pe-14 min-h-36 border w-full border-gray-200 rounded"
        placeholder="How can we help you?*"
        required
      />

      {/* CONSENT */}
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1"
        />
        <p className="text-[16px] text-gray-600">
          I agree to the use or processing of information I provide here by
          Crconi Digital for the purpose of fulfilling this request and in
          accordance with{" "}
          <span className="text-dark underline">
            Crconi Digital’s{" "}
            <Link href="/privacy-policy"> Privacy Statement.</Link>
          </span>
        </p>
      </div>

      {/* CAPTCHA */}
      <ReCAPTCHA
        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
        onChange={(token) => setCaptcha(token)}
      />

      <button
        type="submit"
        disabled={loading}
        className="group btn btn-primary1 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit"}
        <span className="btn-primary1-icon">
          <i className="fa-solid fa-arrow-right"></i>
        </span>
      </button>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </form>
  );
};

export default ContactForm;
