"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Shield, X } from "lucide-react";
import { pentestServices, personalProfile } from "@/data/siteData";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#E5E7EB] shadow-sm">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#0D4C8B] flex items-center justify-center text-white shadow-sm group-hover:shadow transition-shadow">
              <Shield className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block font-heading text-lg font-bold text-[#0D3D5B] tracking-tight">
                {personalProfile.brandName}
              </span>
              <span className="block text-[11px] font-medium text-[#1A73E8] tracking-wide uppercase">
                Pentest &amp; Security
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <Link
              href="/"
              className={`transition-colors hover:text-[#1A73E8] ${
                isActive("/") && pathname === "/"
                  ? "text-[#1A73E8] font-semibold"
                  : ""
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`transition-colors hover:text-[#1A73E8] ${
                isActive("/about") ? "text-[#1A73E8] font-semibold" : ""
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-[#1A73E8] ${
                  isActive("/services") ? "text-[#1A73E8] font-semibold" : ""
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-1 w-80">
                  <div className="bg-white rounded-2xl shadow-xl border border-[#E5E7EB] p-2">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="block px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#1A73E8] hover:bg-[#F3F7FA]"
                    >
                      All Pentest Services →
                    </Link>
                    <div className="my-1 h-px bg-slate-100" />
                    <div className="max-h-80 overflow-y-auto space-y-0.5">
                      {pentestServices.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services#${service.id}`}
                          onClick={() => setServicesOpen(false)}
                          className="block px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F3F7FA] hover:text-[#0D3D5B] transition-colors"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#methodology"
              className="transition-colors hover:text-[#1A73E8]"
            >
              Methodology
            </Link>

            <Link
              href="/contact"
              className={`transition-colors hover:text-[#1A73E8] ${
                isActive("/contact") ? "text-[#1A73E8] font-semibold" : ""
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold shadow-sm hover:bg-[#155BB5] transition-colors"
            >
              Request Proposal
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-[#F3F7FA]"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t border-slate-100 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F3F7FA]"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F3F7FA]"
            >
              About
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F3F7FA]"
            >
              All Services
            </Link>
            <Link
              href="/#methodology"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F3F7FA]"
            >
              Methodology
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#F3F7FA]"
            >
              Contact
            </Link>
            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold hover:bg-[#155BB5]"
              >
                Request Proposal
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
