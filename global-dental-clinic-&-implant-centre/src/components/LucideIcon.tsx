import React from 'react';
import {
  HeartPulse,
  Flame,
  Sparkles,
  Workflow,
  Baby,
  Award,
  Activity,
  Paintbrush,
  PhoneCall,
  Star,
  Users,
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  Check,
  ChevronDown,
  ChevronUp,
  Calendar,
  MessageSquare,
  Building,
  CheckCircle,
  ThumbsUp,
  ExternalLink,
  ShieldAlert,
  Map,
  Plus,
  Compass,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  HeartPulse,
  Flame,
  Sparkles,
  Workflow,
  Baby,
  Award,
  Activity,
  Paintbrush,
  PhoneCall,
  Star,
  Users,
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  Check,
  ChevronDown,
  ChevronUp,
  Calendar,
  MessageSquare,
  Building,
  CheckCircle,
  ThumbsUp,
  ExternalLink,
  ShieldAlert,
  Map,
  Plus,
  Compass,
  ArrowRight
};

export type IconType = keyof typeof iconMap;

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const LucideIcon: React.FC<LucideIconProps> = ({ name, className = '', size = 20 }) => {
  // Safe fallback to HeartPulse if the icon name doesn't match
  const IconComponent = iconMap[name as IconType] || HeartPulse;
  return <IconComponent className={className} size={size} />;
};
