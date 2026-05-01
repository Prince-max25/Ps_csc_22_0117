import { View, Text, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LoveLink</Text>
      <Text style={styles.tagline}>Find your perfect match</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    fontSize: 40,
    color: "#fff",
    fontWeight: "bold",
  },
  tagline: {
    fontSize: 16,
    color: "#94a3b8",
    marginTop: 10,
  },
});