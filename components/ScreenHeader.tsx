import { View, Text } from "react-native"
import tw from "twrnc"
import { colors } from "@/utils/colors"

interface ScreenHeaderProps {
  title: string
  subtitle: string
}

export default function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={tw`gap-2`}>
      <Text style={[tw`text-4xl font-bold`, { color: colors.foreground }]}>{title}</Text>
      <Text style={[tw``, { color: colors.foregroundTertiary }]}>{subtitle}</Text>
      <View
        style={[
          tw`h-1 w-12 rounded-full mt-2`,
          {
            background: `linear-gradient(to right, ${colors.primary}, ${colors.accent})`,
          },
        ]}
      />
    </View>
  )
}
