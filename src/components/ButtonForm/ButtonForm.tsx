import React from "react";
import { Pressable, Text } from "react-native";
import { styles } from "./ButtonFormStyles";

export function ButtonForm() {
  return (
    <Pressable style={styles.Pressable} onPress={() => {}}>
      <Text style={styles.text}>Enviar</Text>
    </Pressable>
  );
}
