
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />

      <Stack.Screen
        name="transaction/new"
        options={{
  presentation: "modal",
  animation: "slide_from_bottom",
}}
      />
    </Stack>
  );
}
