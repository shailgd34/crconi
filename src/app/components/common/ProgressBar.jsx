"use client";
import React, { useState, useRef, useEffect } from "react";

const ProgressBarComponent = ({ max }) => {
  const [counted, setCounted] = useState(0);
  const targetElement = useRef(null);

  const startCountup = () => {
    const intervalId = setInterval(() => {
      setCounted((prevCounted) => {
        const newCounted = prevCounted + 1;
        if (newCounted >= max) {
          clearInterval(intervalId);
        }
        return newCounted;
      });
    }, 2000 / max);
  };

  useEffect(() => {
    const handleIntersection = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCountup();
          observer.unobserve(entry.target);
        }
      });
    };

    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    if (targetElement.current) {
      observer.observe(targetElement.current);
    }

    return () => {
      if (targetElement.current) {
        observer.unobserve(targetElement.current);
      }
    };
  }, [max]);

  // SVG circle arc length (half-circle circumference)
  const radius = 40;
  const circumference = Math.PI * radius;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        width="130"
        height="80"
        viewBox="0 0 100 60"
        ref={targetElement}
        className="mb-2"
      >
        <defs>
          <linearGradient id="rainbow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>

        {/* Background semi-circle */}
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke="#f3f3f3"
          strokeWidth="10"
        />

        {/* Foreground progress arc */}
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke="url(#rainbow)"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - counted / 100)}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.3s ease-out" }}
        />
      </svg>

      <div className="!text-[2.25rem] counter !leading-[1.4] font-semibold !mb-0 whitespace-nowrap absolute top-6">
        {counted}<span className="text-[1rem] font-medium">%</span>
      </div>
      
    </div>
  );
};

export default ProgressBarComponent;
