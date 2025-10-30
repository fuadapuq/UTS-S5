import { View, Text } from "react-native"
import tw from "twrnc"
import { colors } from "@/utils/colors"

interface TimelineItemProps {
  title: string
  subtitle: string
  description: string
  date: string
  isLast?: boolean
}

export default function TimelineItem({ title, subtitle, description, date, isLast = false }: TimelineItemProps) {
  return (
    <View style={tw`flex-row gap-4 pb-6`}>
      <View style={tw`items-center`}>
        <View
          style={[
            tw`w-4 h-4 rounded-full border-2`,
            { backgroundColor: colors.primary, borderColor: colors.background },
          ]}
        />
        {!isLast && <View style={[tw`w-0.5 h-16 mt-2`, { backgroundColor: `${colors.primary}50` }]} />}
      </View>

      <View style={tw`flex-1 gap-1`}>
        <Text style={[tw`text-base font-bold`, { color: colors.foreground }]}>{title}</Text>
        <Text style={[tw`text-sm font-semibold`, { color: colors.primary }]}>{subtitle}</Text>
        <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>{date}</Text>
        <Text style={[tw`text-sm mt-2 leading-5`, { color: colors.foregroundSecondary }]}>{description}</Text>
      </View>
    </View>
  )
}
