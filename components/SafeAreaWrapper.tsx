import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import type React from "react"

interface SafeAreaWrapperProps {
  children: React.ReactNode
  className?: string
}

export default function SafeAreaWrapper({ children, className = "" }: SafeAreaWrapperProps) {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
      className={`flex-1 ${className}`}
    >
      {children}
    </View>
  )
}
