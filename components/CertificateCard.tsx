import { View, Text, Pressable } from "react-native"
import tw from "twrnc"
import { Award, ExternalLink } from "lucide-react-native"
import { colors } from "@/utils/colors"

interface CertificateCardProps {
  certificate: {
    id: string
    name: string
    issuer: string
    date: string
    credentialId?: string
    credentialUrl?: string
    skills?: string[]
  }
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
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
          style={[tw`w-12 h-12 rounded-lg items-center justify-center mt-1`, { backgroundColor: `${colors.accent}30` }]}
        >
          <Award size={24} color={colors.accent} />
        </View>

        <View style={tw`flex-1 gap-2`}>
          <View>
            <Text style={[tw`text-base font-bold`, { color: colors.foreground }]}>{certificate.name}</Text>
            <Text style={[tw`text-sm font-semibold`, { color: colors.accent }]}>{certificate.issuer}</Text>
          </View>

          <Text style={[tw`text-xs`, { color: colors.foregroundTertiary }]}>{certificate.date}</Text>

          {certificate.skills && certificate.skills.length > 0 && (
            <View style={tw`flex-row flex-wrap gap-1 mt-2`}>
              {certificate.skills.map((skill, idx) => (
                <View key={idx} style={[tw`rounded px-2 py-1`, { backgroundColor: `${colors.accent}20` }]}>
                  <Text style={[tw`text-xs`, { color: colors.accent }]}>{skill}</Text>
                </View>
              ))}
            </View>
          )}

          {certificate.credentialUrl && (
            <Pressable style={tw`flex-row items-center gap-1 mt-2`}>
              <ExternalLink size={12} color={colors.accent} />
              <Text style={[tw`text-xs font-semibold`, { color: colors.accent }]}>View Credential</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  )
}
