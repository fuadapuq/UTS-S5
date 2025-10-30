import { View, Text } from "react-native"
import tw from "twrnc"
import { Briefcase } from "lucide-react-native"
import { colors } from "@/utils/colors"

export default function ExperienceSection() {
  return (
    <View
      style={[
        tw`rounded-lg p-4 border gap-4`,
        {
          backgroundColor: colors.backgroundSecondary,
          borderColor: colors.backgroundTertiary,
        },
      ]}
    >
      <View style={tw`flex-row items-center gap-3`}>
        <Briefcase size={24} color={colors.primary} />
        <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Experience</Text>
      </View>

      <View style={tw`gap-3`}>
        <View style={[tw`border-l-2 pl-4 py-2`, { borderColor: colors.primary }]}>
          <Text style={[tw`font-semibold`, { color: colors.foreground }]}>Senior Developer</Text>
          <Text style={[tw`text-sm`, { color: colors.primary }]}>Tech Company • 2023 - Present</Text>
          <Text style={[tw`text-sm mt-1`, { color: colors.foregroundSecondary }]}>
            Leading development of mobile and web applications
          </Text>
        </View>

        <View style={[tw`border-l-2 pl-4 py-2`, { borderColor: colors.accent }]}>
          <Text style={[tw`font-semibold`, { color: colors.foreground }]}>Full Stack Developer</Text>
          <Text style={[tw`text-sm`, { color: colors.accent }]}>Startup • 2021 - 2023</Text>
          <Text style={[tw`text-sm mt-1`, { color: colors.foregroundSecondary }]}>
            Built scalable applications using React and Node.js
          </Text>
        </View>
      </View>
    </View>
  )
}
