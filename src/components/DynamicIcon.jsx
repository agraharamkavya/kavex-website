import * as LucideIcons from 'lucide-react'

const iconMap = {
  Globe: LucideIcons.Globe,
  ShoppingCart: LucideIcons.ShoppingCart,
  Smartphone: LucideIcons.Smartphone,
  Users: LucideIcons.Users,
  Award: LucideIcons.Award,
  Cpu: LucideIcons.Cpu,
  Shield: LucideIcons.Shield,
  IndianRupee: LucideIcons.IndianRupee,
  Zap: LucideIcons.Zap,
  HeadphonesIcon: LucideIcons.Headphones,
  Lightbulb: LucideIcons.Lightbulb,
  Heart: LucideIcons.Heart,
  Star: LucideIcons.Star,
  Handshake: LucideIcons.Handshake,
}

export function DynamicIcon({ name, className = 'w-6 h-6', ...props }) {
  const Icon = iconMap[name] || LucideIcons.Circle
  return <Icon className={className} {...props} />
}
