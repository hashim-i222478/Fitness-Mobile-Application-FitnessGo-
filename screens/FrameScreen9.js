import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Border, Color, FontFamily, FontSize } from "../GlobalStyles";

const FrameScreen9 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge8Parent}>
      <View style={[styles.androidLarge8, styles.frameChildLayout]}>
        <View style={[styles.androidLarge8Child, styles.childLayout]} />
        <Text style={[styles.lecture, styles.backFlexBox]}>Lecture</Text>
      </View>
      <Text style={[styles.skaterJumps, styles.backFlexBox]}>Skater Jumps</Text>
      <Image
        style={[styles.frameChild, styles.childLayout]}
        contentFit="cover"
        source={require("../assets/rectangle-142.png")}
      />
      <Text style={[styles.back, styles.backFlexBox]}>BACK</Text>
      <Pressable
        style={styles.wrapper}
        onPress={() => navigation.navigate("AndroidLarge6")}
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
    height: 142,
    top: 0,
  },
  lecture: {
    top: 178,
    left: 69,
    width: 222,
    height: 36,
    color: Color.white,
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_11xl,
  },
  androidLarge8: {
    backgroundColor: Color.darkslateblue_100,
    overflow: "hidden",
    top: 0,
    position: "absolute",
    height: 800,
  },
  skaterJumps: {
    top: 33,
    left: 58,
    color: Color.darkslateblue_200,
    width: 252,
    height: 95,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_11xl,
  },
  frameChild: {
    top: 246,
    height: 434,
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

export default FrameScreen9;
