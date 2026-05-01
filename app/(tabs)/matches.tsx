import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useMatches } from "../context/MatchesContext";
import { useRouter } from "expo-router";

export default function Matches() {
  const { matches } = useMatches();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Matches ❤️</Text>

      {matches.length === 0 ? (
        <Text style={{ color: "#94a3b8" }}>No matches yet</Text>
      ) : (
        matches.map((user) => (
          <Pressable
            key={user.id}
            style={styles.card}
            onPress={() => router.push({ pathname: '/chat/[id]', params: { id: user.id } })}
          >
            <Image source={{ uri: user.image }} style={styles.image} />
            <Text style={styles.name}>{user.name}</Text>
          </Pressable>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    paddingTop: 60,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
    width: "90%",
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  name: {
    color: "#fff",
    fontSize: 16,
  },
});