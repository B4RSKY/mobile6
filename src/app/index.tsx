import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Tactical Command HQ</Text>
        <Text style={styles.subtitle}>
          Modul 6 — Push & Local Notification Lab
        </Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.push("/local")}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>
              Local & Scheduled Notifications
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => router.push("/push")}
            activeOpacity={0.85}
          >
            <Text style={styles.secondaryBtnText}>Remote Push & Token</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#09090b",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "center",
    maxWidth: 400,
    width: "100%",
    alignSelf: "center",
  },
  headerTitle: {
    color: "#fafafa",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    color: "#71717a",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#121215",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#27272a",
  },
  primaryBtn: {
    backgroundColor: "#fafafa",
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  primaryBtnText: {
    color: "#09090b",
    fontWeight: "700",
    fontSize: 13,
  },
  secondaryBtn: {
    backgroundColor: "#18181b",
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#27272a",
  },
  secondaryBtnText: {
    color: "#fafafa",
    fontWeight: "700",
    fontSize: 13,
  },
});
