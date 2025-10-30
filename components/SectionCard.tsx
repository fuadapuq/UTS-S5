import { View, Text } from "react-native"
import tw from "twrnc"
import type React from "react"
import { colors } from "@/utils/colors"

interface SectionCardProps {
  title: string
  description: string
  icon?: React.ReactNode
}

export default function SectionCard({ title, description, icon }: SectionCardProps) {
  return (
    <View
      style={[
        tw`rounded-lg p-4 border gap-3`,
        {
          backgroundColor: colors.backgroundSecondary,
          borderColor: colors.backgroundTertiary,
        },
      ]}
    >
      <View style={tw`flex-row items-center gap-3`}>
        {icon && <View>{icon}</View>}
        <Text style={[tw`text-lg font-semibold flex-1`, { color: colors.foreground }]}>{title}</Text>
      </View>
      <Text style={[tw`leading-6`, { color: colors.foregroundSecondary }]}>{description}</Text>
    </View>
  )
}
