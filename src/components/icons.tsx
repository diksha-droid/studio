import {
  Briefcase,
  Users,
  Calendar,
  Truck,
  ShieldCheck,
  Handshake,
  Cpu,
  MoreHorizontal,
  type LucideProps,
  ArrowDown,
  Minus,
  ArrowUp,
} from 'lucide-react';
import { Team, Urgency } from '@/lib/types';

export const TeamIcons: Record<Team, React.ElementType<LucideProps>> = {
  "Leadership": Briefcase,
  "Recruitment": Users,
  "Scheduling": Calendar,
  "Field Ops": Truck,
  "QC": ShieldCheck,
  "Account Management": Handshake,
};

export const UrgencyIcons: Record<Urgency, React.ElementType<LucideProps>> = {
  "Low": ArrowDown,
  "Medium": Minus,
  "High": ArrowUp,
};
