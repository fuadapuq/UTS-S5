import { View, Text, Linking, Pressable } from "react-native"
import tw from "twrnc"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react-native"
import { colors } from "@/utils/colors"

export default function ContactScreen() {
  const insets = useSafeAreaInsets()

  const contactInfo = [
    {
      icon: <Mail size={20} color={colors.primary} />,
      label: "Email",
      value: "fuazis34@gmail.com",
      action: () => Linking.openURL("mailto:fuazis34@gmail.com"),
    },
    {
      icon: <Phone size={20} color={colors.primary} />,
      label: "Phone",
      value: "+62 812 229 066 007",
      action: () => Linking.openURL("tel:+62812229066007"),
    },
    {
      icon: <MapPin size={20} color={colors.primary} />,
      label: "Location",
      value: "Cirebon, Indonesia",
    },
    {
      icon: <Github size={20} color={colors.primary} />,
      label: "GitHub",
      value: "@fuadapuq",
      action: () => Linking.openURL("https://github.com/fuadapuq"),
    },
    {
      icon: <Linkedin size={20} color={colors.primary} />,
      label: "LinkedIn",
      value: "fuadapuq",
      action: () => Linking.openURL("https://linkedin.com/in/fuadapuq"),
    },
  ]

  return (
    <View 
      style={[
        tw`flex-1`, 
        { 
          backgroundColor: colors.background,
          paddingTop: insets.top + 16,
          paddingHorizontal: 16,
        }
      ]}
    >
      <Text style={[tw`text-2xl font-bold mb-2`, { color: colors.foreground }]}>Contact Me</Text>
      <Text style={[tw`text-base mb-6`, { color: colors.foregroundSecondary }]}>
        Feel free to reach out through any of these channels
      </Text>

      <View style={tw`gap-4`}>
        {contactInfo.map((item, index) => (
          <Pressable
            key={index}
            onPress={item.action}
            style={[
              tw`flex-row items-center p-4 rounded-lg border`,
              { 
                backgroundColor: colors.backgroundSecondary,
                borderColor: colors.backgroundTertiary,
              }
            ]}
          >
            {item.icon}
            <View style={tw`ml-3`}>
              <Text style={[tw`text-sm`, { color: colors.foregroundSecondary }]}>{item.label}</Text>
              <Text style={[tw`text-base font-medium`, { color: colors.foreground }]}>{item.value}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  )
}