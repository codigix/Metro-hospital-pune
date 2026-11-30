import {
  Activity, Baby, Bean, Bone, Brain, Bug, Droplets, Dumbbell, Ear, Filter, Flower2,
  HeartPulse, Ribbon, Scissors, ShieldPlus, Stethoscope, Wind, type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  activity: Activity, baby: Baby, bean: Bean, bone: Bone, brain: Brain, bug: Bug,
  droplets: Droplets, dumbbell: Dumbbell, ear: Ear, filter: Filter, flower: Flower2,
  "heart-pulse": HeartPulse, ribbon: Ribbon, scissors: Scissors, "shield-plus": ShieldPlus,
  stethoscope: Stethoscope, wind: Wind,
};

export function DeptIcon({ name, className }: { name: string; className?: string }) {
  const Icon = MAP[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden />;
}
