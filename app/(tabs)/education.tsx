import { View, ScrollView, Text } from "react-native"
import tw from "twrnc"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useResponsive } from "@/hooks/useResponsive"
import { BookOpen, Award } from "lucide-react-native"
import ScreenHeader from "@/components/ScreenHeader"
import EducationCard from "@/components/EducationCard"
import CertificateCard from "@/components/CertificateCard"
import { educationData, certificatesData } from "@/data/education"
import { colors } from "@/utils/colors"

export default function EducationScreen() {
  const insets = useSafeAreaInsets()
  const { isMobile, isTablet } = useResponsive()

  const paddingHorizontal = isMobile ? 16 : isTablet ? 24 : 32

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
        <ScreenHeader title="Education" subtitle="Academic background and certifications" />

        <View style={tw`gap-6`}>
          {/* Education Section */}
          <View style={tw`gap-3`}>
            <View style={tw`flex-row items-center gap-2`}>
              <BookOpen size={20} color={colors.primary} />
              <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Education</Text>
            </View>
            <View style={[tw`h-1 w-12 rounded-full`, { backgroundColor: colors.primary }]} />
            {educationData.map((edu) => (
              <EducationCard key={edu.id} education={edu} />
            ))}
          </View>

          {/* Certificates Section */}
          <View style={tw`gap-3`}>
            <View style={tw`flex-row items-center gap-2`}>
              <Award size={20} color={colors.accent} />
              <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Certifications</Text>
            </View>
            <View style={[tw`h-1 w-12 rounded-full`, { backgroundColor: colors.accent }]} />
            {certificatesData.map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </View>

          {/* Summary Stats */}
          <View
            style={[
              tw`rounded-lg p-4 border gap-4 mt-4`,
              {
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.backgroundTertiary,
              },
            ]}
          >
            <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Education Summary</Text>
            <View style={tw`flex-row gap-3`}>
              <View style={tw`flex-1 items-center`}>
                <Text style={[tw`text-2xl font-bold`, { color: colors.primary }]}>{educationData.length}</Text>
                <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Degrees</Text>
              </View>
              <View style={tw`flex-1 items-center`}>
                <Text style={[tw`text-2xl font-bold`, { color: colors.accent }]}>{certificatesData.length}</Text>
                <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Certificates</Text>
              </View>
              <View style={tw`flex-1 items-center`}>
                <Text style={[tw`text-2xl font-bold`, { color: colors.success }]}>100%</Text>
                <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Completed</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
