import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  // Load saved count when app starts
  useEffect(() => {
    const loadData = async () => {
      const saved = await AsyncStorage.getItem("reelCount");
      if (saved) setCount(parseInt(saved));
    };
    loadData();
  }, []);

  // Save count whenever it changes
  useEffect(() => {
    AsyncStorage.setItem("reelCount", count.toString());
  }, [count]);

  // Reset daily at midnight
  useEffect(() => {
    const now = new Date();
    const midnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0, 0, 0
    );
    const msUntilMidnight = midnight.getTime() - now.getTime();

    const timer = setTimeout(() => setCount(0), msUntilMidnight);

    return () => clearTimeout(timer);
  }, []); // run only once on mount

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎬 Reel Counter</Text>
      <Text style={styles.counter}>Reels today: {count}</Text>
      <Button title="I watched a reel ➕" onPress={() => setCount(count + 1)} />
      <Button title="Reset" onPress={() => setCount(0)} />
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  counter: {
    fontSize: 20,
    marginBottom: 20,
  },
});
