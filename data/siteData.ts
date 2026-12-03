export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  badge?: string;
  summary: string;
  methodology: string;
  scopeItems: string[];
  deliverables: string[];
  iconName:
    | "globe"
    | "code"
    | "smartphone"
    | "network"
    | "cloud"
    | "shield"
    | "fileCode"
    | "target";
}

export interface PillarItem {
  title: string;
  description: string;
}

export interface MethodologyStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  validity?: string;
}

export const personalProfile = {
  brandName: "Chandra Alem",
  fullName: "Mukhamad Chandra Alem",
  tagline: "Independent Penetration Testing & Security Assessment",
  email: "chandraalem@gmail.com",
  linkedin: "https://linkedin.com/in/mukhamad-chandra-alem",
  github: "https://github.com/chandraalem",
  location: "Jakarta, Indonesia",
  experienceYears: "6+",
  sectorsCount: "5+",
  focusStat: "100%",
  shortBio:
    "Praktisi keamanan siber independen dengan pengalaman 6+ tahun di enterprise security infrastructure, network defense, dan security assessment untuk berbagai sektor kritis di Indonesia.",
};

export const pentestServices: ServiceItem[] = [
  {
    id: "web-pentest",
    title: "Web Application Penetration Testing",
    shortTitle: "Web App Pentest",
    badge: "Most Requested",
    summary:
      "Pengujian keamanan menyeluruh pada aplikasi web modern (SPA, SSR, portal bisnis, hingga e-commerce) untuk menemukan celah teknis maupun business logic flaws sebelum dieksploitasi.",
    methodology: "OWASP WSTG & OWASP Top 10",
    scopeItems: [
      "Authentication, Session Management & RBAC Bypass",
      "SQL Injection, XSS, CSRF, SSRF & File Upload Vulnerabilities",
      "Broken Access Control (IDOR) & Business Logic Abuse",
      "Server & HTTP Security Header Misconfiguration",
    ],
    deliverables: [
      "Executive Summary untuk manajemen",
      "Technical Finding Report dengan PoC step-by-step",
      "Rekomendasi patch & 1x Free Retest",
    ],
    iconName: "globe",
  },
  {
    id: "api-security",
    title: "API & Microservices Security Testing",
    shortTitle: "API Security Testing",
    summary:
      "Audit keamanan mendalam untuk REST API, GraphQL, dan webhook endpoints yang menjadi tulang punggung integrasi mobile, partner, dan microservices.",
    methodology: "OWASP API Security Top 10",
    scopeItems: [
      "Broken Object Level Authorization (BOLA / IDOR)",
      "JWT, OAuth2 & API Key Implementation Review",
      "Mass Assignment, Rate Limiting & Excessive Data Exposure",
      "Injection, SSRF & Improper Inventory Management",
    ],
    deliverables: [
      "Postman / cURL Proof-of-Concept reproducible",
      "Risk Matrix berbasis CVSS v3.1",
      "Guidance perbaikan untuk backend engineer",
    ],
    iconName: "code",
  },
  {
    id: "mobile-pentest",
    title: "Mobile Application Pentest (Android & iOS)",
    shortTitle: "Mobile App Pentest",
    summary:
      "Pengujian keamanan aplikasi Android (APK/AAB) dan iOS (IPA) secara statis dan dinamis untuk melindungi data pengguna, token, serta komunikasi API.",
    methodology: "OWASP MASVS & MASTG",
    scopeItems: [
      "Insecure Local Data Storage, Keychain & Shared Preferences",
      "SSL Pinning, Root/Jailbreak Detection & Anti-Tampering Review",
      "Reverse Engineering & Hardcoded Secrets Inspection",
      "Deep Link, WebView & Inter-Process Communication (IPC)",
    ],
    deliverables: [
      "Binary & Runtime Analysis Report",
      "API Traffic & Auth Validation Findings",
      "Actionable Mobile Remediation Checklist",
    ],
    iconName: "smartphone",
  },
  {
    id: "network-pentest",
    title: "Network & Infrastructure Penetration Testing",
    shortTitle: "Network & Infrastructure",
    badge: "Enterprise Focus",
    summary:
      "Simulasi serangan pada perimeter eksternal maupun jaringan internal untuk menguji efektivitas firewall, segmentasi VLAN, VPN, serta layanan server yang terekspos.",
    methodology: "PTES & NIST SP 800-115",
    scopeItems: [
      "External Attack Surface & Exposed Services Enumeration",
      "Internal Network Lateral Movement & Active Directory Audit",
      "Firewall Policy, IPS/IDS & Network Segmentation Review",
      "TLS/SSH Weak Ciphers & Legacy Protocol Assessment",
    ],
    deliverables: [
      "Attack Path & Lateral Movement Diagram",
      "Firewall & Hardening Recommendations",
      "Verifikasi ulang pasca-remediasi",
    ],
    iconName: "network",
  },
  {
    id: "cloud-security",
    title: "Cloud Security & Configuration Assessment",
    shortTitle: "Cloud Security",
    summary:
      "Evaluasi postur keamanan infrastruktur cloud (AWS, GCP, Azure) dan container environment agar bebas dari miskonfigurasi IAM, storage publik, maupun celah jaringan.",
    methodology: "CIS Benchmarks & Cloud Security Best Practices",
    scopeItems: [
      "IAM Role, Policy & Least-Privilege Access Audit",
      "Public S3 / Object Storage & Secrets Management Check",
      "VPC, Security Group & Ingress/Egress Exposure Review",
      "Docker & Kubernetes Baseline Security Assessment",
    ],
    deliverables: [
      "Cloud Misconfiguration Prioritized Findings",
      "IAM & Architecture Hardening Blueprint",
      "Compliance Alignment Summary",
    ],
    iconName: "cloud",
  },
  {
    id: "va-hardening",
    title: "Vulnerability Assessment & Hardening Review",
    shortTitle: "Vulnerability Assessment",
    summary:
      "Pemetaan kerentanan secara terstruktur yang dikombinasikan dengan verifikasi manual—menghilangkan false positives sehingga tim IT bisa fokus pada risiko nyata.",
    methodology: "Manual Validation + CVSS Prioritization",
    scopeItems: [
      "External & Internal Asset Discovery",
      "False-Positive Filtering dengan Manual Verification",
      "OS, Web Server, Database & Middleware Hardening Review",
      "Prioritized Patch & Mitigation Roadmap",
    ],
    deliverables: [
      "Clean Vulnerability Inventory (Zero Noise)",
      "Quick-Win vs Long-Term Mitigation Plan",
      "Executive Risk Summary",
    ],
    iconName: "shield",
  },
  {
    id: "source-code-review",
    title: "Secure Source Code Review",
    shortTitle: "Source Code Review",
    summary:
      "Kombinasi SAST dan manual code audit untuk mendeteksi celah keamanan, race condition, insecure cryptography, dan hardcoded credentials sejak fase development.",
    methodology: "OWASP Code Review Guide",
    scopeItems: [
      "Authentication, Authorization & Session Flow Audit",
      "Input Validation, Deserialization & Query Construction",
      "Hardcoded Secrets, API Keys & Dependency Risk Check",
      "Secure Coding Best Practices Mentoring untuk Developer",
    ],
    deliverables: [
      "Line-by-Line Findings dengan Code Fix Examples",
      "Dependency & Secret Exposure Report",
      "Developer Walkthrough Session",
    ],
    iconName: "fileCode",
  },
  {
    id: "adversary-simulation",
    title: "Phishing Simulation & Readiness Assessment",
    shortTitle: "Adversary & Phishing Sim",
    summary:
      "Pengujian kesiapan tim dan kontrol keamanan terhadap skenario serangan realistis—mengukur respons deteksi, alert monitoring, serta kesadaran keamanan pengguna.",
    methodology: "MITRE ATT&CK Aligned Scenarios",
    scopeItems: [
      "Controlled Phishing & Credential Awareness Campaign",
      "SOC / Blue Team Detection & Alert Validation",
      "Perimeter & Endpoint Defense Effectiveness Check",
      "Security Awareness Metrics & Improvement Plan",
    ],
    deliverables: [
      "Click & Reporting Rate Analytics",
      "Detection Gap & Response Time Review",
      "Tailored Security Awareness Recommendations",
    ],
    iconName: "target",
  },
];

