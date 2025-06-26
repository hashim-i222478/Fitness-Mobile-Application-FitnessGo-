import * as React from "react";
import { StyleSheet, View } from "react-native";
import { Color } from "../GlobalStyles";

const AndroidLarge8 = () => {
  return <View style={styles.androidLarge8} />;
};

const styles = StyleSheet.create({
  androidLarge8: {
    backgroundColor: Color.white,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge8;
