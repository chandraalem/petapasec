import {
  Cloud,
  Code2,
  FileCode2,
  Globe,
  Network,
  ShieldCheck,
  Smartphone,
  Target,
} from "lucide-react";
import type { ServiceItem } from "@/data/siteData";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "w-6 h-6" }: ServiceIconProps) {
  switch (name) {
    case "globe":
      return <Globe className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "network":
      return <Network className={className} />;
    case "cloud":
      return <Cloud className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "fileCode":
      return <FileCode2 className={className} />;
    case "target":
      return <Target className={className} />;
  }
}
