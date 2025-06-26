import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Border, Color, FontFamily, FontSize } from "../GlobalStyles";
import Gif from "react-native-gif";
const FrameScreen12 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge8Parent}>
      <View style={[styles.androidLarge8, styles.frameChildLayout]}>
        <View style={[styles.androidLarge8Child, styles.childLayout]} />
        <Text style={[styles.lecture, styles.back1FlexBox]}></Text>
      </View>
      <Text style={[styles.squats, styles.back1FlexBox]}>Squats</Text>
      <Gif
        style={[styles.frameChild, styles.childLayout]}
        contentFit="cover"
        //source={require("../assets/rectangle-141.png")}
        source={require("../GIFS/qw.gif")}
      />
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge7")}
      >
        <Text style={[styles.back1, styles.back1FlexBox]}>BACK</Text>
      </Pressable>
      <Image
        style={styles.frameItem}
        contentFit="cover"
        source={require("../assets/arrow-4.png")}
      />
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
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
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
    position: "absolute",
  },
  androidLarge8: {
    backgroundColor: Color.darkslateblue_100,
    overflow: "hidden",
    top: 0,
    position: "absolute",
    height: 800,
  },
  squats: {
    top: 29,
    color: Color.darkslateblue_200,
    width: 217,
    height: 72,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_11xl,
    left: 69,
    position: "absolute",
  },
  frameChild: {
    top: 215,
    height: 506,
    width: 360,
    left: 0,
  },
  back1: {
    fontSize: FontSize.size_xl,
    fontFamily: FontFamily.icebergRegular,
    width: 73,
    height: 24,
    color: Color.white,
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  back: {
    left: 28,
    top: 15,
    position: "absolute",
  },
  frameItem: {
    top: 16,
    left: 10,
    width: 27,
    height: 22,
    position: "absolute",
  },
  androidLarge8Parent: {
    flex: 1,
    width: "100%",
    height: 800,
  },
});

export default FrameScreen12;
