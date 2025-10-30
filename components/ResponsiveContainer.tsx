import { View } from "react-native"
import type React from "react"
import { useResponsive } from "@/hooks/useResponsive"

interface ResponsiveContainerProps {
  children: React.ReactNode
  className?: string
}

export default function ResponsiveContainer({ children, className = "" }: ResponsiveContainerProps) {
  const { isWeb, isTablet } = useResponsive()

  const paddingHorizontal = isWeb ? 48 : isTablet ? 32 : 16

  return (
    <View style={{ paddingHorizontal }} className={className}>
      {children}
    </View>
  )
}
