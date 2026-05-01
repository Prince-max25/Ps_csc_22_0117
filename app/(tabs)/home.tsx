import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  Pressable,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import { useState } from "react";
import { useMatches } from "../context/MatchesContext";

const { width } = Dimensions.get("window");

const USERS = [
  {
    id: "1",
    name: "Sarah",
    age: 22,
    bio: "Love traveling ✈️",
    image: "https://i.pravatar.cc/300?img=5",
  },
  {
    id: "2",
    name: "John",
    age: 25,
    bio: "Music lover 🎵",
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: "3",
    name: "Emma",
    age: 23,
    bio: "Coffee addict ☕",
    image: "https://i.pravatar.cc/300?img=32",
  },
  {
    id: "4",
    name: "Mike",
    age: 26,
    bio: "Gym & Coding 💪",
    image: "https://i.pravatar.cc/300?img=15",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);

  const { addMatch } = useMatches();
  const [showMatch, setShowMatch] = useState(false);
  const [matchedUser, setMatchedUser] = useState<any>(null);

  const translateX = useSharedValue(0);

  // 💕 MATCH HANDLER
  const onLike = (user: any) => {
    addMatch(user);

    setMatchedUser(user);
    setShowMatch(true);

    setTimeout(() => {
      setShowMatch(false);
      setMatchedUser(null);
    }, 3000);
  };

  const nextCard = () => {
    setIndex((prev) => (prev + 1) % USERS.length);
    translateX.value = 0;
  };

  // 👉 LIKE
  const handleLike = () => {
    runOnJS(onLike)(USERS[index]);
    translateX.value = withSpring(width * 1.5);
    runOnJS(nextCard)();
  };

  // 👉 NOPE
  const handleNope = () => {
    translateX.value = withSpring(-width * 1.5);
    runOnJS(nextCard)();
  };

  // 👉 SWIPE
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd(() => {
      if (translateX.value > 120) {
        handleLike();
      } else if (translateX.value < -120) {
        handleNope();
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedCard = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const renderCard = (user: any, i: number) => {
    const isTop = i === index;

    return (
      <GestureDetector
        key={user.id}
        gesture={isTop ? panGesture : Gesture.Tap()}
      >
        <Animated.View
          style={[
            styles.card,
            {
              top: 40 * (i - index),
              zIndex: USERS.length - i,
              opacity: i < index ? 0 : 1,
            },
            isTop && animatedCard,
          ]}
        >
          <Image source={{ uri: user.image }} style={styles.image} />
          <Text style={styles.name}>
            {user.name}, {user.age}
          </Text>
          <Text style={styles.bio}>{user.bio}</Text>
        </Animated.View>
      </GestureDetector>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover 💕</Text>

      {/* CARDS */}
      <View style={styles.stack}>
        {USERS.map((user, i) => renderCard(user, i))}
      </View>

      {/* ACTION BUTTONS */}
      <View style={styles.actions}>
        <Pressable style={styles.nopeBtn} onPress={handleNope}>
          <Text style={styles.btnText}>❌</Text>
        </Pressable>

        <Pressable style={styles.likeBtn} onPress={handleLike}>
          <Text style={styles.btnText}>❤️</Text>
        </Pressable>
      </View>

      {/* 💥 MATCH POPUP */}
      {showMatch && matchedUser && (
        <View style={styles.matchOverlay}>
          <View style={styles.matchBox}>
            <Text style={styles.matchTitle}>It's a Match 💕</Text>

            <View style={styles.matchRow}>
              <Image
                source={{ uri: matchedUser.image }}
                style={styles.matchImg}
              />
              <Image
                source={{ uri: "https://i.pravatar.cc/300?img=1" }}
                style={styles.matchImg}
              />
            </View>

            <Text style={styles.matchText}>
              You and {matchedUser.name} liked each other
            </Text>

            <Pressable style={styles.matchBtn}>
              <Text style={{ color: "#fff" }}>Send Message</Text>
            </Pressable>

            <Pressable onPress={() => setShowMatch(false)}>
              <Text style={styles.keepText}>Keep Swiping</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

/* 💅 STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    paddingTop: 60,
  },

  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },

  stack: {
    flex: 1,
    width: "100%",
    alignItems: "center",
  },

  card: {
    width: width * 0.9,
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    position: "absolute",
  },

  image: {
    width: 250,
    height: 250,
    borderRadius: 20,
    marginBottom: 15,
  },

  name: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "bold",
  },

  bio: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 10,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
    position: "absolute",
    bottom: 80,
  },

  nopeBtn: {
    backgroundColor: "#1e293b",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  likeBtn: {
    backgroundColor: "#ec4899",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  btnText: {
    fontSize: 22,
  },

  /* 💕 MATCH UI */
  matchOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  matchBox: {
    alignItems: "center",
  },

  matchTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ec4899",
    marginBottom: 20,
  },

  matchRow: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 15,
  },

  matchImg: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#ec4899",
  },

  matchText: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },

  matchBtn: {
    backgroundColor: "#ec4899",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginBottom: 10,
  },

  keepText: {
    color: "#94a3b8",
    marginTop: 5,
  },
});