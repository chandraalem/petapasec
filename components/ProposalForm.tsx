"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { pentestServices, personalProfile } from "@/data/siteData";

export function ProposalForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    preselectedService ? [preselectedService] : ["Web Application Penetration Testing"]
  );
  const [targetScope, setTargetScope] = useState("");
  const [timeline, setTimeline] = useState("Fleksibel / Dalam 2-4 Minggu");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const buildSummaryText = () => {
    return [
      `Halo ${personalProfile.brandName},`,
      "",
      "Saya ingin request proposal / konsultasi Penetration Testing:",
      `- Nama: ${name || "-"}`,
      `- Perusahaan / Organisasi: ${company || "Perorangan"}`,
      `- Email: ${email || "-"}`,
      `- WhatsApp: ${whatsapp || "-"}`,
      `- Layanan: ${selectedServices.length > 0 ? selectedServices.join(", ") : "-"}`,
      `- Target / Estimasi Scope: ${targetScope || "-"}`,
      `- Target Timeline: ${timeline}`,
      `- Catatan Tambahan: ${notes || "-"}`,
    ].join("\n");
  };

  const mailtoHref = `mailto:${personalProfile.email}?subject=${encodeURIComponent(
    `[Request Proposal Pentest] ${company || name || "New Inquiry"}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-[#DCE7F3] shadow-sm p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#0D3D5B]">
          Form Request Proposal &amp; Scoping
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Isi detail target yang ingin diuji, lalu kirimkan langsung via email
          atau salin ringkasan scope-nya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Nama Lengkap *
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Budi Santoso"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1A73E8] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Perusahaan / Organisasi
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="PT / Startup / Perorangan"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1A73E8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@perusahaan.com"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1A73E8] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="whatsapp"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Nomor WhatsApp (Opsional)
          </label>
          <input
            id="whatsapp"
            type="text"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+62 8xx-xxxx-xxxx"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1A73E8] focus:outline-none"
          />
        </div>
      </div>

      {/* Services Multi-Select */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
          Pilih Layanan yang Dibutuhkan
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {pentestServices.map((service) => {
            const checked = selectedServices.includes(service.title);
            return (
              <label
                key={service.id}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm cursor-pointer transition-colors ${
                  checked
                    ? "border-[#1A73E8] bg-[#F3F7FA] text-[#0D3D5B] font-semibold"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleService(service.title)}
                  className="accent-[#1A73E8] rounded"
                />
                <span>{service.shortTitle}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="targetScope"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Target &amp; Estimasi Scope
          </label>
          <input
            id="targetScope"
            type="text"
            value={targetScope}
            onChange={(e) => setTargetScope(e.target.value)}
            placeholder="Misal: 1 Web App + 15 API Endpoints"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1A73E8] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="timeline"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Target Timeline
          </label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 bg-white focus:border-[#1A73E8] focus:outline-none"
          >
            <option>Segera (Minggu Ini)</option>
            <option>Fleksibel / Dalam 2-4 Minggu</option>
            <option>Bulan Depan / Perencanaan Budget</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
        >
          Catatan Tambahan / Kebutuhan Compliance
        </label>
        <textarea
          id="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Misal: Kebutuhan audit ISO 27001 / POJK / rilis aplikasi baru (staging vs production)..."
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1A73E8] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-[#1A73E8] text-white font-semibold text-sm hover:bg-[#155BB5] transition-colors"
      >
        <Send className="w-4 h-4" />
        Siapkan Summary &amp; Kirim Inquiry
      </button>

      {submitted && (
        <div className="rounded-2xl bg-[#F3F7FA] border border-[#BFD7F2] p-5 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#1A73E8] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm text-[#0D3D5B]">
                Ringkasan Request Proposal Siap Dikirim!
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Klik tombol di bawah untuk langsung membuka aplikasi email Anda
                dengan isi proposal yang sudah terformat rapi, atau salin teksnya.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A73E8] text-white text-xs font-semibold hover:bg-[#155BB5] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Kirim via Email ({personalProfile.email})
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0D3D5B] hover:border-[#1A73E8] transition-colors"
            >
              <Copy className="w-4 h-4" />
              {copied ? "Tersalin!" : "Salin Ringkasan"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
