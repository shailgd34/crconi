import Link from "next/link";
import React from "react";

export default function ReadMoreButton({ href = "#", label = "Read More", delay = "2000", style = "btn-primary1" }) {
  return (
    <div
      className="mt-4 flex flex-wrap gap-2 relative"
      data-aos="slide-down"
      data-aos-delay={delay}
    >
      <Link href={href} className={`group btn ${style}`}>
        {label}
        <span className={`${style}-icon`}>
          <i className="fa-solid fa-arrow-right"></i>
        </span>
      </Link>
    </div>
  );
}
