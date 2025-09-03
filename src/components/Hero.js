import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef();
  const titleRef = useRef();
  const subtitleRef = useRef();
  const backgroundRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial hero entrance animation
      const tl = gsap.timeline();
      
      tl.from(titleRef.current, {
        opacity: 0,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      .from(subtitleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
      }, "-=0.8");

      // Background parallax effect
      gsap.to(backgroundRef.current, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Title fade and scale on scroll
      gsap.to(titleRef.current, {
        opacity: 100,
        scale: 1,
        y: 100,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        }
      });

      // Subtitle slide effect
      gsap.to(subtitleRef.current, {
        opacity: 0,
        y: -30,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "center top",
          scrub: 1,
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero">
      <div ref={backgroundRef} className="hero-background"></div>
      
      <div className="hero-content">
        <h1 ref={titleRef} className="hero-title">
          Interior Design
          <span className="hero-accent">Showcase</span>
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          Transform your space with premium window treatments
        </p>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
}