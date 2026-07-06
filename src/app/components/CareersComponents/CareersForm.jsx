"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";

const CareersForm = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [resume, setResume] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [consent, setConsent] = useState(false);
  const [captcha, setCaptcha] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error(
        "Please check your file size and make sure it is under 10MB and try again."
      );
      return;
    }

    setResume(file);
    setIsUploading(true);
    setUploadProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        setIsUploading(false);
      }
    }, 100);
  };

  const handleDeleteResume = () => {
    setResume(null);
    setUploadProgress(0);
    setIsUploading(false);

    // Reset file input value (important for re-uploading same file)
    const input = document.getElementById("resumeUpload");
    if (input) input.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.firstName || !form.lastName || !form.email || !form.department) {
      setError("These fields are required.");
      return;
    }

    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!resume) {
      toast.error("Please fill all required fields.");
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

    setLoading(true);

    const formData = new FormData();
    formData.append("firstName", form.firstName);
    formData.append("lastName", form.lastName);
    formData.append("email", form.email);
    formData.append("department", form.department);
    formData.append("captcha", captcha);
    formData.append("resume", resume);

    // ✅ CONSOLE FIX — VERIFY FORMDATA
    console.log("📦 FormData entries:");
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      const res = await fetch("https://crconidigital.com/backend/api/careers.php",  {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Submission failed.");
        setLoading(false);
        return;
      }

      console.log("API RESPONSE:", data);

      toast.success("Thank you! Your form has been submitted.");
      setSuccess(true);

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
      });

      setResume(null);
      setUploadProgress(0);
      setConsent(false);
      setCaptcha(null);
    } catch (err) {
      toast.error("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form id="digitbutton" className="space-y-4" onSubmit={handleSubmit}>
      {success && (
        <div className=" bg-green-100 text-green-800 rounded p-6 mb-4  border border-green-200">
          Your application has been submitted successfully!
        </div>  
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
          placeholder="Enter Your email*"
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
            Career Type
          </option>
          <option value="Services">Experienced professionals</option>
          <option value="Proposal">Early careers</option>
          <option value="Business">Students and Graduates</option>
        </select>
      </div>

      {/* RESUME */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Resumé *
        </label>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          {/* Hidden Input */}
          <input
            type="file"
            id="resumeUpload"
            accept=".doc,.docx,.pdf"
            onChange={handleResumeChange}
            className="hidden"
          />

          {/* Upload State */}
          {!resume && (
            <label
              htmlFor="resumeUpload"
              className="cursor-pointer flex flex-col items-center gap-2 text-primary-indigo"
            >
              <i className="fa-solid fa-cloud-arrow-up text-3xl"></i>
              <span className="font-medium">Upload document</span>
              <span className="text-sm text-gray-500">
                DOC, DOCX or PDF only
              </span>
            </label>
          )}

          {/* Uploaded State */}
          {resume && (
            <div className="flex items-center justify-between gap-3 bg-gray-50 px-4 py-3 rounded">
              <div className="flex items-center gap-2 text-green-600">
                <i className="fa-solid fa-check"></i>
                <span className="text-sm truncate">{resume.name}</span>
              </div>

              <button
                type="button"
                onClick={handleDeleteResume}
                className="text-red-500 hover:text-red-600"
                aria-label="Remove file"
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          )}
        </div>

       {isUploading && (
  <div className="mt-2 h-2 bg-gray-200 rounded">
    <div
      className="h-2 bg-green-500 rounded transition-all duration-300"
      style={{ width: `${uploadProgress}%` }}
    />
  </div>
)}

      </div>

      {/* CONSENT */}
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1"
        />
        <p className="text-sm text-gray-600">
          I agree to the use or processing of information I provide here by
          Crconi Digital for the purpose of fulfilling this request and in
          accordance with{" "}
          <Link
            href="/privacy-policy"
            className="text-primary-indigo underline"
          >
            Crconi Digital’s Privacy Policy
          </Link>
          .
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

export default CareersForm;
