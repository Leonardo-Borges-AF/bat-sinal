import React from "react";
import { View, TextInput, Text } from "react-native";

import { styles } from "./DescriptionInputStyles";

export function DescriptionInput() {
  return (
    <View style={{ gap: 4 }}>
      <Text style={styles.text}>Descrição</Text>
      <TextInput
        keyboardType="phone-pad"
        style={styles.input}
        placeholder="Type here......"
      />
    </View>
  );
}
