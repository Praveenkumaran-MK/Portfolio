"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link"; 
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { TextScramble } from "../utils/textscramble";

gsap.registerPlugin(ScrollTrigger);
function RotatingTagline() {
  const [taglines, setTaglines] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    async function loadTaglines() {
      const res = await fetch("/api/taglines");
      const data = await res.json();
      setTaglines(data.map(item => item.text));
    }
    loadTaglines();
  }, []);

  // rotate
  useEffect(() => {
    if (taglines.length === 0) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % taglines.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [taglines]);

  if (taglines.length === 0) return null;

  return (
    <span className="text-gray-400 text-base md:text-lg transition-opacity duration-500 ease-in-out">
      {taglines[index]}
    </span>
  );
}


/* ---------------------------------
   HOME PAGE
---------------------------------- */
export default function Home() {
  const textRef = useRef(null);
  const scrambleInstance = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    scrambleInstance.current = new TextScramble(textRef.current);

    const trigger = ScrollTrigger.create({
      trigger: textRef.current,
      start: "top 80%",
      onEnter: () =>
        scrambleInstance.current.setText("Meet the Full-Stack Developer"),
    });

    return () => trigger.kill();
  }, []);

  return (
    <section className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-center justify-between gap-12 lg:gap-20">
      
      {/* LEFT SIDE */}
      <div className="flex-1 space-y-8">
        
        {/* Available Badge */}
        <div className="relative w-fit rounded-3xl p-[2px]">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-400 to-gray-800"></div>
          <div className="relative bg-gray-900/90 rounded-3xl px-4 py-2 text-sm text-gray-300 flex items-center gap-2">
            <span className="bg-emerald-400 h-2 w-2 rounded-full brightness-200" />
            Available for Projects
          </div>
        </div>

        {/* Heading + Description */}
        <div className="space-y-4">
          <h1
            ref={textRef}
            className="text-4xl md:text-5xl lg:text-6xl text-gray-300 font-bold leading-tight text-left"
          >
            I'm PraveenKumaran M.K
          </h1>

          <p className="text-lg text-gray-300">
            I focus on delivering seamless navigation, responsive layouts and
            pixel-perfect designs for modern web applications.
          </p>
        </div>

        {/* CTA */}
        <div>
          <Link 
            href="/Projects#services" 
            className="inline-flex items-center gap-3 bg-emerald-400 text-black px-6 py-3 rounded-full font-medium hover:bg-emerald-500 transition-all shadow-lg"
          >
            <span className="inline-flex h-7 w-7 rounded-full border border-black/20 items-center justify-center bg-black/20">
              ➜
            </span>
            Explore Services
          </Link>
        </div>

        {/* Rotating Taglines */}
        <div className="flex items-center gap-8 text-gray-500 text-sm pt-4 opacity-80">
          <RotatingTagline />
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="flex-1 flex justify-center lg:justify-end">
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-[40px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
          <Image
            src="/Profilepic.jpg"
            alt="PraveenKumaran M.K"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
