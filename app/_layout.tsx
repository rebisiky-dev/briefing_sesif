import { Stack } from "expo-router";
import { BriefingProvider } from "../context/BriefingContext";

export default function RootLayout() {
  return (
    <BriefingProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </BriefingProvider>
  );
}
