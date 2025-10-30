import { View, Text, Dimensions, ScrollView } from "react-native"
import tw from "twrnc"
import { BarChart } from "react-native-chart-kit"
import { colors } from "@/utils/colors"

export default function SkillsChart() {
  const screenWidth = Dimensions.get("window").width

  const data = {
    labels: ["React", "TypeScript", "Node.js", "React Native", "UI/UX"],
    datasets: [
      {
        data: [95, 90, 88, 92, 85],
        color: (opacity = 1) => `rgba(132, 204, 22, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  }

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
      <Text style={[tw`text-lg font-semibold`, { color: colors.foreground }]}>Skill Proficiency</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <BarChart
          data={data}
          width={screenWidth - 40}
          height={220}
          yAxisLabel=""
          yAxisSuffix="%"
          chartConfig={{
            backgroundColor: colors.backgroundSecondary,
            backgroundGradientFrom: colors.backgroundSecondary,
            backgroundGradientTo: colors.backgroundSecondary,
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(132, 204, 22, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(203, 213, 225, ${opacity})`,
            style: {
              borderRadius: 8,
            },
            propsForDots: {
              r: "4",
              strokeWidth: "2",
              stroke: colors.primary,
            },
          }}
          style={{
            marginVertical: 8,
            borderRadius: 8,
          }}
        />
      </ScrollView>
    </View>
  )
}
