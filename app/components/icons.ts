import {
  Award,
  BrainCircuit,
  CalendarCheck,
  Cloud,
  CodeXml,
  Headset,
  LifeBuoy,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** Icons that data/nexus.json can name. Add one here before using its name in the JSON. */
const icons: Record<string, LucideIcon> = {
  Award,
  BrainCircuit,
  CalendarCheck,
  Cloud,
  CodeXml,
  Headset,
  LifeBuoy,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Workflow,
};

/** The icon for a name from the JSON, or a neutral fallback for an unknown name. */
export function getIcon(name: string): LucideIcon {
  return icons[name] ?? Sparkles;
}
