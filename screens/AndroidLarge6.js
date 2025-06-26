import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Border, Color, FontSize, FontFamily } from "../GlobalStyles";

const AndroidLarge6 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge6}>
      <View style={styles.androidLarge6Child} />
      <Text style={styles.fatLoss}>FAT LOSS</Text>
      <Pressable
        style={[styles.androidLarge6Item, styles.androidLayout]}
        onPress={() => navigation.navigate("Frame11")}
      />
      <Pressable
        style={[styles.androidLarge6Inner, styles.androidLayout]}
        onPress={() => navigation.navigate("Frame12")}
      />
      <Pressable
        style={[styles.rectanglePressable, styles.androidLayout]}
        onPress={() => navigation.navigate("Frame13")}
      />
      <Pressable
        style={[styles.androidLarge6Child1, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame14")}
      />
      <Pressable
        style={[styles.androidLarge6Child2, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame15")}
      />
      <Text style={[styles.skaterJumps, styles.plankJacksTypo]}>
        Skater Jumps
      </Text>
      <Text style={[styles.highKnees, styles.highKneesTypo]}>High Knees</Text>
      <Text style={[styles.plankJacks, styles.plankJacksTypo]}>
        Plank Jacks
      </Text>
      <Image
        style={styles.arrowIcon}
        contentFit="cover"
        source={require("../assets/arrow-4.png")}
      />
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge4")}
      >
        <Text style={[styles.back1, styles.back1FlexBox]}>BACK</Text>
      </Pressable>
      <Text style={[styles.selectTheWorkout, styles.back1FlexBox]}>
        SELECT THE WORKOUT TYPE
      </Text>
      <Text style={[styles.jumpingJacks, styles.back1FlexBox]}>
        Jumping Jacks
      </Text>
      <Text style={[styles.squatJumps, styles.highKneesTypo]}>Squat Jumps</Text>
      <Image
        style={[styles.imageRemovebgPreview61, styles.imagePosition]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-6-1.png")}
      />
      <Image
        style={styles.imageRemovebgPreview71}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-7-1.png")}
      />
      <Image
        style={styles.imageRemovebgPreview81}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-8-1.png")}
      />
      <Image
        style={[styles.imageRemovebgPreview91, styles.imagePosition]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-9-1.png")}
      />
      <Image
        style={styles.imageRemovebgPreview101}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-10-1.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  androidLayout: {
    height: 76,
    width: 330,
    borderRadius: Border.br_mini,
    left: 15,
    backgroundColor: Color.lightskyblue_200,
    position: "absolute",
  },
  androidChildLayout: {
    left: 14,
    height: 76,
    width: 330,
    borderRadius: Border.br_mini,
    backgroundColor: Color.lightskyblue_200,
    position: "absolute",
  },
  plankJacksTypo: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    fontSize: FontSize.size_8xl,
    textAlign: "center",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  highKneesTypo: {
    left: 27,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    fontSize: FontSize.size_8xl,
    textAlign: "center",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  imagePosition: {
    left: 228,
    position: "absolute",
  },
  androidLarge6Child: {
    top: -1,
    left: -1,
    //borderRadius: Border.br_3xs,
    width: 400,
    height: 159,
    backgroundColor: Color.lightskyblue_200,
    position: "absolute",
  },
  fatLoss: {
    top: 39,
    left: 130,
    fontSize: FontSize.size_11xl,
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    color: Color.white,
    position: "absolute",
  },
  androidLarge6Item: {
    top: 205,
  },
  androidLarge6Inner: {
    top: 314,
  },
  rectanglePressable: {
    top: 428,
  },
  androidLarge6Child1: {
    top: 542,
  },
  androidLarge6Child2: {
    top: 660,
  },
  skaterJumps: {
    top: 679,
    width: 166,
    left: 36,
    height: 40,
  },
  highKnees: {
    top: 561,
    width: 159,
  },
  plankJacks: {
    top: 446,
    left: 35,
    width: 151,
  },
  arrowIcon: {
    top: 13,
    left: 10,
    width: 27,
    height: 22,
    position: "absolute",
  },
  back1: {
    fontSize: FontSize.size_xl,
    fontFamily: FontFamily.icebergRegular,
    width: 73,
    height: 24,
    color: Color.white,
    alignItems: "center",
    display: "flex",
  },
  back: {
    left: 28,
    top: 12,
    position: "absolute",
  },
  selectTheWorkout: {
    top: 85,
    left: 80,
    fontSize: FontSize.size_6xl,
    fontFamily: FontFamily.openSans,
    color: Color.darkslateblue_200,
    width: 222,
    height: 70,
    position: "absolute",
  },
  jumpingJacks: {
    top: 210,
    width: 181,
    height: 70,
    fontSize: FontSize.size_8xl,
    alignItems: "center",
    display: "flex",
    left: 36,
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  squatJumps: {
    top: 332,
    width: 170,
  },
  imageRemovebgPreview61: {
    top: 320,
    width: 82,
    height: 63,
  },
  imageRemovebgPreview71: {
    top: 423,
    left: 217,
    width: 104,
    height: 86,
    position: "absolute",
  },
  imageRemovebgPreview81: {
    top: 536,
    left: 226,
    width: 88,
    height: 88,
    position: "absolute",
  },
  imageRemovebgPreview91: {
    top: 643,
    width: 86,
    height: 106,
  },
  imageRemovebgPreview101: {
    top: 196,
    left: 230,
    width: 79,
    height: 91,
    position: "absolute",
  },
  androidLarge6: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge6;
