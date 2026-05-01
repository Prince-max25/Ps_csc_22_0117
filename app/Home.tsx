import { View, Text, Image, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useState } from "react";

const { width } = Dimensions.get("window");

const DATA = [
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
];

export default function Home() {
  const [index, setIndex] = useState(0);

  const translateX = useSharedValue(0);

  const nextCard = () => {
    setIndex((prev) => (prev + 1 < DATA.length ? prev + 1 : 0));
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd(() => {
      if (translateX.value > 120 || translateX.value < -120) {
        translateX.value = withSpring(width * 1.5);
        runOnJS(nextCard)();
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const user = DATA[index];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover 💕</Text>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.card, animatedStyle]}>
          <Image source={{ uri: user.image }} style={styles.image} />
          <Text style={styles.name}>
            {user.name}, {user.age}
          </Text>
          <Text style={styles.bio}>{user.bio}</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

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
  card: {
    width: width * 0.9,
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    position: "absolute",
    top: 120,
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
});