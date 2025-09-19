import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

const MOVIES = [
  "The Wandering Earth",
  "Paprika",
  "Moonlight",
  "A Silent Voice",
  "The Man from Earth",
];

export default function App() {
  const [screen, setScreen] = useState<"age" | "movies">("age");
  const [age, setAge] = useState("");
  const [ageMessage, setAgeMessage] = useState("");
  const [movieChoice, setMovieChoice] = useState("");
  const [movieMessage, setMovieMessage] = useState("");

  const handleAgeSubmit = () => {
    const num = Number(age.trim());
    if (!num) { setAgeMessage("Enter your age"); return; }
    if (num < 18) { setAgeMessage(" Under 18 — access denied"); return; }
    if (num <= 21) { setAgeMessage(" 18–21 — cannot choose movies"); return; }
    setAgeMessage(""); setScreen("movies");
  };

  const handleMovieSubmit = () => {
    const num = Number(movieChoice.trim());
    if (!num || num < 1 || num > MOVIES.length) { setMovieMessage(" Choose 1–5"); return; }
    setMovieMessage(` You chose: ${MOVIES[num - 1]}`);
  };

  // Screen 1: Age checker
  if (screen === "age") {
    return (
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Age Validator</Text>
        <TextInput
          value={age}
          onChangeText={setAge}
          placeholder="Enter age"
          keyboardType="numeric"
          style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
        />
        <Button title="Submit Age" onPress={handleAgeSubmit} />
        <Text style={{ marginTop: 10 }}>{ageMessage}</Text>
      </View>
    );
  }

  // Screen 2: Movie Chooser
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Choose a Movie</Text>
      {MOVIES.map((m, i) => (
        <Text key={i}>{i + 1}. {m}</Text>
      ))}
      <TextInput
        value={movieChoice}
        onChangeText={setMovieChoice}
        placeholder="Type number 1–5"
        keyboardType="numeric"
        style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
      />
      <Button title="Select Movie" onPress={handleMovieSubmit} />
      <Text style={{ marginTop: 10 }}>{movieMessage}</Text>

      {/* Back button */}
      <View style={{ marginTop: 10 }}>
        <Button
          title="⬅ Back"
          onPress={() => {
            setScreen("age");
            setMovieChoice("");
            setMovieMessage("");
          }}
        />
      </View>
    </View>
  );
}