export const corePillars: PillarItem[] = [
  {
    title: "Manual Verification, Zero Noise",
    description:
      "Tidak sekadar menjalankan automated scanner. Setiap temuan diverifikasi secara manual agar laporan bebas false positive dan langsung actionable.",
  },
  {
    title: "Engineering-First Mindset",
    description:
      "Berangkat dari latar belakang 6+ tahun mengoperasikan firewall, WAF, IPS, dan enterprise infrastructure—rekomendasi perbaikan selalu realistis dan sesuai arsitektur produksi.",
  },
  {
    title: "Clear Indo + English Reporting",
    description:
      "Laporan disusun rapi dalam format Executive Summary (untuk manajemen/auditor) dan Technical Report dengan PoC jelas bagi tim developer & infra.",
  },
  {
    title: "Strict NDA & Confidentiality",
    description:
      "Setiap pengujian diawali Scope & Rules of Engagement yang jelas serta perjanjian kerahasiaan (NDA) untuk menjaga keamanan data dan aset Anda.",
  },
];

export const methodologySteps: MethodologyStep[] = [
  {
    step: "01",
    title: "Scoping & Rules of Engagement",
    subtitle: "Pre-Engagement",
    description:
      "Menentukan target URL/IP/aplikasi, batasan pengujian, jadwal testing, kontak darurat, serta penandatanganan NDA & Authorization Letter.",
  },
  {
    step: "02",
    title: "Reconnaissance & Threat Modeling",
    subtitle: "Information Gathering",
    description:
      "Pemetaan attack surface, teknologi yang digunakan, endpoint tersembunyi, serta identifikasi alur bisnis paling kritis.",
  },
  {
    step: "03",
    title: "Vulnerability Discovery & Manual Testing",
    subtitle: "Assessment",
    description:
      "Pengujian menyeluruh mengacu pada OWASP, PTES, dan NIST—menggabungkan analisis otomatis dengan eksplorasi manual mendalam.",
  },
  {
    step: "04",
    title: "Controlled Exploitation",
    subtitle: "Impact Validation",
    description:
      "Membuktikan dampak nyata (Proof of Concept) secara terkendali tanpa mengganggu ketersediaan sistem produksi Anda.",
  },
  {
    step: "05",
    title: "Reporting & Remediation Support",
    subtitle: "Deliverables",
    description:
      "Penyerahan laporan lengkap (CVSS v3.1, PoC, dan code/config fix) diikuti sesi walkthrough bersama tim teknis Anda.",
  },
  {
    step: "06",
    title: "Free Retest & Verification",
    subtitle: "Closure",
    description:
      "Verifikasi ulang (1x free retest) setelah tim Anda menerapkan perbaikan untuk memastikan seluruh celah kritikal benar-benar tertutup.",
  },
];

