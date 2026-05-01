import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MatchesProvider } from "./context/MatchesContext";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <MatchesProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </MatchesProvider>
    </GestureHandlerRootView>
  );
}