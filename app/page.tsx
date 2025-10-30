"use client"

import { View, ScrollView, Text } from "react-native"
import ProfileHeader from "@/components/ProfileHeader"
import ProjectCard from "@/components/ProjectCard"
import SkillsChart from "@/components/SkillsChart"
import ExperienceTimeline from "@/components/ExperienceTimeline"
import EducationCard from "@/components/EducationCard"
import { projectsData } from "@/data/projects"
import tw from "twrnc"

export default function Page() {
  const educationData = [
    {
      id: "1",
      institution: "Institut Teknologi dan Kesehatan Mahardika Cirebon",
      degree: "Bachelor of Science",
      field: "Information Technology",
      year: "2020 - 2024",
      gpa: "3.8",
      description: "Specialized in Full Stack Development and Web Technologies",
    },
  ]

  return (
    <View style={tw`flex-1 bg-background`}>
      <ScrollView style={tw`flex-1`} showsVerticalScrollIndicator={false}>
        <View style={tw`px-4 py-6 gap-6`}>
          {/* Profile Header Section */}
          <ProfileHeader />

          {/* Skills Chart Section */}
          <SkillsChart />

          {/* Featured Projects Section */}
          <View style={tw`gap-3`}>
            <View>
              <Text style={tw`text-2xl font-bold text-foreground`}>Featured Projects</Text>
              <Text style={tw`text-foreground-secondary text-sm mt-1`}>Showcase of my best work and recent projects</Text>
            </View>
            <View style={tw`gap-4`}>
              {projectsData
                .filter((project) => project.featured)
                .map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
            </View>
          </View>

          {/* All Projects Section */}
          <View style={tw`gap-3`}>
            <View>
              <Text style={tw`text-2xl font-bold text-foreground`}>All Projects</Text>
              <Text style={tw`text-foreground-secondary text-sm mt-1`}>Complete portfolio of projects and applications</Text>
            </View>
            <View style={tw`gap-4`}>
              {projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </View>
          </View>

          {/* Experience Section */}
          <ExperienceTimeline />

          {/* Education Section */}
          <View style={tw`gap-3`}>
            <View>
              <Text style={tw`text-2xl font-bold text-foreground`}>Education</Text>
              <Text style={tw`text-foreground-secondary text-sm mt-1`}>Academic background and qualifications</Text>
            </View>
            <View>
              {educationData.map((edu) => (
                <EducationCard key={edu.id} education={edu} />
              ))}
            </View>
          </View>

          {/* Footer Spacing */}
          <View style={tw`h-8`} />
        </View>
      </ScrollView>
    </View>
  )
}
