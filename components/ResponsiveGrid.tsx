import { View } from "react-native"
import type React from "react"
import { useResponsive } from "@/hooks/useResponsive"

interface ResponsiveGridProps {
  children: React.ReactNode
  columns?: {
    mobile: number
    tablet: number
    web: number
  }
  gap?: number
}

export default function ResponsiveGrid({
  children,
  columns = { mobile: 1, tablet: 2, web: 3 },
  gap = 16,
}: ResponsiveGridProps) {
  const { isMobile, isTablet, isWeb } = useResponsive()

  const numColumns = isWeb ? columns.web : isTablet ? columns.tablet : columns.mobile
  const childArray = Array.isArray(children) ? children : [children]

  return (
    <View className="gap-4">
      {Array.from({ length: Math.ceil(childArray.length / numColumns) }).map((_, rowIdx) => (
        <View key={rowIdx} className="flex-row gap-4">
          {childArray.slice(rowIdx * numColumns, (rowIdx + 1) * numColumns).map((child, colIdx) => (
            <View key={colIdx} style={{ flex: 1 }}>
              {child}
            </View>
          ))}
        </View>
      ))}
    </View>
  )
}
