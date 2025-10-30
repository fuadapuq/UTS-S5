import { View, Text } from "react-native"
import tw from "twrnc"
import { Code2 } from "lucide-react-native"
import SkillBar from "./SkillBar"
import { colors } from "@/utils/colors"

export default function SkillsPreview() {
  const skills = [
    { name: "React Native", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "React", level: 92 },
  ]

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
        <Code2 size={24} color={colors.primary} />
        <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Top Skills</Text>
      </View>

      <View style={tw`gap-3`}>
        {skills.map((skill, idx) => (
          <SkillBar key={idx} name={skill.name} percentage={skill.level} />
        ))}
      </View>
    </View>
  )
}
