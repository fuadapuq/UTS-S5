import { View, Text, Image, Pressable } from "react-native"
import tw from "twrnc"
import { ExternalLink, Github, Star } from "lucide-react-native"
import Badge from "./Badge"
import { colors } from "@/utils/colors"

interface ProjectCardProps {
  project: {
    id: string
    title: string
    description: string
    image: any
    technologies: string[]
    link?: string
    github?: string
    featured?: boolean
    rating?: number
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <View
      style={[
        tw`rounded-lg overflow-hidden border`,
        { backgroundColor: colors.backgroundSecondary, borderColor: colors.backgroundTertiary },
      ]}
    >
      {/* Project Image */}
      <View style={tw`relative h-48 overflow-hidden`}>
        <Image source={project.image} style={tw`w-full h-full`} defaultSource={project.image} />
        {project.featured && (
          <View
            style={[
              tw`absolute top-3 right-3 rounded-lg px-3 py-1 flex-row items-center gap-1`,
              { backgroundColor: colors.primary },
            ]}
          >
            <Star size={14} color={colors.background} fill={colors.background} />
            <Text style={[tw`text-xs font-bold`, { color: colors.background }]}>Featured</Text>
          </View>
        )}
      </View>

      {/* Project Info */}
      <View style={tw`p-4 gap-3`}>
        <View style={tw`gap-1`}>
          <Text style={[tw`text-xl font-bold`, { color: colors.foreground }]}>{project.title}</Text>
          <Text style={[tw`leading-5`, { color: colors.foregroundSecondary }]}>{project.description}</Text>
        </View>

        {/* Technologies */}
        <View style={tw`flex-row flex-wrap gap-2`}>
          {project.technologies.map((tech, idx) => (
            <Badge key={idx} label={tech} variant="primary" size="sm" />
          ))}
        </View>

        {/* Action Buttons */}
        <View style={tw`flex-row gap-2 mt-2`}>
          {project.link && (
            <Pressable
              style={[
                tw`flex-1 flex-row items-center justify-center gap-2 px-3 py-2.5 rounded-lg border`,
                {
                  backgroundColor: `${colors.primary}20`,
                  borderColor: `${colors.primary}40`,
                },
              ]}
            >
              <ExternalLink size={16} color={colors.primary} />
              <Text style={[tw`font-semibold text-sm`, { color: colors.primary }]}>View</Text>
            </Pressable>
          )}
          {project.github && (
            <Pressable
              style={[
                tw`flex-1 flex-row items-center justify-center gap-2 px-3 py-2.5 rounded-lg border`,
                {
                  backgroundColor: `${colors.accent}20`,
                  borderColor: `${colors.accent}40`,
                },
              ]}
            >
              <Github size={16} color={colors.accent} />
              <Text style={[tw`font-semibold text-sm`, { color: colors.accent }]}>Code</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  )
}
