import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSection({ text, className }) {
  const ref = useRef();

  useEffect(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 100,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%",
        end: "top 50%",
        scrub: true,
      },
    });
  }, []);

  return (
    <section ref={ref} className={className}>
      {text}
    </section>
  );
}
