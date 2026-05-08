import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native";
import postimage from "@/assets/images/postit.jpg";
import { useRouter } from "expo-router";
const HomeScreen = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Image source={postimage} style={styles.image} />
      <Text style={styles.title}>Welcome To Notes app</Text>
      <Text style={styles.subtitle}>Capture your thoughts</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          router.push("/notes");
        }}
      >
        <Text style={styles.buttontitle}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    alignItems: "center",
    borderRadius: 10,
  },
  buttontitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default HomeScreen;
