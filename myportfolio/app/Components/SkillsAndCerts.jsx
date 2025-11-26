"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SkillsAndCerts() {
  const [skills, setSkills] = useState([]);
  const [certs, setCerts] = useState([]);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);

  // Fetch from MongoDB APIs
  useEffect(() => {
    async function loadData() {
      const s = await fetch("/api/skills").then((r) => r.json());
      const c = await fetch("/api/certs").then((r) => r.json());

      setSkills(s);
      setCerts(c);
    }
    loadData();
  }, []);

  const displayedSkills = showAllSkills ? skills : skills.slice(0, 5);
  const displayedCerts = showAllCerts ? certs : certs.slice(0, 5);

  return (
    <div className="w-full text-white py-20">

      {/* SKILLS SECTION */}
      <div className="w-[75vw] mx-auto mb-20">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-lg text-gray-300">Skills</h3>

          {!showAllSkills && skills.length > 5 && (
            <button
              onClick={() => setShowAllSkills(true)}
              className="text-gray-400 hover:text-white text-2xl"
            >
              →
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-5">
          {displayedSkills.map((skill) => (
            <div
              key={skill._id}
              className="aspect-square rounded-lg bg-gray-900/40 border border-gray-800 
                         flex items-center justify-center hover:scale-110 transition"
            >
              <Image
                src={skill.img}
                alt={skill.name}
                width={28}
                height={28}
                className="object-contain opacity-90"
              />
            </div>
          ))}
        </div>
      </div>

      {/* CERTIFICATIONS SECTION */}
      <div className="w-[75vw] mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-lg text-gray-300">Certifications</h3>

          {!showAllCerts && certs.length > 5 && (
            <button
              onClick={() => setShowAllCerts(true)}
              className="text-gray-400 hover:text-white text-2xl"
            >
              →
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6">
          {displayedCerts.map((cert) => (
            <div
              key={cert._id}
              className="aspect-square rounded-xl bg-gray-900/40 border border-gray-800 
                         flex items-center justify-center hover:scale-105 transition"
            >
              <Image
                src={cert.img}
                alt={cert.name}
                width={60}
                height={60}
                className="object-contain opacity-90"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
