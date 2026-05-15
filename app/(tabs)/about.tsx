import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
        }}
        style={styles.image}
      />

      <Text style={styles.title}>
        About Digital School
      </Text>

      <Text style={styles.description}>
        Digital School is an international school of
        programming for children and beginners from
        7 to 18 years old.
      </Text>

      <Text style={styles.text}>
        Students learn:
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          • Web Development
        </Text>

        <Text style={styles.cardText}>
          • Game Development
        </Text>

        <Text style={styles.cardText}>
          • Mobile Applications
        </Text>

        <Text style={styles.cardText}>
          • Artificial Intelligence
        </Text>

        <Text style={styles.cardText}>
          • Programming Logic
        </Text>
      </View>

      <Text style={styles.footer}>
        IMPROVISE • CODE • OVERCOME
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#0f172a",
  },

  image: {
    width: 300,
    height: 180,
    borderRadius: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 10,
  },

  description: {
    fontSize: 16,
    color: "#cbd5e1",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 24,
  },

  text: {
    fontSize: 18,
    color: "#ffffff",
    marginBottom: 10,
    alignSelf: "flex-start",
  },

  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  cardText: {
    fontSize: 16,
    color: "#f8fafc",
    marginBottom: 10,
  },

  footer: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 10,
    marginBottom: 30,
  },
});