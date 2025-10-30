import { View, Text } from "react-native"
import tw from "twrnc"
import { colors } from "@/utils/colors"

interface SkillBarProps {
  name: string
  percentage: number
  color?: "primary" | "accent" | "success"
}

export default function SkillBar({ name, percentage, color = "primary" }: SkillBarProps) {
  const colorMap = {
    primary: colors.primary,
    accent: colors.accent,
    success: colors.success,
  }

  return (
    <View style={tw`gap-1.5`}>
      <View style={tw`flex-row justify-between items-center`}>
        <Text style={[tw`text-sm font-medium`, { color: colors.foreground }]}>{name}</Text>
        <Text style={[tw`text-xs font-semibold`, { color: colors.primary }]}>{percentage}%</Text>
      </View>
      <View style={[tw`h-2 rounded-full overflow-hidden`, { backgroundColor: colors.backgroundTertiary }]}>
        <View
          style={[
            tw`h-full rounded-full`,
            {
              width: `${percentage}%`,
              backgroundColor: colorMap[color],
            },
          ]}
        />
      </View>
    </View>
  )
}
