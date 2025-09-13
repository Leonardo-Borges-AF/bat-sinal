import React from "react";
import { View, Image, Pressable, Text } from "react-native";

import { styles } from "./HomteStyles";
import logo from "../../../assets/bat-logo.png";

export function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={logo} />
      <Pressable
        style={styles.Pressable}
        onPress={() => navigation.navigate("Form")}
      >
        <Text style={styles.text}>activate bat sinal</Text>
      </Pressable>
    </View>
  );
}
