import { View, ScrollView, Pressable, Text, Linking } from "react-native"
import tw from "twrnc"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useResponsive } from "@/hooks/useResponsive"
import ProfileHeader from "@/components/ProfileHeader"
import SectionCard from "@/components/SectionCard"
import ExperienceSection from "@/components/ExperienceSection"
import SkillsPreview from "@/components/SkillsPreview"
import { Code2 } from "lucide-react-native"
import { colors } from "@/utils/colors"
import { useRouter } from "expo-router"

export default function HomeScreen() {
  const insets = useSafeAreaInsets()
  const { isMobile, isTablet } = useResponsive()
  const router = useRouter()

  const paddingHorizontal = isMobile ? 16 : isTablet ? 24 : 32

  const openGitHub = () => {
    Linking.openURL('https://github.com/')
  }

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
        <ProfileHeader />

        <View style={tw`gap-4`}>
          <SectionCard
            title="About Me"
            icon={<Code2 size={20} color={colors.primary} />}
            description="Full Stack Developer passionate about creating beautiful and functional digital experiences. Specialized in React Native, TypeScript, and modern web technologies."
          />

          <ExperienceSection />

          <SkillsPreview />

          <View
            style={[
              tw`rounded-lg p-4 border gap-3 mt-2`,
              {
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.backgroundTertiary,
              },
            ]}
          >
            <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Quick Links</Text>
            <View style={tw`flex-row gap-2`}>
              <Pressable
                style={[tw`flex-1 rounded-lg p-3 items-center`, { backgroundColor: `${colors.primary}20` }]}
                onPress={openGitHub}
              >
                <Text style={[tw`font-semibold text-sm`, { color: colors.primary }]}>View CV</Text>
              </Pressable>
              <Pressable
                style={[tw`flex-1 rounded-lg p-3 items-center`, { backgroundColor: `${colors.accent}20` }]}
                onPress={() => router.push("/contact")}
              >
                <Text style={[tw`font-semibold text-sm`, { color: colors.accent }]}>Contact</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
