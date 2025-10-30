import { useWindowDimensions } from "react-native"

export const useResponsive = () => {
  const { width, height } = useWindowDimensions()

  const isMobile = width < 600
  const isTablet = width >= 600 && width < 1024
  const isWeb = width >= 1024
  const isLandscape = width > height

  const containerWidth = isWeb ? Math.min(width - 48, 1200) : width - 32

  return {
    width,
    height,
    isMobile,
    isTablet,
    isWeb,
    isLandscape,
    containerWidth,
    isSmallScreen: width < 375,
    isLargeScreen: width > 1200,
  }
}
