import { Text, Pressable } from "react-native"
import type { LucideIcon } from "lucide-react-native"

interface ContactButtonProps {
  icon: LucideIcon
  label: string
  onPress?: () => void
  variant?: "primary" | "accent"
}

export default function ContactButton({ icon: Icon, label, onPress, variant = "primary" }: ContactButtonProps) {
  const bgColor = variant === "primary" ? "bg-primary/10" : "bg-accent/10"
  const textColor = variant === "primary" ? "text-primary" : "text-accent"
  const iconColor = variant === "primary" ? "#84cc16" : "#a3e635"

  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center gap-3 ${bgColor} px-4 py-3 rounded-lg border border-background-tertiary`}
    >
      <Icon size={20} color={iconColor} />
      <Text className={`font-semibold ${textColor}`}>{label}</Text>
    </Pressable>
  )
}
