import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  corePillars,
  industrySectors,
  methodologySteps,
  pentestServices,
  personalProfile,
} from "@/data/siteData";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F3F7FA] to-[#E4EFF8] py-16 sm:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D4E4F4] text-xs font-semibold text-[#1A73E8] shadow-xs mb-6">
                <ShieldCheck className="w-4 h-4" />
                {personalProfile.tagline}
              </span>

              <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D3D5B] leading-tight tracking-tight mb-6">
                Temukan Celah Keamanan{" "}
                <span className="text-[#1A73E8]">Sebelum Penyerang</span>{" "}
                Menemukannya.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
                Saya <strong className="text-[#0D3D5B]">{personalProfile.fullName}</strong>,
                praktisi keamanan siber independen yang membantu perusahaan dan
                startup menguji ketahanan aplikasi Web, API, Mobile, Cloud, hingga
                Jaringan secara menyeluruh dengan laporan teknis yang jelas dan
                actionable.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1A73E8] text-white font-semibold text-sm shadow-sm hover:bg-[#155BB5] transition-colors"
                >
                  Request Proposal
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#CBD5E1] text-[#0D3D5B] font-semibold text-sm hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
                >
                  Lihat Semua Layanan
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1A73E8]" />
                  OWASP &amp; PTES Methodology
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1A73E8]" />
                  100% Manual Verification
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1A73E8]" />
                  Free 1x Retest Verification
                </span>
              </div>
            </div>

            {/* Clean Trust Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-[#DCE7F3] shadow-lg p-6 sm:p-8">
                <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1A73E8]">
                      Assessment Overview
                    </p>
                    <h2 className="font-heading text-xl font-bold text-[#0D3D5B] mt-1">
                      Standar Pengujian &amp; Deliverables
                    </h2>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-[#F3F7FA] flex items-center justify-center text-[#1A73E8]">
                    <FileCheck2 className="w-6 h-6" />
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0D3D5B]">
                        Executive &amp; Technical Report
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Ringkasan risiko bisnis untuk manajemen + PoC teknis lengkap
                        untuk developer.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0D3D5B]">
                        CVSS v3.1 Risk Prioritization
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Klasifikasi Critical, High, Medium, Low agar tim tahu
                        prioritas perbaikan.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Lock className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0D3D5B]">
                        NDA &amp; Rules of Engagement
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Seluruh temuan dan data sistem dijaga kerahasiaannya secara
                        ketat.
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-[#F3F7FA] p-3">
                    <p className="font-heading text-xl font-bold text-[#0D3D5B]">
                      {personalProfile.experienceYears}
                    </p>
                    <p className="text-[11px] text-slate-500">Years Exp.</p>
                  </div>
                  <div className="rounded-xl bg-[#F3F7FA] p-3">
                    <p className="font-heading text-xl font-bold text-[#0D3D5B]">
                      8
                    </p>
                    <p className="text-[11px] text-slate-500">Core Services</p>
                  </div>
                  <div className="rounded-xl bg-[#F3F7FA] p-3">
                    <p className="font-heading text-xl font-bold text-[#0D3D5B]">
                      1x
                    </p>
                    <p className="text-[11px] text-slate-500">Free Retest</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
              Security Assessment Scope
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D3D5B] mt-2 mb-4">
              Semua Layanan Penetration Testing
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Cakupan pengujian lengkap untuk aplikasi, API, mobile, jaringan,
              hingga infrastruktur cloud sesuai kebutuhan bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pentestServices.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 hover:border-[#1A73E8]/50 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center group-hover:bg-[#1A73E8] group-hover:text-white transition-colors">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    {service.badge && (
                      <span className="px-2.5 py-1 rounded-full bg-[#E4EFF8] text-[#0D3D5B] text-[11px] font-semibold">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-lg font-bold text-[#0D3D5B] mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs font-medium text-[#1A73E8] mb-3">
                    {service.methodology}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A73E8] hover:text-[#0D3D5B] transition-colors"
                  >
                    Detail Scope
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F3F7FA] text-[#0D3D5B] font-semibold text-sm border border-[#D4E4F4] hover:bg-[#E4EFF8] transition-colors"
            >
              Lihat Detail Scope &amp; Deliverables Semua Layanan
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#F3F7FA] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
                Why Work With Me
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D3D5B] mt-2 mb-4">
                Pendekatan Praktis, Bukan Sekadar Automated Scan
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Banyak laporan pentest dipenuhi hasil scanner mentah yang sulit
                ditindaklanjuti. Dengan pengalaman di operasional keamanan
                enterprise (Firewall, WAF, IPS, DLP), setiap temuan disajikan
                bersama dampak bisnis nyata dan langkah perbaikan yang konkret.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A73E8] hover:text-[#0D3D5B] transition-colors"
              >
                Kenali Profil &amp; Kredensial Saya
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {corePillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white border border-[#E5E7EB] p-6 shadow-xs"
                >
                  <h3 className="font-heading text-lg font-bold text-[#0D3D5B] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section
        id="methodology"
        className="py-16 sm:py-24 bg-gradient-to-br from-[#F3F7FA] to-[#E4EFF8] border-t border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
              Testing Process
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D3D5B] mt-2 mb-4">
              Metodologi Pengujian Terstruktur
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Mengacu pada OWASP Testing Guide, PTES, dan NIST SP 800-115 dari
              tahap scoping hingga retest verifikasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodologySteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#DCE7F3] p-6 shadow-xs"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading text-2xl font-bold text-[#1A73E8]">
                    {item.step}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F3F7FA] text-xs font-semibold text-[#0D3D5B]">
                    {item.subtitle}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0D3D5B] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
              Industry Experience
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0D3D5B] mt-2 mb-3">
              Sektor yang Didukung
            </h2>
            <p className="text-slate-600">
              Siap membantu tim teknologi maupun compliance di berbagai industri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industrySectors.map((sector) => (
              <div
                key={sector.name}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5"
              >
                <h3 className="font-heading font-bold text-[#0D3D5B] mb-1.5">
                  {sector.name}
                </h3>
                <p className="text-sm text-slate-600">{sector.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
