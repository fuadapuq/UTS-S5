import { View, Text } from "react-native"
import tw from "twrnc"
import { colors } from "@/utils/colors"

interface BadgeProps {
  label: string
  variant?: "primary" | "accent" | "success" | "warning" | "error"
  size?: "sm" | "md" | "lg"
}

export default function Badge({ label, variant = "primary", size = "md" }: BadgeProps) {
  const variantColors = {
    primary: { bg: `${colors.primary}30`, text: colors.primary },
    accent: { bg: `${colors.accent}30`, text: colors.accent },
    success: { bg: `${colors.success}30`, text: colors.success },
    warning: { bg: `${colors.warning}30`, text: colors.warning },
    error: { bg: `${colors.error}30`, text: colors.error },
  }

  const sizeStyles = {
    sm: tw`px-2 py-1`,
    md: tw`px-3 py-1.5`,
    lg: tw`px-4 py-2`,
  }

  const sizeText = {
    sm: tw`text-xs`,
    md: tw`text-sm`,
    lg: tw`text-base`,
  }

  const variant_colors = variantColors[variant]

  return (
    <View style={[tw`rounded-full`, sizeStyles[size], { backgroundColor: variant_colors.bg }]}>
      <Text style={[tw`font-semibold`, sizeText[size], { color: variant_colors.text }]}>{label}</Text>
    </View>
  )
}
