import { View, Text, Image } from "react-native"
import tw from "twrnc"
import { useResponsive } from "@/hooks/useResponsive"
import SocialLinks from "./SocialLinks"
import { colors } from "@/utils/colors"

export default function ProfileHeader() {
  const { isWeb } = useResponsive()

  return (
    <View style={tw`items-center gap-6 pb-6`}>
      {/* Avatar with gradient border */}
      <View style={tw`relative`}>
        <View style={[tw`absolute inset-0 rounded-full blur-lg`, { backgroundColor: colors.primary, opacity: 0.75 }]} />
        <View style={[tw`w-28 h-28 rounded-full overflow-hidden border-4`, { borderColor: colors.background }]}>
          <Image
            source={require("@/assets/avatar1.jpeg")}
            style={tw`w-full h-full`}
            defaultSource={require("@/assets/avatar1.jpeg")}
          />
        </View>
      </View>

      {/* Profile Info */}
      <View style={tw`items-center gap-2`}>
        <Text style={[tw`text-4xl font-bold text-center`, { color: colors.foreground }]}>M. Fuad Azis</Text>
        <Text style={[tw`text-xl font-semibold`, { color: colors.primary }]}>Full Stack Developer</Text>
        <Text style={[tw`text-sm`, { color: colors.foregroundTertiary }]}>NPM: 623c0013</Text>
        <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>
          Institut Teknologi dan Kesehatan Mahardika Cirebon
        </Text>
      </View>

      {/* Bio Card */}
      <View
        style={[
          tw`rounded-lg p-4 border max-w-sm`,
          { backgroundColor: colors.backgroundSecondary, borderColor: colors.backgroundTertiary },
        ]}
      >
        <Text style={[tw`text-center leading-6`, { color: colors.foregroundSecondary }]}>
          Passionate developer crafting beautiful and functional digital experiences with modern technologies.
        </Text>
      </View>

      <SocialLinks />

      {/* Stats */}
      <View style={tw`flex-row gap-3 w-full`}>
        <View
          style={[
            tw`flex-1 rounded-lg p-3 border items-center`,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.backgroundTertiary },
          ]}
        >
          <Text style={[tw`text-2xl font-bold`, { color: colors.primary }]}>5+</Text>
          <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Projects</Text>
        </View>
        <View
          style={[
            tw`flex-1 rounded-lg p-3 border items-center`,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.backgroundTertiary },
          ]}
        >
          <Text style={[tw`text-2xl font-bold`, { color: colors.accent }]}>3+</Text>
          <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Years Exp</Text>
        </View>
        <View
          style={[
            tw`flex-1 rounded-lg p-3 border items-center`,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.backgroundTertiary },
          ]}
        >
          <Text style={[tw`text-2xl font-bold`, { color: colors.primary }]}>10+</Text>
          <Text style={[tw`text-xs mt-1`, { color: colors.foregroundTertiary }]}>Clients</Text>
        </View>
      </View>
    </View>
  )
}
