import { View, ScrollView, Text } from "react-native"
import tw from "twrnc"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useResponsive } from "@/hooks/useResponsive"
import ScreenHeader from "@/components/ScreenHeader"
import ProjectCard from "@/components/ProjectCard"
import { projectsData } from "@/data/projects"
import { colors } from "@/utils/colors"

export default function ProjectsScreen() {
  const insets = useSafeAreaInsets()
  const { isMobile, isTablet } = useResponsive()

  const paddingHorizontal = isMobile ? 16 : isTablet ? 24 : 32

  const featuredProjects = projectsData.filter((p) => p.featured)
  const otherProjects = projectsData.filter((p) => !p.featured)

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
        <ScreenHeader title="Projects" subtitle="My recent work and contributions" />

        {featuredProjects.length > 0 && (
          <View style={tw`gap-4`}>
            <View>
              <Text style={[tw`text-sm font-semibold uppercase tracking-wider`, { color: colors.primary }]}>
                Featured
              </Text>
            </View>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </View>
        )}

        <View style={tw`gap-4`}>
          {otherProjects.length > 0 && (
            <View>
              <Text style={[tw`text-sm font-semibold uppercase tracking-wider`, { color: colors.accent }]}>
                All Projects
              </Text>
            </View>
          )}
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </View>

        <View
          style={[
            tw`rounded-lg p-4 border gap-3`,
            {
              backgroundColor: colors.backgroundSecondary,
              borderColor: colors.backgroundTertiary,
            },
          ]}
        >
          <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Project Stats</Text>
          <View style={tw`flex-row gap-3`}>
            <View style={tw`flex-1 items-center`}>
              <Text style={[tw`text-2xl font-bold`, { color: colors.primary }]}>{projectsData.length}</Text>
              <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Total Projects</Text>
            </View>
            <View style={tw`flex-1 items-center`}>
              <Text style={[tw`text-2xl font-bold`, { color: colors.accent }]}>{featuredProjects.length}</Text>
              <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Featured</Text>
            </View>
            <View style={tw`flex-1 items-center`}>
              <Text style={[tw`text-2xl font-bold`, { color: colors.success }]}>100%</Text>
              <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Complete</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
