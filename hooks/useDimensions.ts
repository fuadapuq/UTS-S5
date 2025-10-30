import { useWindowDimensions } from "react-native"

export const useDimensions = () => {
  const { width, height } = useWindowDimensions()

  return {
    width,
    height,
    isPortrait: height > width,
    isLandscape: width > height,
  }
}
