import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import SplitType from "split-type";
import VanillaTilt from "vanilla-tilt";
import { ArrowUpRight, Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);


function ParticleField() {
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;
    let animationId;
    let geometry;
    let material;
    let points;
    let resizeHandler;
    let pointerHandler;
    let leaveHandler;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 24;

      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);

      const count = 520;
      const positions = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 48;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 32;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
        sizes[i] = Math.random() * 1.4 + 0.35;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
      material = new THREE.PointsMaterial({
        color: 0xd6ae4e,
        size: 0.075,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      points = new THREE.Points(geometry, material);
      scene.add(points);

      const pointer = { x: 0, y: 0 };
      pointerHandler = (event) => {
        pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
        pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
      };
      leaveHandler = () => { pointer.x = 0; pointer.y = 0; };
      resizeHandler = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("pointermove", pointerHandler, { passive: true });
      window.addEventListener("pointerleave", leaveHandler);
      window.addEventListener("resize", resizeHandler);

      const clock = new THREE.Clock();
      const render = () => {
        const elapsed = clock.getElapsedTime();
        points.rotation.y = elapsed * 0.018 + pointer.x * 0.045;
        points.rotation.x = Math.sin(elapsed * 0.12) * 0.035 + pointer.y * 0.035;
        renderer.render(scene, camera);
        animationId = requestAnimationFrame(render);
      };
      render();
    } catch (error) {
      // Keep the website usable if WebGL is unavailable on the device.
      canvas.classList.add("webgl-unavailable");
    }

    return () => {
      cancelAnimationFrame(animationId);
      if (pointerHandler) window.removeEventListener("pointermove", pointerHandler);
      if (leaveHandler) window.removeEventListener("pointerleave", leaveHandler);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (renderer) renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}

function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useLayoutEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const move = (event) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    };
    const down = () => document.body.classList.add("cursor-down");
    const up = () => document.body.classList.remove("cursor-down");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.body.classList.remove("cursor-down");
    };
  }, []);

  return (
    <>
      <span ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <span ref={cursorRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

function Bottle({ variant = "jamun", className = "" }) {
  return (
    <div className={`bottle-wrap ${variant} ${className}`} aria-label={`${variant} vodka bottle`}>
      <div className="bottle-shadow" />
      <div className="bottle">
        <div className="cap"><i /></div>
        <div className="neck" />
        <div className="shoulders" />
        <div className="bottle-body">
          <div className="glass-shine" />
          <div className="label">
            <span className="label-kicker">KALAGHODA</span>
            <span className="horse-mark">♞</span>
            <strong>{variant === "jamun" ? "JAMUN" : "MANGO"}</strong>
            <small>VODKA</small>
            <span className="label-rule" />
            <em>INDIAN FLAVOUR<br />CANADIAN SPIRIT</em>
            <span className="label-bottom">40% ALC/VOL · 750 ML</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = ["Story", "Jamun", "Mango", "Collection", "Cocktails", "Partners"];
  return (
    <header className="nav">
      <a className="wordmark" href="#home">KALAGHODA<span>®</span></a>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
        <a className="nav-cta" href="#partners">Explore <ArrowUpRight size={14}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}


const carouselSlides = [
  { eyebrow: "01 / THE ORIGINAL", title: "JAMUN", note: "Deep in colour. Bold in character.", variant: "jamun", meta: "INDIAN FRUIT · SIGNATURE POUR" },
  { eyebrow: "02 / SUN-KISSED", title: "MANGO", note: "A bright, ripe note with an easy finish.", variant: "mango", meta: "TROPICAL NOTES · SIGNATURE POUR" },
  { eyebrow: "03 / THE KALAGHODA WAY", title: "MAKE IT YOURS", note: "A spirit made for curious combinations and good company.", variant: "mix", meta: "GOOD TASTE TRAVELS" }
];

function SignatureCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  const dragStart = useRef(null);
  const count = carouselSlides.length;

  const move = (direction) => setActive((current) => (current + direction + count) % count);

  useLayoutEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => move(1), 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  useLayoutEffect(() => {
    if (!trackRef.current) return;
    const cards = trackRef.current.querySelectorAll(".signature-card");
    gsap.fromTo(cards, { opacity: 0.65, y: 22, filter: "blur(3px)" }, {
      opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75, stagger: 0.055, ease: "power3.out", overwrite: true
    });
  }, [active]);

  const startDrag = (event) => { dragStart.current = event.clientX; };
  const endDrag = (event) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    dragStart.current = null;
  };

  return (
    <section className="signature-section" id="collection" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="signature-heading">
        <SectionEyebrow>THE KALAGHODA COLLECTION</SectionEyebrow>
        <div className="signature-heading-row">
          <h2>Find your<br/><i>kind of spirit.</i></h2>
          <p>A closer look at the flavours, the craft and the moments that bring them together.</p>
        </div>
      </div>
      <div className="signature-stage" ref={trackRef} onPointerDown={startDrag} onPointerUp={endDrag} onPointerCancel={() => { dragStart.current = null; }}>
        {carouselSlides.map((slide, index) => {
          let offset = index - active;
          if (offset > 1) offset -= count;
          if (offset < -1) offset += count;
          const isActive = offset === 0;
          return (
            <article
              key={slide.title}
              className={`signature-card ${isActive ? "is-active" : ""} ${slide.variant === "mix" ? "mix-card" : ""}`}
              style={{ "--offset": offset, "--distance": Math.abs(offset) }}
              aria-hidden={!isActive}
            >
              <div className="signature-card-top"><span>{slide.eyebrow}</span><span>K / 0{index + 1}</span></div>
              <div className={`signature-visual ${slide.variant}`}>
                {slide.variant === "mix" ? (
                  <div className="mix-art">
                    <div className="mix-orbit orbit-a"/><div className="mix-orbit orbit-b"/>
                    <span className="mix-star">✳</span><span className="mix-leaf">✦</span>
                    <div className="mix-glass"><i/></div>
                  </div>
                ) : <Bottle variant={slide.variant} className="carousel-bottle" />}
              </div>
              <div className="signature-card-copy">
                <div><small>{slide.meta}</small><h3>{slide.title}</h3><p>{slide.note}</p></div>
                <span className="signature-card-mark">↗</span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="signature-controls">
        <div className="signature-count"><strong>0{active + 1}</strong><span>/ 0{count}</span></div>
        <div className="signature-dots" role="tablist" aria-label="Choose collection slide">
          {carouselSlides.map((slide, index) => (
            <button key={slide.title} className={active === index ? "active" : ""} onClick={() => setActive(index)} aria-label={`Show ${slide.title}`} aria-selected={active === index}/>
          ))}
        </div>
        <div className="signature-arrows">
          <button onClick={() => move(-1)} aria-label="Previous slide">←</button>
          <button onClick={() => move(1)} aria-label="Next slide">→</button>
        </div>
      </div>
      <div className="signature-progress"><span key={active} style={{ animationPlayState: paused ? "paused" : "running" }}/></div>
      <div className="signature-caption">DRAG · SWIPE · OR LET THE STORY UNFOLD</div>
    </section>
  );
}

function SectionEyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>;
}

export default function App() {
  const root = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useLayoutEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    // Use one animation clock for Lenis and GSAP to keep scrolling smooth.
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    let headlineSplit;
    const ctx = gsap.context(() => {
      const motion = gsap.matchMedia();

      // SplitType creates character-level motion while preserving the original headline.
      const heroHeadline = document.querySelector(".hero-copy h1");
      if (heroHeadline && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        headlineSplit = new SplitType(heroHeadline, { types: "lines, words, chars" });
        gsap.from(headlineSplit.chars, {
          yPercent: 115, opacity: 0, rotateX: -70, stagger: 0.025,
          duration: 0.9, ease: "power4.out", delay: 0.25
        });
      }

      // VanillaTilt adds subtle pointer-driven depth to selected feature artwork.
      const tiltTargets = gsap.utils.toArray(".cocktail-art, .process-panel");
      if (window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
        VanillaTilt.init(tiltTargets, { max: 3.5, speed: 700, glare: true, "max-glare": 0.12, scale: 1.008 });
      }

      // Hero entrance and bottle movement.
      gsap.from(".hero-copy > *", {
        y: 48, opacity: 0, duration: 1.05, stagger: 0.14,
        ease: "power3.out", delay: 0.2
      });
      gsap.from(".hero-bottle", {
        y: 180, opacity: 0, rotate: 10, scale: 0.92,
        duration: 1.5, ease: "power4.out", delay: 0.15
      });
      gsap.to(".hero-bottle", {
        y: 75, rotate: -6, scale: 0.88, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".ghost-word", {
        xPercent: -20, yPercent: 10, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".map-texture", {
        yPercent: 18, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });

      // Gentle, continuous movement adds life without distracting from content.
      gsap.to(".hero-bottle .bottle-wrap", {
        y: -13, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".story-emblem", {
        rotate: 18, duration: 24, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".fruit-orbit", {
        rotate: 12, duration: 18, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".glass-one", {
        y: -15, rotate: -12, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".glass-two", {
        y: 12, rotate: 12, duration: 4.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.4
      });

      gsap.utils.toArray(".flavour-section").forEach((section) => {
        const copy = section.querySelector(".flavour-copy");
        const bottle = section.querySelector(".flavour-bottle");
        gsap.from(copy, {
          x: -65, opacity: 0, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 72%" }
        });
        gsap.from(bottle, {
          y: 90, opacity: 0, rotate: 9, duration: 1.25, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 68%" }
        });
        gsap.to(bottle, {
          y: -35, ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      });

      gsap.from(".story-title span", {
        yPercent: 115, stagger: 0.14, duration: 1.1, ease: "power4.out",
        scrollTrigger: { trigger: ".story-section", start: "top 68%" }
      });
      gsap.from(".story-quote", {
        y: 45, opacity: 0, duration: 1,
        scrollTrigger: { trigger: ".story-section", start: "top 58%" }
      });

      // Reveal groups with a small stagger for a more polished entrance.
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 55, opacity: 0, duration: 0.95, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.to(".process-progress", {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: ".process-section", start: "top 40%", end: "bottom 70%", scrub: true }
      });
      gsap.from(".process-step", {
        y: 18, opacity: 0, stagger: 0.1, duration: 0.65, ease: "power2.out",
        scrollTrigger: { trigger: ".process-panel", start: "top 82%" }
      });
      gsap.from(".footer-column", {
        y: 25, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power2.out",
        scrollTrigger: { trigger: ".footer", start: "top 88%" }
      });

      // Slightly richer hover response on desktop; disabled for touch and reduced motion.
      motion.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".partner-button, .nav-cta, .text-link, .dark-link, .light-link").forEach((el) => {
          el.addEventListener("mouseenter", () => gsap.to(el, { y: -4, duration: 0.22, ease: "power2.out" }));
          el.addEventListener("mouseleave", () => gsap.to(el, { y: 0, duration: 0.28, ease: "power2.out" }));
        });
      });
    }, root);

    return () => {
      ctx.revert();
      if (headlineSplit) headlineSplit.revert();
      gsap.utils.toArray(".cocktail-art, .process-panel").forEach((el) => {
        if (el.vanillaTilt) el.vanillaTilt.destroy();
      });
      lenis.destroy();
      gsap.ticker.remove(ticker);
    };
  }, []);

  const steps = [
    ["01", "SOURCE", "We start with carefully selected ingredients and a point of view rooted in Indian flavour."],
    ["02", "DISTILL", "A considered distillation process brings clarity, character and a clean finish."],
    ["03", "INFUSE", "Distinctive fruit notes shape the personality of every expression."],
    ["04", "BOTTLE", "Made to be shared. A meeting of Indian inspiration and Canadian spirit."]
  ];

  return (
    <main ref={root}>
      <ParticleField />
      <CustomCursor />
      <Nav />
      <section className="hero" id="home">
        <div className="map-texture" />
        <div className="hero-topline"><span>INDIA / CANADA</span><span>CRAFTED WITH CHARACTER · EST. 2024</span></div>
        <div className="ghost-word">INDIA</div>
        <div className="hero-copy">
          <SectionEyebrow>AN UNEXPECTED SPIRIT</SectionEyebrow>
          <h1>Bold Indian<br/><i>flavour.</i></h1>
          <p>Crafted in Canada.<br/>Inspired by India.</p>
          <a className="text-link" href="#jamun">Discover the spirit <ArrowUpRight size={16}/></a>
        </div>
        <div className="hero-bottle"><Bottle variant="jamun" /></div>
        <div className="hero-bottom"><span>01 — 05</span><span>SCROLL TO EXPLORE ↓</span><span>40% ALC/VOL</span></div>
        <div className="vertical-note">INDIAN FLAVOURS. CANADIAN SPIRIT.</div>
      </section>

      <section className="flavour-section jamun-section" id="jamun">
        <div className="fruit-orbit jamun-fruit"><span>✳</span><b>जामुन</b><i>●</i></div>
        <div className="flavour-copy">
          <SectionEyebrow>01 / THE ORIGINAL</SectionEyebrow>
          <h2>JAMUN<br/><span>VODKA</span></h2>
          <p className="flavour-desc">A bold, unmistakable Indian fruit. Deep in colour, bright in character, and made for a different kind of pour.</p>
          <div className="specs"><div><strong>40%</strong><small>ABV</small></div><div><strong>750</strong><small>ML</small></div></div>
          <a className="dark-link" href="#cocktails">Explore cocktails <ArrowUpRight size={16}/></a>
        </div>
        <div className="flavour-bottle"><Bottle variant="jamun" /></div>
        <div className="section-index">K / 01</div>
      </section>

      <section className="flavour-section mango-section" id="mango">
        <div className="flavour-copy">
          <SectionEyebrow>02 / THE SUN-KISSED ONE</SectionEyebrow>
          <h2>MANGO<br/><span>VODKA</span></h2>
          <p className="flavour-desc">A taste of sunshine. Ripe mango character meets a crisp vodka base for a bright, easy-going finish.</p>
          <div className="specs"><div><strong>40%</strong><small>ABV</small></div><div><strong>750</strong><small>ML</small></div></div>
          <a className="light-link" href="#cocktails">Explore cocktails <ArrowUpRight size={16}/></a>
        </div>
        <div className="fruit-orbit mango-fruit"><span>✳</span><b>आम</b><i>◒</i></div>
        <div className="flavour-bottle"><Bottle variant="mango" /></div>
        <div className="section-index">K / 02</div>
      </section>

      <section className="story-section" id="story">
        <SectionEyebrow>THE SPIRIT OF TWO WORLDS</SectionEyebrow>
        <div className="story-title"><span>IT STARTED WITH</span><span>MISSING THE</span><span className="gold-line">TASTE OF HOME.</span></div>
        <div className="story-emblem">♞</div>
        <p className="story-quote">“A little bit of where we come from,<br/>and a whole lot of where we're going.”</p>
        <div className="story-foot"><span>ROOTED IN INDIA</span><span>MADE FOR EVERYWHERE</span></div>
      </section>

      <SignatureCarousel />

      <section className="process-section" id="process">
        <div className="process-heading">
          <SectionEyebrow>FROM GRAIN TO GLASS</SectionEyebrow>
          <h2>GOOD THINGS<br/><i>take intention.</i></h2>
          <p>Four parts of the process. One unmistakable point of view.</p>
        </div>
        <div className="process-panel">
          <div className="process-progress" />
          <div className="process-steps">
            {steps.map((step, i) => (
              <button key={step[0]} className={activeStep === i ? "process-step active" : "process-step"} onClick={() => setActiveStep(i)}>
                <span>{step[0]}</span><b>{step[1]}</b>
              </button>
            ))}
          </div>
          <div className="process-detail">
            <span className="process-number">{steps[activeStep][0]}</span>
            <div><h3>{steps[activeStep][1]}</h3><p>{steps[activeStep][2]}</p></div>
            <div className="process-symbol">✳</div>
          </div>
          <div className="process-caption">A THOUGHTFUL PROCESS. A DISTINCTIVE SPIRIT.</div>
        </div>
      </section>

      <section className="cocktail-section" id="cocktails">
        <div className="cocktail-copy reveal">
          <SectionEyebrow>THE GOOD MIX</SectionEyebrow>
          <h2>MAKE IT<br/><i>your own.</i></h2>
          <p>Neat, over ice, or mixed into something unexpected. Find your kind of pour.</p>
          <a className="text-link" href="#partners">Discover the possibilities <ArrowUpRight size={16}/></a>
        </div>
        <div className="cocktail-art reveal">
          <div className="glass glass-one"><span>✳</span></div>
          <div className="glass glass-two"><span>✦</span></div>
          <div className="cocktail-stamp">GOOD<br/>TASTE<br/>TRAVELS.</div>
        </div>
      </section>

      <section className="partners-section" id="partners">
        <SectionEyebrow>BETTER TOGETHER</SectionEyebrow>
        <h2 className="reveal">LET'S MAKE<br/><i>something happen.</i></h2>
        <p className="reveal">For collaborations, availability and everything in between, get in touch.</p>
        <a className="partner-button" href="mailto:hello@kalaghoda.ca">Become a partner <ArrowUpRight size={17}/></a>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div><a className="footer-logo" href="#home">KALAGHODA<span>®</span></a><p>Indian flavours.<br/>Canadian spirit.</p></div>
          <div className="footer-column"><small>EXPLORE</small><a href="#story">Our story</a><a href="#jamun">Jamun vodka</a><a href="#mango">Mango vodka</a><a href="#cocktails">Cocktails</a></div>
          <div className="footer-column"><small>CONNECT</small><a href="#partners">Partners</a><a href="mailto:hello@kalaghoda.ca">Contact</a><a href="#home">Back to top ↑</a></div>
          <div className="footer-seal">♞</div>
        </div>
        <div className="footer-bottom"><span>© 2026 KALAGHODA. ALL RIGHTS RESERVED.</span><span>PLEASE ENJOY RESPONSIBLY · 19+</span><span>MADE WITH INTENTION.</span></div>
      </footer>
    </main>
  );
}
