import { View, Pressable } from "react-native"
import tw from "twrnc"
import { Mail, Linkedin, Github, Globe } from "lucide-react-native"
import { colors } from "@/utils/colors"

interface SocialLinksProps {
  onPress?: (platform: string) => void
}

export default function SocialLinks({ onPress }: SocialLinksProps) {
  const links = [
    { icon: Mail, label: "email", color: colors.primary },
    { icon: Linkedin, label: "linkedin", color: colors.primary },
    { icon: Github, label: "github", color: colors.primary },
    { icon: Globe, label: "website", color: colors.accent },
  ]

  return (
    <View style={tw`flex-row gap-3 justify-center`}>
      {links.map((link) => {
        const Icon = link.icon
        return (
          <Pressable
            key={link.label}
            onPress={() => onPress?.(link.label)}
            style={[
              tw`w-12 h-12 rounded-full border items-center justify-center`,
              {
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.backgroundTertiary,
              },
            ]}
          >
            <Icon size={20} color={link.color} />
          </Pressable>
        )
      })}
    </View>
  )
}