export const industrySectors = [
  {
    name: "Banking & Financial Services",
    detail: "Keamanan portal nasabah, API transaksi, dan kepatuhan regulasi keuangan.",
  },
  {
    name: "SaaS, Startup & Digital Platform",
    detail: "Build security from day one sebelum product launch maupun enterprise onboarding.",
  },
  {
    name: "E-Commerce & Retail",
    detail: "Proteksi checkout flow, integrasi payment gateway, dan data pelanggan.",
  },
  {
    name: "Enterprise, Mining & Logistics",
    detail: "Assessment jaringan internal, VPN, ERP, dan sistem operasional multi-site.",
  },
  {
    name: "Healthcare & Education",
    detail: "Perlindungan data sensitif pasien, rekam medis, dan platform akademik.",
  },
  {
    name: "Government & BUMN",
    detail: "Pengujian aplikasi layanan publik dan penguatan postur ketahanan siber.",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "PCNSE (Palo Alto Networks Certified Network Security Engineer)",
    issuer: "Palo Alto Networks",
  },
  {
    name: "FCP Network Security",
    issuer: "Fortinet",
  },
  {
    name: "Certified Zscaler Zero Trust Associate (ZTCA)",
    issuer: "Zscaler",
  },
  {
    name: "Certified Forcepoint DLP & Web Security Administrator",
    issuer: "Forcepoint",
  },
  {
    name: "Certified SCTA Skybox Security",
    issuer: "Skybox Security",
  },
  {
    name: "Certified Trend Micro Professional & Mimecast Associate",
    issuer: "Trend Micro / Mimecast",
  },
];

export const experienceHighlights = [
  {
    period: "2020 — Present",
    role: "Cybersecurity Engineer",
    summary:
      "Mengimplementasikan, memelihara, dan memvalidasi kontrol keamanan enterprise (Firewall, IPS, WAF/Load Balancer, DLP) di lingkungan perbankan, keuangan, pertambangan, pemerintahan, dan telekomunikasi.",
  },
  {
    period: "2016 — 2020",
    role: "Infrastructure & Tier-2 Technical Support",
    summary:
      "Menangani operasional infrastruktur IT, jaringan LAN/WLAN, dan dukungan sistem perbankan serta aplikasi bisnis dengan standar SLA ketat.",
  },
];
