import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export const animateTextAnimeStyle3 = () => {
  const elements = document.querySelectorAll(".text-anime-style-3");
  const second = document.querySelector(".text-anime-style-3-second");

  elements.forEach((element) => {
    if (element.animation) {
      element.animation.progress(1).kill();
      element.split?.revert?.();
    }

    const split = new SplitType(element, {
      types: "lines, words, chars",
      lineClass: "split-line",
    });

    gsap.set(element, { perspective: 400 });
    gsap.set(split.chars, { opacity: 0, x: 50 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top 90%",
      },
    });

    // First heading animation
    tl.to(split.chars, {
      x: 0,
      opacity: 1,
      duration: 0.9,
      ease: "back.out(1.7)",
      delay: 0.3,
      stagger: 0.04,
    });

    // Animate second heading after the first finishes
    if (second) {
      const secondSplit = new SplitType(second, {
        types: "lines, words, chars",
        lineClass: "split-line",
      });

      gsap.set(second, { perspective: 400 });
      gsap.set(secondSplit.chars, { opacity: 0, y: 50 });

      tl.to(secondSplit.chars, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.04,
      });
    }

    element.split = split;
  });
};
