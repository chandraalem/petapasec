import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import { pentestServices } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Layanan lengkap Penetration Testing: Web App, API Security, Mobile (Android & iOS), Network & Infrastructure, Cloud Security, Source Code Review, dan Phishing Simulation.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-br from-white via-[#F3F7FA] to-[#E4EFF8] py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#D4E4F4] text-xs font-semibold uppercase tracking-wider text-[#1A73E8] mb-4">
            Penetration Testing &amp; Security Assessment
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D3D5B] tracking-tight mb-5">
            Semua Layanan Keamanan Siber
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Pilih layanan pengujian sesuai aset digital organisasi Anda—mulai
            dari Web, API, Mobile App, Network, Cloud, hingga Source Code Review.
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
            {pentestServices.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-3.5 py-1.5 rounded-full bg-white border border-[#DCE7F3] text-xs font-semibold text-[#0D3D5B] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {pentestServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-xs hover:border-[#1A73E8]/40 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Info */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center shrink-0">
                        <ServiceIcon
                          name={service.iconName}
                          className="w-6 h-6"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-[#1A73E8]">
                          {service.methodology}
                        </span>
                        <h2 className="font-heading text-2xl font-bold text-[#0D3D5B]">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-slate-600 leading-relaxed mb-6">
                      {service.summary}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold hover:bg-[#155BB5] transition-colors"
                    >
                      Request Proposal untuk Layanan Ini
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Scope & Deliverables */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-100 p-5">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0D3D5B] mb-3">
                      Key Testing Scope
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {service.scopeItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1A73E8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#F3F7FA] border border-[#DCE7F3] p-5">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0D3D5B] mb-3">
                      Deliverables
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <FileText className="w-4 h-4 text-[#1A73E8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Butuh Custom Scope atau Paket Bundling?"
        description="Anda dapat menggabungkan beberapa layanan sekaligus (misalnya Web + API + Mobile Pentest) dengan jadwal dan estimasi biaya yang disesuaikan."
      />
    </main>
  );
}
