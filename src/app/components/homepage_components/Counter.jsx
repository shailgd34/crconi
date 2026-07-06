"use client";
import { useEffect, useState } from "react";

export default function Counter({ value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!value || typeof value !== "string") {
      setCount(value ?? 0); // fallback for undefined/null
      return;
    }

    const number = parseInt(value);
    const suffix = value.replace(String(number), ""); // safe replace

    if (isNaN(number)) {
      setCount(value); // fallback to raw value
      return;
    }

    let start = 0;
    const duration = 1000;
    const stepTime = 10;
    const step = Math.ceil(number / (duration / stepTime));

    const timer = setInterval(() => {
      start += step;
      if (start >= number) {
        clearInterval(timer);
        setCount(`${number}${suffix}`);
      } else {
        setCount(`${start}${suffix}`);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
}
