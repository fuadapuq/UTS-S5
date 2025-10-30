import { View, Text } from "react-native"
import tw from "twrnc"
import { BookOpen, Calendar, Award } from "lucide-react-native"
import { colors } from "@/utils/colors"

interface EducationCardProps {
  education: {
    id: string
    institution: string
    degree: string
    field: string
    year: string
    gpa?: string
    description?: string
  }
}

export default function EducationCard({ education }: EducationCardProps) {
  return (
    <View
      style={[
        tw`rounded-lg p-4 mb-3 border gap-3`,
        {
          backgroundColor: `${colors.backgroundTertiary}80`,
          borderColor: colors.backgroundTertiary,
        },
      ]}
    >
      <View style={tw`flex-row items-start gap-3`}>
        <View
          style={[
            tw`w-12 h-12 rounded-lg items-center justify-center mt-1`,
            { backgroundColor: `${colors.primary}30` },
          ]}
        >
          <BookOpen size={24} color={colors.primary} />
        </View>

        <View style={tw`flex-1 gap-2`}>
          <View>
            <Text style={[tw`text-base font-bold`, { color: colors.foreground }]}>{education.degree}</Text>
            <Text style={[tw`text-sm font-semibold`, { color: colors.primary }]}>{education.institution}</Text>
          </View>

          <View style={tw`gap-1`}>
            <Text style={[tw`text-xs`, { color: colors.foregroundSecondary }]}>{education.field}</Text>
            {education.description && (
              <Text style={[tw`text-xs leading-4`, { color: colors.foregroundTertiary }]}>{education.description}</Text>
            )}
          </View>

          <View style={tw`flex-row items-center gap-3 mt-1`}>
            <View style={tw`flex-row items-center gap-1`}>
              <Calendar size={12} color={colors.foregroundTertiary} />
              <Text style={[tw`text-xs`, { color: colors.foregroundTertiary }]}>{education.year}</Text>
            </View>
            {education.gpa && (
              <View style={tw`flex-row items-center gap-1`}>
                <Award size={12} color={colors.primary} />
                <Text style={[tw`text-xs font-semibold`, { color: colors.primary }]}>GPA: {education.gpa}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  )
}
