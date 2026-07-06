"use client";

import React, { useState, useEffect } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show preloader briefly, then trigger fade out transition
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1000);

    // Completely unmount after transition completes
    const unmountTimer = setTimeout(() => {
      setVisible(false);
    }, 1600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader-container ${fadeOut ? "fade-out" : ""}`}>
      <div className="relative flex flex-col items-center justify-center">
        {/* Concentric Loader Wrapper */}
        <div className="preloader-loader-wrapper">
          {/* Outer Ring */}
          <div className="preloader-outer-ring"></div>
          
          {/* Inner Ring */}
          <div className="preloader-inner-ring"></div>
          
          {/* Glassmorphic Logo Container */}
          <div className="preloader-logo-wrap">
            <img
              src="/crconidigital.png"
              alt="Crconi Digital Logo"
              className="preloader-logo"
            />
          </div>
        </div>

        {/* Shimmering Loading Text */}
        <div className="preloader-text-wrap">
          <span className="preloader-text">Loading</span>
          <span className="preloader-dot"></span>
          <span className="preloader-dot"></span>
          <span className="preloader-dot"></span>
        </div>
      </div>
    </div>
  );
}
