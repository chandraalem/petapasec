import { Suspense } from "react";
import type { Metadata } from "next";
import { Lock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { ProposalForm } from "@/components/ProposalForm";
import { personalProfile } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact & Request Proposal",
  description:
    "Hubungi Chandra Alem untuk konsultasi scoping gratis, NDA, dan penawaran layanan Penetration Testing.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-white via-[#F3F7FA] to-[#E4EFF8] py-14 sm:py-20 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#D4E4F4] text-xs font-semibold uppercase tracking-wider text-[#1A73E8] mb-4">
            Contact &amp; Scoping
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D3D5B] tracking-tight mb-4">
            Request Proposal &amp; Konsultasi
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Ceritakan target aplikasi atau infrastruktur yang ingin diuji.
            Diskusi awal bersifat gratis, transparan, dan dilindungi NDA.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-5">
                <h2 className="font-heading text-xl font-bold text-[#0D3D5B]">
                  Kontak Langsung
                </h2>

                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${personalProfile.email}`}
                        className="font-semibold text-[#0D3D5B] hover:text-[#1A73E8] break-all"
                      >
                        {personalProfile.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase">
                        Lokasi
                      </p>
                      <p className="font-medium text-slate-700">
                        {personalProfile.location}
                      </p>
                      <p className="text-xs text-slate-500">
                        Tersedia untuk Remote &amp; On-Site Assessment
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-3">
                  <a
                    href={personalProfile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#0D3D5B] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={personalProfile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#0D3D5B] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F3F7FA] border border-[#DCE7F3] p-6 space-y-4">
                <h3 className="font-heading text-base font-bold text-[#0D3D5B]">
                  Alur Kerja Engagement
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#1A73E8] shrink-0 mt-0.5" />
                    <span>
                      <strong>1. Scoping Call:</strong> Penentuan jumlah
                      endpoint, role user, dan target environment.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Lock className="w-4 h-4 text-[#1A73E8] shrink-0 mt-0.5" />
                    <span>
                      <strong>2. Proposal &amp; NDA:</strong> Estimasi durasi,
                      biaya transparan, dan Rules of Engagement.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#1A73E8] shrink-0 mt-0.5" />
                    <span>
                      <strong>3. Execution &amp; Retest:</strong> Pengujian
                      manual, laporan PoC, dan 1x free retest.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-2xl bg-white border border-[#DCE7F3] p-8 text-sm text-slate-500">
                    Memuat formulir...
                  </div>
                }
              >
                <ProposalForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
