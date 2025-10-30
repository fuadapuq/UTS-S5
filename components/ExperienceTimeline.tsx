import { View, Text } from "react-native"
import tw from "twrnc"
import { Briefcase } from "lucide-react-native"
import TimelineItem from "./TimelineItem"
import { colors } from "@/utils/colors"

export default function ExperienceTimeline() {
  const experiences = [
    {
      id: "1",
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc",
      period: "2023 - Present",
      location: "Jakarta, Indonesia",
      description: "Leading development of enterprise applications with focus on scalability and performance",
    },
    {
      id: "2",
      title: "Full Stack Developer",
      company: "Digital Solutions Startup",
      period: "2021 - 2023",
      location: "Bandung, Indonesia",
      description: "Built scalable web and mobile applications using modern tech stack",
    },
    {
      id: "3",
      title: "Junior Developer",
      company: "Web Agency",
      period: "2020 - 2021",
      location: "Cirebon, Indonesia",
      description: "Developed responsive websites and web applications for various clients",
    },
  ]

  return (
    <View
      style={[
        tw`rounded-lg p-4 border gap-4`,
        {
          backgroundColor: colors.backgroundSecondary,
          borderColor: colors.backgroundTertiary,
        },
      ]}
    >
      <View style={tw`flex-row items-center gap-3`}>
        <Briefcase size={24} color={colors.primary} />
        <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Work Experience</Text>
      </View>

      <View style={tw`gap-2`}>
        {experiences.map((exp, idx) => (
          <TimelineItem
            key={exp.id}
            title={exp.title}
            subtitle={exp.company}
            description={exp.description}
            date={exp.period}
            isLast={idx === experiences.length - 1}
          />
        ))}
      </View>
    </View>
  )
}
