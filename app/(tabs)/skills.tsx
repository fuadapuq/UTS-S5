import { View, ScrollView, Text } from "react-native"
import tw from "twrnc"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useResponsive } from "@/hooks/useResponsive"
import { Code2, Database, Palette, Zap } from "lucide-react-native"
import ScreenHeader from "@/components/ScreenHeader"
import SkillsChart from "@/components/SkillsChart"
import ExperienceTimeline from "@/components/ExperienceTimeline"
import SkillCategory from "@/components/SkillCategory"
import { colors } from "@/utils/colors"

export default function SkillsScreen() {
  const insets = useSafeAreaInsets()
  const { isMobile, isTablet } = useResponsive()

  const paddingHorizontal = isMobile ? 16 : isTablet ? 24 : 32

  const frontendSkills = [
    { name: "React", percentage: 95 },
    { name: "React Native", percentage: 92 },
    { name: "TypeScript", percentage: 90 },
    { name: "Tailwind CSS", percentage: 88 },
  ]

  const backendSkills = [
    { name: "Node.js", percentage: 88 },
    { name: "Express", percentage: 85 },
    { name: "PostgreSQL", percentage: 82 },
    { name: "MongoDB", percentage: 80 },
  ]

  const toolsSkills = [
    { name: "Git", percentage: 95 },
    { name: "Docker", percentage: 75 },
    { name: "AWS", percentage: 70 },
    { name: "CI/CD", percentage: 80 },
  ]

  const designSkills = [
    { name: "UI Design", percentage: 85 },
    { name: "UX Principles", percentage: 80 },
    { name: "Figma", percentage: 88 },
    { name: "Responsive Design", percentage: 92 },
  ]

  return (
    <ScrollView
      style={[tw`flex-1`, { backgroundColor: colors.background }]}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: insets.bottom + 80,
        paddingHorizontal,
      }}
    >
      <View style={tw`gap-6`}>
        <ScreenHeader title="Skills & Experience" subtitle="Technical expertise and work history" />

        <View style={tw`gap-6`}>
          <SkillsChart />

          <View style={tw`gap-3`}>
            <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Skill Categories</Text>

            <SkillCategory
              category="Frontend Development"
              skills={frontendSkills}
              icon={<Code2 size={20} color={colors.primary} />}
            />

            <SkillCategory
              category="Backend Development"
              skills={backendSkills}
              icon={<Database size={20} color={colors.primary} />}
            />

            <SkillCategory
              category="Tools & DevOps"
              skills={toolsSkills}
              icon={<Zap size={20} color={colors.accent} />}
            />

            <SkillCategory
              category="Design & UX"
              skills={designSkills}
              icon={<Palette size={20} color={colors.accent} />}
            />
          </View>

          <ExperienceTimeline />
        </View>
      </View>
    </ScrollView>
  )
}
