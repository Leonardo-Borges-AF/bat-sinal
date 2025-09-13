import React from "react";
import { TextInput, Text, View } from "react-native";

import { styles } from "./PhoneInputStyles";

export function PhoneInput() {
  return (
    <View style={{ gap: 4 }}>
      <Text style={styles.text}>Telefone</Text>
      <TextInput
        keyboardType="phone-pad"
        style={styles.input}
        placeholder="Digite seu número de celular"
      />
    </View>
  );
}
