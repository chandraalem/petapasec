import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { personalProfile } from "@/data/siteData";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Siap Menguji Ketahanan Sistem Anda?",
  description = "Diskusikan scope aplikasi web, API, mobile, atau infrastruktur Anda. Konsultasi awal gratis dan dilindungi NDA.",
}: CtaBannerProps) {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#1A73E8] via-[#1560C4] to-[#0D4C8B] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wider uppercase mb-4">
          Free Initial Scoping Consultation
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-4">
          {title}
        </h2>
        <p className="text-base sm:text-lg text-blue-50 max-w-2xl mx-auto mb-8 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#0D3D5B] font-semibold text-sm shadow-md hover:bg-blue-50 transition-colors w-full sm:w-auto"
          >
            Request Proposal
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`mailto:${personalProfile.email}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/40 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors w-full sm:w-auto"
          >
            <Mail className="w-4 h-4" />
            {personalProfile.email}
          </a>
        </div>
      </div>
    </section>
  );
}
