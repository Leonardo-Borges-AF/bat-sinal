import React from "react";
import { View, Text, Image } from "react-native";
import logo from "../../../assets/bat-logo.png";
import { styles } from "./FormStyle";
import { NameInput } from "../../components/NameInput/NameInput";
import { PhoneInput } from "../../components/PhoneInput/PhoneInput";
import { DescriptionInput } from "../../components/DescriptionInput/DescriptionInput";
import { ButtonForm } from "../../components/ButtonForm/ButtonForm";

export function Form() {
  return (
    <View style={styles.container1}>
      <View style={styles.container2}>
        <Image source={logo} style={styles.image} />
      </View>
      <View style={styles.container3}>
        <NameInput />
        <PhoneInput />
        <DescriptionInput />
        <ButtonForm />
      </View>
    </View>
  );
}
