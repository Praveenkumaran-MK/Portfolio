"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Services from "../Components/Services";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const cardsRef = useRef([]);

  // Fetch projects from MongoDB
  useEffect(() => {
    async function loadProjects() {
      const data = await fetch("/api/projects").then((r) => r.json());
      setProjects(data);
    }

    loadProjects();
  }, []);

  // Parallax tilt animation
  function addParallax(card) {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = ((y - rect.height / 2) / 20) * -1;
      const rotateY = (x - rect.width / 2) / 20;

      gsap.to(card, {
        rotateX,
        rotateY,
        scale: 1.05,
        duration: 0.3,
        ease: "power3.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
      });
    });
  }

  // Scroll-based highlight
  useEffect(() => {
    if (projects.length === 0) return;

    const totalCards = cardsRef.current.length;

    ScrollTrigger.create({
      trigger: document.body,
      start: 0,
      endTrigger: "#services",
      end: "top center",
      scrub: true,

      onUpdate: (self) => {
        const progress = self.progress; // 0–1

        const activeIndex = Math.floor(progress * totalCards);

        cardsRef.current.forEach((card, index) => {
          if (!card) return;

          if (index === activeIndex) {
            card.classList.add("active-card");
            card.classList.remove("inactive-card");
          } else {
            card.classList.add("inactive-card");
            card.classList.remove("active-card");
          }
        });
      },
    });

    cardsRef.current.forEach((card) => card && addParallax(card));
  }, [projects]);

  return (
    <div className="w-full min-h-screen py-20 px-6 text-white">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-16">My Projects</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {projects.map((project, idx) => (
            <div
              key={project._id}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="project-card border border-gray-800 rounded-xl p-6 
                         bg-black/40 backdrop-blur-sm transition-all will-change-transform"
            >
              <div className="mb-4">
                <span className="bg-gray-900 border border-gray-700 px-4 py-2 rounded-lg text-sm font-semibold">
                  {project.label}
                </span>
              </div>

              <div className="relative w-full h-64 rounded-lg overflow-hidden mb-6">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <h2 className="text-xl md:text-2xl font-light leading-relaxed mb-4">
                {project.title}
              </h2>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs bg-gray-800 border border-gray-700 px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-400">Completed: {project.date}</p>
            </div>
          ))}
        </div>

        {/* SERVICES SECTION */}
        <div id="services">
          <Services />
        </div>
      </div>
    </div>
  );
}
