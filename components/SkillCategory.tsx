import type React from "react"
import { View, Text } from "react-native"
import tw from "twrnc"
import SkillBar from "./SkillBar"
import { colors } from "@/utils/colors"

interface SkillCategoryProps {
  category: string
  skills: Array<{
    name: string
    percentage: number
  }>
  icon?: React.ReactNode
}

export default function SkillCategory({ category, skills, icon }: SkillCategoryProps) {
  return (
    <View
      style={[
        tw`rounded-lg p-4 gap-4`,
        {
          backgroundColor: `${colors.backgroundTertiary}80`,
        },
      ]}
    >
      <View style={tw`flex-row items-center gap-2`}>
        {icon && <View>{icon}</View>}
        <Text style={[tw`text-base font-semibold`, { color: colors.foreground }]}>{category}</Text>
      </View>

      <View style={tw`gap-3`}>
        {skills.map((skill, idx) => (
          <SkillBar key={idx} name={skill.name} percentage={skill.percentage} />
        ))}
      </View>
    </View>
  )
}
