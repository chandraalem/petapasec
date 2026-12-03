import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import {
  certifications,
  corePillars,
  experienceHighlights,
  personalProfile,
} from "@/data/siteData";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tentang Mukhamad Chandra Alem — Independent Penetration Testing & Cybersecurity Consultant dengan pengalaman 6+ tahun di enterprise security.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-[#F3F7FA] to-[#E4EFF8] py-16 sm:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#D4E4F4] text-xs font-semibold uppercase tracking-wider text-[#1A73E8] mb-5">
            Tentang Saya / About
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#0D3D5B] tracking-tight mb-6">
            {personalProfile.fullName}
          </h1>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Independent Penetration Tester &amp; Cybersecurity Engineer yang
            berfokus pada pengujian keamanan aplikasi, API, dan infrastruktur
            enterprise dengan pendekatan objektif dan engineering-first.
          </p>
        </div>
      </section>

      {/* Story + Stats (Inspired by kres.id/about) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
                Perjalanan &amp; Latar Belakang
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D3D5B]">
                Engineering Security, Bukan Sekadar Menjalankan Tools
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Dengan pengalaman lebih dari 6 tahun di bidang keamanan siber
                enterprise, saya terbiasa berada di garis depan implementasi,
                operasional, dan validasi kontrol keamanan—mulai dari Firewall,
                IPS, WAF/Load Balancer, hingga Data Loss Prevention (DLP).
              </p>
              <p className="text-slate-600 leading-relaxed">
                Latar belakang tersebut memberikan sudut pandang berbeda saat
                melakukan Penetration Testing: saya tidak hanya mencari celah
                keamanan pada Web, API, Mobile, maupun Jaringan, tetapi juga
                memahami bagaimana arsitektur produksi bekerja sehingga
                rekomendasi remediasi dapat langsung diterapkan tim developer dan
                infrastruktur tanpa menghambat bisnis.
              </p>

              <div className="pt-4 space-y-4">
                {experienceHighlights.map((exp) => (
                  <div
                    key={exp.period}
                    className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-heading font-bold text-[#0D3D5B]">
                        {exp.role}
                      </h3>
                      <span className="px-3 py-0.5 rounded-full bg-[#E4EFF8] text-[#0D3D5B] text-xs font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats & Quick Profile Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-2xl border border-[#DCE7F3] bg-[#F3F7FA] p-5 text-center">
                  <p className="font-heading text-3xl font-bold text-[#1A73E8]">
                    {personalProfile.experienceYears}
                  </p>
                  <p className="text-xs font-medium text-slate-600 mt-1">
                    Tahun Pengalaman
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DCE7F3] bg-[#F3F7FA] p-5 text-center">
                  <p className="font-heading text-3xl font-bold text-[#1A73E8]">
                    {personalProfile.sectorsCount}
                  </p>
                  <p className="text-xs font-medium text-slate-600 mt-1">
                    Sektor Industri
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DCE7F3] bg-[#F3F7FA] p-5 text-center">
                  <p className="font-heading text-3xl font-bold text-[#1A73E8]">
                    {personalProfile.focusStat}
                  </p>
                  <p className="text-xs font-medium text-slate-600 mt-1">
                    Manual Verified
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm space-y-4">
                <h3 className="font-heading text-lg font-bold text-[#0D3D5B]">
                  Prinsip Layanan Independen
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1A73E8] mt-1 shrink-0" />
                    <span>
                      <strong>Vendor Independent:</strong> Rekomendasi objektif
                      dan netral sesuai kebutuhan sistem Anda.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1A73E8] mt-1 shrink-0" />
                    <span>
                      <strong>Standar Internasional:</strong> Mengacu pada OWASP,
                      PTES, NIST SP 800-115, dan CVSS v3.1.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1A73E8] mt-1 shrink-0" />
                    <span>
                      <strong>Fleksibel &amp; Transparan:</strong> Cocok untuk
                      kebutuhan startup, UKM, maupun perusahaan enterprise.
                    </span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold hover:bg-[#155BB5] transition-colors"
                  >
                    Lihat Semua Layanan Pentest
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-[#F3F7FA] to-[#E4EFF8] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
              Visi &amp; Misi
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0D3D5B] mt-2">
              Arah &amp; Komitmen Layanan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-white border border-[#DCE7F3] p-8 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center mb-4">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#0D3D5B] mb-3">
                Visi
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Menjadi mitra pengujian keamanan siber independen yang terpercaya
                bagi organisasi dan pengembang di Indonesia dalam membangun
                aplikasi serta infrastruktur digital yang tangguh.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#DCE7F3] p-8 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#0D3D5B] mb-3">
                Misi
              </h3>
              <ul className="space-y-2.5 text-slate-600 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
                  <span>
                    Menyajikan laporan pentest yang akurat, bebas noise, dan
                    mudah dipahami tim teknis maupun manajemen.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
                  <span>
                    Mendampingi proses remediasi hingga verifikasi ulang
                    (retest) agar risiko benar-benar terselesaikan.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
                  <span>
                    Menjaga standar etika profesional, otorisasi resmi, dan
                    kerahasiaan data klien di setiap engagement.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {corePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E5E7EB] p-6 bg-[#F8FAFC]"
              >
                <h3 className="font-heading font-bold text-[#0D3D5B] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 sm:py-20 bg-[#F3F7FA] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1A73E8]">
              Credentials
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0D3D5B] mt-2">
              Sertifikasi &amp; Keahlian Keamanan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-start gap-3.5 rounded-2xl bg-white border border-[#DCE7F3] p-5 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F3F7FA] text-[#1A73E8] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#0D3D5B] leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
