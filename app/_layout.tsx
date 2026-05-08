import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffc080",
        },
        headerTintColor: "#ffff",
        headerTitleAlign: "center",
        headerBackTitleStyle: {
          fontSize: 20,
        },
        contentStyle: {
          paddingHorizontal: 10,
          backgroundColor: "#fff",
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="notes" options={{ headerTitle: "Notes" }} />
    </Stack>
  );
}
