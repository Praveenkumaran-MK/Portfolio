"use client";

import { useEffect, useState } from "react";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await fetch("/api/services").then((res) => res.json());
      setServices(data);
    }
    load();
  }, []);

  return (
    <div className="mt-32">
      <h2 className="text-3xl font-bold mb-10 text-white">
        What I Can Do For You
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-black/40 backdrop-blur-xl border border-white/10 
                       rounded-2xl p-6 hover:scale-[1.02] transition-all"
          >
            <h3 className="text-xl font-semibold text-emerald-400 mb-4">
              {service.text}
            </h3>

            <ul className="space-y-2">
              {service.skills.map((skill, i) => (
                <li
                  key={i}
                  className="text-gray-300 text-sm bg-white/5 border border-white/10 
                             px-3 py-1 rounded-md inline-block mr-2 mt-2"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
