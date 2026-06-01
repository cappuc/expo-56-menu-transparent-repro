import { Stack } from "expo-router";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import MaterialEllipsis from "@expo/material-symbols/more_horiz.xml";


export default function ReproScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Menu Transparency Repro",
          headerShown: true,
          headerTransparent: true,
          headerBackButtonDisplayMode: "minimal",
        }}
      />

      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Menu
          icon={Platform.select({
            ios: "ellipsis",
            default: MaterialEllipsis,
          })}
        >
          <Stack.Toolbar.MenuAction
            destructive
            onPress={() => {
              console.log("Delete pressed");
            }}
          >
            Delete
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.MenuAction
            onPress={() => {
              console.log("Share pressed");
            }}
          >
            Share
          </Stack.Toolbar.MenuAction>
        </Stack.Toolbar.Menu>
      </Stack.Toolbar>

      <View style={styles.container}>
        <Text style={styles.title}>Transparent Header + Toolbar Menu</Text>
        <Text style={styles.subtitle}>
          Open the top-right menu. The popup background should reproduce as transparent,
          making labels hard to read.
        </Text>
        <View style={styles.cards}>
          {["One", "Two", "Three", "Four", "Five"].map((label) => (
            <Pressable key={label} style={styles.card}>
              <Text style={styles.cardText}>Row {label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  androidMoreIcon: {
    color: "#1b1b1b",
    fontSize: 18,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    padding: 16,
  },
  cardText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cards: {
    gap: 12,
    marginTop: 12,
    width: "100%",
  },
  container: {
    alignItems: "center",
    backgroundColor: "#375a7f",
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  headerBackground: {
    backgroundColor: "rgba(10, 10, 10, 0.35)",
    flex: 1,
  },
  subtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
});
