import type React from "react"
import { View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"

interface GradientBackgroundProps {
  children: React.ReactNode
  colors?: string[]
}

export default function GradientBackground({ children, colors = ["#0f172a", "#1e293b"] }: GradientBackgroundProps) {
  return (
    <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View className="flex-1">{children}</View>
    </LinearGradient>
  )
}
