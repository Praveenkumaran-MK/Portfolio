"use client";

import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

var taglines=[
  "Frontend Developer",
  "UI/UX Designer",
  "Backend Developer"
];

function NavLink({ href, children, pathname }) {
  const normalize = (p) =>
    (p || "/").toLowerCase().replace(/\/+$/, "") || "/";

  const isActive =
    normalize(pathname) === normalize(href) ||
    (href !== "/" && normalize(pathname).startsWith(normalize(href)));

  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
        isActive
          ? "bg-white/10 text-white shadow-sm border border-white/20 backdrop-blur-lg"
          : "text-gray-300 hover:text-white hover:bg-white/5"
      }`}
    >
      {children}
    </Link>
  );
}

/* -------------------------------------------
   HEADER — with left-slide mobile menu
------------------------------------------- */
function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/About", label: "About" },
    { href: "/Projects", label: "Projects" },
    { href: "/Contactme", label: "Contact" },
  ];

  return (
    <>
      {/* TOP NAVIGATION BAR */}
      <div className="w-full flex justify-center py-4 px-4 z-50 sticky top-0 backdrop-blur-xl">
        <header className="w-[75vw] bg-black/40 backdrop-blur-lg text-white rounded-full shadow-lg border border-white/10">
          <div className="px-6 py-3 flex items-center justify-between">
            
            {/* LEFT — BRAND */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-1 ring-white/20">
                <Image
                  src="/Profilepic.jpg"
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="hidden lg:block">
                <h1 className="text-base font-semibold tracking-tight">
                  PraveenKumaran M.K
                </h1>
                <p className="text-xs text-gray-400">Full-Stack DevOps</p>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-4">
              {navItems.map((item) => (
                <NavLink key={item.href} href={item.href} pathname={pathname}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* RIGHT — CTA + MOBILE BTN */}
            <div className="flex items-center gap-3">

              {/* CTA */}
              <Link
                href={{pathname:"/Contactme",query:{head:"LET'S WORK TOGETHER!"}}} 
                className="hidden md:inline-flex bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition"
              >
                Start Project
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() => setOpen(true)}
                className="md:hidden p-2 rounded-md text-white hover:bg-white/10 transition"
              >
                <svg className="w-7 h-7" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* ---------------------------------------------------
          MOBILE MENU — slide from left
      --------------------------------------------------- */}
      {/* Dimmed background */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-[70vw] max-w-sm bg-[#0f0f0f] border-r border-white/10 
          p-6 pt-20 transition-transform duration-300 ease-out z-[100]
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col gap-4">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} pathname={pathname}>
              {item.label}
            </NavLink>
          ))}

          <Link
            href={{pathname:"/Contactme",query:{head:"LET'S WORK TOGETHER!"}}}
            className="bg-white text-black px-5 py-2 rounded-full font-medium mt-3 hover:bg-gray-200 transition"
          >
            Start Project
          </Link>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 text-gray-400 hover:text-white"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </aside>
    </>
  );
}

/* -------------------------------------------
   FOOTER
------------------------------------------- */
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black/70 backdrop-blur-xl text-white py-12 px-8 mt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        <div>
          <h2 className="uppercase text-gray-400 text-xs tracking-wider mb-4">Connect</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="linkedin.com/in/praveenkumaranmk501" className="hover:text-gray-300">LinkedIn</a></li>
            <li><a href="https://github.com/PRAVEENKUMARAN-MK" className="hover:text-gray-300">GitHub</a></li>
            <li><a href="https://instagram.com/mkpk_501" className="hover:text-gray-300">Instagram</a></li>
          </ul>
        </div>

        <div>
          <h2 className="uppercase text-gray-400 text-xs tracking-wider mb-4">Overview</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/Projects" className="hover:text-gray-300">Projects</Link></li>
            <li><Link href="/About#skills" className="hover:text-gray-300">Skills</Link></li>
            <li><Link href="/About#Certs" className="hover:text-gray-300">Certifications</Link></li>
          </ul>
        </div>
      </div>

      <p className="text-center mt-12 text-gray-500 text-xs">
        © {year} PraveenKumaran — All rights reserved.
      </p>
    </footer>
  );
}

/* -------------------------------------------
   ROOT LAYOUT — Home centered, others not
------------------------------------------- */
export default function RootLayout({ children }) {
  const pathname = usePathname?.() || "/";
  const isHome = pathname === "/";

  return (
    <html lang="en">
      <body
        className="min-h-screen bg-cover bg-center flex flex-col text-white bg-main">
        <Header />

        <main
          className={
            isHome
              ? "flex-1 flex items-center justify-center px-6 py-10"
              : "flex-1 px-6 py-20"
          }
        >
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
