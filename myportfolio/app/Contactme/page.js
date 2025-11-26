"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ContactPage() {
  const searchParams = useSearchParams();
  const title = searchParams.get("head") || "DROP YOUR MESSAGE HERE!";

  const [loading, setLoading] = useState(false);

  async function sendMail(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const fd = new FormData(form);

    const formData = {
      name: fd.get("name") || "",
      email: fd.get("email") || "",
      brief: fd.get("brief") || "",
    };

    try {
      const res = await fetch("/api/send-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        alert("Message sent successfully!");
        form.reset();
      } else {
        alert("Failed to send your message. Try again later.");
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Something went wrong.");
    }
  }

  return (
    <div className="min-h-screen w-full bg-black text-white px-8 md:px-16 py-20 font-mono">

      {/* Dynamic Header */}
      <div className="border-b border-gray-800 pb-16 mb-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          {title}
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          Whether you're launching something new or refining your current site,
          let's build something great together.
        </p>
      </div>

      {/* Form + Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

        {/* LEFT INFO */}
        <div>
          <div className="mb-10">
            <p className="text-gray-400 text-xs mb-2 tracking-wider">[EMAIL]</p>
            <p className="text-lg">praveenkumaranmkdev@gmail.com</p>
          </div>

          <div className="mb-10">
            <p className="text-gray-400 text-xs mb-2 tracking-wider">[FOR COLLABORATORS]</p>
            <p className="text-gray-300 leading-relaxed">
              I collaborate with designers, developers, and creators who value
              detail and quality. If that's you, feel free to reach out.
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-xs mb-2 tracking-wider">[FOR QUESTIONS]</p>
            <p className="text-gray-300 leading-relaxed">
              Have a question? I'm happy to help.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="space-y-10" onSubmit={sendMail}>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label className="text-gray-400 text-xs tracking-wider block mb-2">
                WHAT’S YOUR NAME?
              </label>
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                required
                autoComplete="off"
                className="w-full bg-transparent border border-gray-800 px-4 py-3 rounded-md 
                focus:border-white outline-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-xs tracking-wider block mb-2">
                WHAT’S YOUR EMAIL?
              </label>
              <input
                name="email"
                type="email"
                placeholder="name@company.com"
                required
                autoComplete="off"
                className="w-full bg-transparent border border-gray-800 px-4 py-3 rounded-md 
                focus:border-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-xs tracking-wider block mb-2">
              WHAT’S YOUR BRIEF?
            </label>
            <textarea
              name="brief"
              rows={5}
              required
              placeholder="Tell me about your project..."
              className="w-full bg-transparent border border-gray-800 px-4 py-3 rounded-md 
              focus:border-white outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 px-8 py-3 border border-gray-700 rounded-md hover:bg-white hover:text-black 
            transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "SUBMIT"}
          </button>
        </form>
      </div>
    </div>
  );
}
