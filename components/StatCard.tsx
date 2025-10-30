import type React from "react"
import { View, Text } from "react-native"

interface StatCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  color?: string
}

export default function StatCard({ label, value, icon, color = "primary" }: StatCardProps) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    success: "bg-success/10 text-success",
  }

  return (
    <View className={`flex-1 rounded-lg p-4 bg-background-secondary border border-background-tertiary`}>
      <View className="gap-2">
        {icon && <View>{icon}</View>}
        <Text className="text-2xl font-bold text-foreground">{value}</Text>
        <Text className="text-xs text-foreground-tertiary">{label}</Text>
      </View>
    </View>
  )
}
