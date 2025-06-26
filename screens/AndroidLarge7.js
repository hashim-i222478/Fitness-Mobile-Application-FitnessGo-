import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Border, Color, FontSize, FontFamily } from "../GlobalStyles";

const AndroidLarge7 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge7}>
      <View style={styles.androidLarge7Child} />
      <Text style={styles.powerLifting}>POWER LIFTING</Text>
      <Pressable
        style={styles.androidLarge7Item}
        onPress={() => navigation.navigate("Frame6")}
      />
      <Pressable
        style={[styles.androidLarge7Inner, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame7")}
      />
      <Pressable
        style={[styles.rectanglePressable, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame8")}
      />
      <Pressable
        style={[styles.androidLarge7Child1, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame9")}
      />
      <Pressable
        style={[styles.androidLarge7Child2, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame10")}
      />
      <Text style={[styles.dumbellChestPress, styles.back1FlexBox]}>
        Dumbell Chest Press
      </Text>
      <Text style={[styles.legExtension, styles.back1FlexBox]}>
        Leg Extension
      </Text>
      <Text style={[styles.bulgarianSplitSquat, styles.benchPressTypo]}>
        Bulgarian Split Squat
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
      <Text style={[styles.squats, styles.back1FlexBox]}>Squats</Text>
      <Text style={[styles.benchPress, styles.benchPressTypo]}>
        Bench Press
      </Text>
      <Image
        style={styles.imageRemovebgPreview111}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-11-1.png")}
      />
      <Image
        style={styles.imageRemovebgPreview121}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-12-1.png")}
      />
      <Image
        style={styles.imageRemovebgPreview131}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-13-1.png")}
      />
      <Image
        style={[styles.imageRemovebgPreview141, styles.imagePosition]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-14-1.png")}
      />
      <Image
        style={[styles.imageRemovebgPreview151, styles.imagePosition]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-15-1.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  androidChildLayout: {
    left: 15,
    height: 76,
    width: 330,
    borderRadius: Border.br_mini,
    backgroundColor: Color.lightskyblue_200,
    position: "absolute",
  },
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  benchPressTypo: {
    left: 29,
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
  imagePosition: {
    left: 234,
    position: "absolute",
  },
  androidLarge7Child: {
    top: -1,
    left: -30,
    borderRadius: Border.br_3xs,
    width: 436,
    height: 159,
    backgroundColor: Color.lightskyblue_200,
    position: "absolute",
  },
  powerLifting: {
    top: 44,
    left: 72,
    fontSize: FontSize.size_11xl,
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    color: Color.white,
    position: "absolute",
  },
  androidLarge7Item: {
    top: 205,
    height: 76,
    width: 330,
    borderRadius: Border.br_mini,
    left: 16,
    backgroundColor: Color.lightskyblue_200,
    position: "absolute",
  },
  androidLarge7Inner: {
    top: 314,
  },
  rectanglePressable: {
    top: 428,
  },
  androidLarge7Child1: {
    top: 542,
  },
  androidLarge7Child2: {
    top: 660,
  },
  dumbellChestPress: {
    top: 678,
    width: 207,
    height: 40,
    fontSize: FontSize.size_8xl,
    alignItems: "center",
    display: "flex",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
    left: 16,
  },
  legExtension: {
    top: 560,
    left: 30,
    width: 182,
    height: 51,
    fontSize: FontSize.size_8xl,
    alignItems: "center",
    display: "flex",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  bulgarianSplitSquat: {
    top: 430,
    width: 196,
    height: 65,
  },
  arrowIcon: {
    top: 12,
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
    top: 11,
    position: "absolute",
  },
  selectTheWorkout: {
    top: 91,
    left: 73,
    fontSize: FontSize.size_6xl,
    fontFamily: FontFamily.openSans,
    color: Color.darkslateblue_200,
    width: 221,
    height: 57,
    position: "absolute",
  },
  squats: {
    top: 220,
    left: 30,
    width: 153,
    height: 58,
    fontSize: FontSize.size_8xl,
    alignItems: "center",
    display: "flex",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  benchPress: {
    top: 315,
    width: 154,
    height: 100,
  },
  imageRemovebgPreview111: {
    top: 195,
    left: 226,
    width: 87,
    height: 80,
    position: "absolute",
  },
  imageRemovebgPreview121: {
    top: 320,
    left: 225,
    width: 90,
    height: 63,
    position: "absolute",
  },
  imageRemovebgPreview131: {
    top: 429,
    left: 243,
    width: 70,
    height: 70,
    position: "absolute",
  },
  imageRemovebgPreview141: {
    top: 547,
    width: 79,
    height: 66,
  },
  imageRemovebgPreview151: {
    top: 667,
    width: 78,
    height: 61,
  },
  androidLarge7: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge7;
