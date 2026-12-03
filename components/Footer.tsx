import Link from "next/link";
import { Mail, MapPin, Shield } from "lucide-react";
import { pentestServices, personalProfile } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-white text-slate-700 border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#0D4C8B] flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="font-heading font-bold text-[#0D3D5B]">
                  {personalProfile.brandName}
                </p>
                <p className="text-xs text-[#1A73E8] font-medium">
                  Independent Pentest &amp; Security
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Layanan Penetration Testing &amp; Security Assessment independen
              berbasis standar OWASP, PTES, dan NIST untuk membantu organisasi
              menemukan serta menutup celah keamanan secara efektif.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#0D3D5B] mb-4">
              Pentest Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {pentestServices.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-600 hover:text-[#1A73E8] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#0D3D5B] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-600 hover:text-[#1A73E8] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-600 hover:text-[#1A73E8] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-slate-600 hover:text-[#1A73E8] transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#methodology"
                  className="text-slate-600 hover:text-[#1A73E8] transition-colors"
                >
                  Testing Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-600 hover:text-[#1A73E8] transition-colors"
                >
                  Request Proposal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#0D3D5B] mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#1A73E8] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${personalProfile.email}`}
                  className="hover:text-[#1A73E8] transition-colors break-all"
                >
                  {personalProfile.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1A73E8] mt-0.5 shrink-0" />
                <span>{personalProfile.location} (Remote &amp; On-Site)</span>
              </li>
              <li className="pt-2 flex items-center gap-3">
                <a
                  href={personalProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={personalProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; 2026 {personalProfile.brandName}. Independent Security &amp;
            Penetration Testing Services.
          </p>
          <p>All engagements conducted strictly under written authorization &amp; NDA.</p>
        </div>
      </div>
    </footer>
  );
}
