import React from "react";

export default function Banner({ title, subtitle }) {
  return (
    <section className="bg-[url('/assets/images/bg/header-img9.png')] bg-cover bg-center pt-36 min-h-[20rem] text-white text-center relative">
      <div className="bg-black/60 absolute inset-0 z-0"></div>
      <div className="relative z-10 container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">{title}</h1>
        {subtitle && <p className="text-lg text-white opacity-80">{subtitle}</p>}
      </div>
    </section>
  );
}
