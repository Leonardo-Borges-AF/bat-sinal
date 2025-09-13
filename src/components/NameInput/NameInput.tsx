import React from "react";
import { View, TextInput, Text } from "react-native";

import { styles } from "./NameInputStyles";

export function NameInput() {
  return (
    <View style={{ gap: 4 }}>
      <Text style={styles.text}>Name</Text>
      <TextInput
        keyboardType="name-phone-pad"
        style={styles.input}
        placeholder="digite seu nome"
      ></TextInput>
    </View>
  );
}
