import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false // This hides the Expo navigation bar
        }} 
      />
    </Stack>
  );
}