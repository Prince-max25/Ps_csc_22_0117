import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";

/* 👇 USERS DATABASE (for avatar per chat) */
const USERS = [
  {
    id: "1",
    name: "Sarah",
    image: "https://i.pravatar.cc/300?img=5",
  },
  {
    id: "2",
    name: "John",
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: "3",
    name: "Emma",
    image: "https://i.pravatar.cc/300?img=32",
  },
  {
    id: "4",
    name: "Mike",
    image: "https://i.pravatar.cc/300?img=15",
  },
];

type Message = {
  id: string;
  text: string;
  sender: "me" | "them";
  time: string;
  status?: "sent" | "delivered" | "read";
};

export default function ChatScreen() {
  const { id, name, image } = useLocalSearchParams();

  const currentUser = USERS.find((u) => u.id === id);

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  
  const flatListRef = useRef<FlatList>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const getTime = () => {
    const now = new Date();
    return `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
  };

  const sendMessage = () => {
    if (!text.trim()) return;

    const myMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "me",
      time: getTime(),
      status: "sent",
    };

    setMessages((prev) => [...prev, myMessage]);
    setText("");

    scrollToBottom();

    // 💬 typing indicator
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: "Hey 👋",
        sender: "them",
        time: getTime(),
      };

      setMessages((prev) => [...prev, reply]);
      scrollToBottom();

      // ✔ read receipts
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.sender === "me"
              ? { ...msg, status: "read" }
              : msg
          )
        );
      }, 800);
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={{ uri: currentUser?.image }}
          style={styles.headerAvatar}
        />
        <Text style={styles.title}>
          {currentUser?.name || "Chat"}
        </Text>
      </View>

      {/* typing */}
      {isTyping && (
        <Text style={styles.typing}>User is typing...</Text>
      )}

      {/* MESSAGES */}
      
      <FlatList
      
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => {
          const isMe = item.sender === "me";

          return (
            
            <View
              style={[
                styles.row,
                isMe ? styles.rowRight : styles.rowLeft,
              ]}
            >
              {/* 👤 avatar (only them) */}
              {!isMe && (
                <Image
                  source={{ uri: currentUser?.image }}
                  style={styles.avatar}
                />
              )}


              {/* 💬 bubble */}
              <View
                style={[
                  styles.message,
                  isMe ? styles.myMessage : styles.theirMessage,
                ]}
              >
                <Text style={styles.messageText}>{item.text}</Text>

                <View style={styles.metaRow}>
                  <Text style={styles.time}>{item.time}</Text>

                  {isMe && (
                    <Text style={styles.status}>
                      {item.status === "read"
                        ? "✓✓"
                        : "✓"}
                    </Text>
                  )}
                </View>
              </View>
            </View>
          );
        }}
      />

      {/* INPUT */}
      <View style={styles.inputBox}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type message..."
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />

        <Pressable style={styles.button} onPress={sendMessage}>
          <Text style={{ color: "#fff" }}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

/* 💅 STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 15,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 10,
  },

  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  typing: {
    color: "#94a3b8",
    marginBottom: 5,
    fontStyle: "italic",
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 5,
  },

  rowLeft: {
    justifyContent: "flex-start",
  },

  rowRight: {
    justifyContent: "flex-end",
  },

  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },

  message: {
    padding: 10,
    borderRadius: 18,
    maxWidth: "75%",
  },

  myMessage: {
    backgroundColor: "#ec4899",
    borderBottomRightRadius: 4,
  },

  theirMessage: {
    backgroundColor: "#1e293b",
    borderBottomLeftRadius: 4,
  },

  messageText: {
    color: "#fff",
    marginBottom: 5,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  time: {
    color: "#cbd5e1",
    fontSize: 10,
  },

  status: {
    color: "#cbd5e1",
    fontSize: 10,
    marginLeft: 10,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 25,
    color: "#fff",
    paddingHorizontal: 15,
  },

  button: {
    marginLeft: 10,
    backgroundColor: "#ec4899",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
  },
});