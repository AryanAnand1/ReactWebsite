import { useRef, useEffect } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const ref = useRef();

  useEffect(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: "power3.out",
    });
  }, []);

  return (
    <section ref={ref} className="hero">
      Welcome to Interior Design Showcase
    </section>
  );
}
