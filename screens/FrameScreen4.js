import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Border, Color, FontFamily, FontSize } from "../GlobalStyles";

const FrameScreen4 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge8Parent}>
      <View style={[styles.androidLarge8, styles.frameChildLayout]}>
        <View style={[styles.androidLarge8Child, styles.childLayout]} />
        <Text style={[styles.lecture, styles.backFlexBox]}>Lecture</Text>
      </View>
      <Text style={[styles.dumbellChestPress, styles.backFlexBox]}>
        Dumbell Chest Press
      </Text>
      <Image
        style={[styles.frameChild, styles.childLayout]}
        contentFit="cover"
        source={require("../assets/rectangle-141.png")}
      />
      <Text style={[styles.back, styles.backFlexBox]}>BACK</Text>
      <Pressable
        style={styles.wrapper}
        onPress={() => navigation.navigate("AndroidLarge7")}
      >
        <Image
          style={styles.icon}
          contentFit="cover"
          source={require("../assets/arrow-4.png")}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  frameChildLayout: {
    width: 360,
    left: 0,
  },
  childLayout: {
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  backFlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    position: "absolute",
  },
  androidLarge8Child: {
    left: -51,
    backgroundColor: Color.lightskyblue_200,
    width: 449,
    height: 124,
    top: 0,
  },
  lecture: {
    top: 161,
    width: 222,
    height: 36,
    color: Color.white,
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_11xl,
    left: 69,
  },
  androidLarge8: {
    backgroundColor: Color.darkslateblue_100,
    overflow: "hidden",
    top: 0,
    position: "absolute",
    height: 800,
  },
  dumbellChestPress: {
    top: 27,
    color: Color.darkslateblue_200,
    width: 217,
    height: 89,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_11xl,
    left: 69,
  },
  frameChild: {
    top: 215,
    height: 506,
    width: 360,
    left: 0,
  },
  back: {
    top: 15,
    left: 28,
    fontSize: FontSize.size_xl,
    fontFamily: FontFamily.icebergRegular,
    width: 73,
    height: 24,
    color: Color.white,
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  icon: {
    height: "100%",
    width: "100%",
  },
  wrapper: {
    left: 10,
    top: 16,
    width: 27,
    height: 22,
    position: "absolute",
  },
  androidLarge8Parent: {
    flex: 1,
    height: 800,
    width: "100%",
  },
});

export default FrameScreen4;
