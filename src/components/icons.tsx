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
import { TargetArea, Impact } from '@/lib/types';

export const TargetAreaIcons: Record<TargetArea, React.ElementType<LucideProps>> = {
  "Recruitment": Users,
  "CEO": Briefcase,
  "Scheduling": Calendar,
  "Field Ops": Truck,
  "QC": ShieldCheck,
  "Account Management": Handshake,
  "Technology": Cpu,
  "Other": MoreHorizontal,
};

export const ImpactIcons: Record<Impact, React.ElementType<LucideProps>> = {
  "low": ArrowDown,
  "medium": Minus,
  "high": ArrowUp,
};
