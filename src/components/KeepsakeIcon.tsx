import {
  Award,
  BookOpen,
  Briefcase,
  Camera,
  CloudRain,
  Coffee,
  Compass,
  Disc,
  Feather,
  Flame,
  HeartCrack,
  KeyRound,
  Mail,
  Music,
  Receipt,
  Shield,
  Star,
  Ticket,
  Train,
  Watch,
} from 'lucide-react';
import { Keepsake } from '@/types/story';

const ICON_MAP = {
  watch: Watch,
  ticket: Ticket,
  key: KeyRound,
  mail: Mail,
  disc: Disc,
  book: BookOpen,
  flame: Flame,
  compass: Compass,
  'heart-crack': HeartCrack,
  feather: Feather,
  'cloud-rain': CloudRain,
  coffee: Coffee,
  receipt: Receipt,
  camera: Camera,
  train: Train,
  shield: Shield,
  award: Award,
  briefcase: Briefcase,
  music: Music,
  star: Star,
} as const;

export function KeepsakeIcon({
  icon,
  className = 'h-4 w-4',
}: {
  icon: Keepsake['icon'];
  className?: string;
}) {
  const Icon = ICON_MAP[icon] ?? Compass;
  return <Icon className={className} />;
}
