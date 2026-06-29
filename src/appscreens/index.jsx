import { StyleSheet, Text, View } from "react-native";

export default function AppScreens() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>App Screens</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 18,
    fontWeight: "600",
  },
});
