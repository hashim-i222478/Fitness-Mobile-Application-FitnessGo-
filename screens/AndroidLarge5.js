import * as React from "react";
import { StyleSheet, View, Pressable, Text } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Border, Color, FontFamily, FontSize } from "../GlobalStyles";

const AndroidLarge5 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge5}>
      <View style={styles.androidLarge5Child} />
      <Pressable
        style={[styles.androidLarge5Item, styles.androidLayout]}
        onPress={() => navigation.navigate("Frame1")}
      />
      <Pressable
        style={[styles.androidLarge5Inner, styles.androidLayout]}
        onPress={() => navigation.navigate("Frame2")}
      />
      <Pressable
        style={[styles.rectanglePressable, styles.androidLayout]}
        onPress={() => navigation.navigate("Frame3")}
      />
      <Pressable
        style={[styles.androidLarge5Child1, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame4")}
      />
      <Image
        style={[styles.rectangleIcon, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/rectangle-18.png")}
      />
      <Pressable
        style={[styles.androidLarge5Child2, styles.androidChildLayout]}
        onPress={() => navigation.navigate("Frame5")}
      />
      <Text style={[styles.back, styles.backTypo]}>Back</Text>
      <Text style={[styles.legs, styles.backTypo]}>Legs</Text>
      <Text style={[styles.biceps, styles.backTypo]}>Biceps</Text>
      <Image
        style={styles.arrowIcon}
        contentFit="cover"
        source={require("../assets/arrow-4.png")}
      />
      <Pressable
        style={styles.back1}
        onPress={() => navigation.navigate("AndroidLarge4")}
      >
        <Text style={[styles.back2, styles.back2FlexBox]}>BACK</Text>
      </Pressable>
      <Text style={[styles.selectTheWorkout, styles.back2FlexBox]}>
        SELECT THE WORKOUT TYPE
      </Text>
      <Text style={[styles.chest, styles.backTypo]}>Chest</Text>
      <Text style={[styles.triceps, styles.backTypo]}>Triceps</Text>
      <Image
        style={[styles.imageRemovebgPreview1Icon, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-1.png")}
      />
      <Image
        style={[styles.imageRemovebgPreview21, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-2-1.png")}
      />
      <Image
        style={[styles.imageRemovebgPreview31, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-3-1.png")}
      />
      <Image
        style={[styles.imageRemovebgPreview41, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/imageremovebgpreview-4-1.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  androidLayout: {
    height: 76,
    width: 330,
    left: 15,
    borderRadius: Border.br_mini,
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
  iconLayout: {
    height: 60,
    position: "absolute",
  },
  backTypo: {
    height: 40,
    alignItems: "center",
    display: "flex",
    textAlign: "left",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_8xl,
    left: 49,
    color: Color.white,
    position: "absolute",
  },
  back2FlexBox: {
    justifyContent: "center",
    textAlign: "center",
    alignItems: "center",
    display: "flex",
  },
  androidLarge5Child: {
    top: 0,
    left: -51,
    width: 449,
    height: 159,
    backgroundColor: Color.lightskyblue_200,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  androidLarge5Item: {
    top: 205,
  },
  androidLarge5Inner: {
    top: 314,
  },
  rectanglePressable: {
    top: 428,
  },
  androidLarge5Child1: {
    top: 542,
  },
  rectangleIcon: {
    top: 550,
    left: 217,
    width: 104,
    height: 60,
    borderRadius: Border.br_mini,
  },
  androidLarge5Child2: {
    top: 660,
  },
  back: {
    top: 678,
    width: 125,
    height: 40,
    alignItems: "center",
    display: "flex",
    textAlign: "left",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_8xl,
    left: 49,
  },
  legs: {
    top: 560,
    width: 125,
    height: 40,
    alignItems: "center",
    display: "flex",
    textAlign: "left",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_8xl,
    left: 49,
  },
  biceps: {
    top: 446,
    width: 142,
    height: 40,
    alignItems: "center",
    display: "flex",
    textAlign: "left",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_8xl,
    left: 49,
  },
  arrowIcon: {
    top: 13,
    left: 10,
    width: 27,
    height: 22,
    position: "absolute",
  },
  back2: {
    fontSize: FontSize.size_xl,
    fontFamily: FontFamily.icebergRegular,
    width: 73,
    height: 24,
    color: Color.white,
    justifyContent: "center",
    textAlign: "center",
  },
  back1: {
    left: 28,
    top: 12,
    position: "absolute",
  },
  selectTheWorkout: {
    top: 89,
    left: 65,
    fontSize: 26,
    fontFamily: FontFamily.openSans,
    color: Color.darkslateblue_200,
    width: 227,
    height: 70,
    position: "absolute",
  },
  chest: {
    top: 223,
    width: 125,
    height: 40,
    alignItems: "center",
    display: "flex",
    textAlign: "left",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_8xl,
    left: 49,
  },
  triceps: {
    top: 332,
    width: 164,
    height: 40,
    alignItems: "center",
    display: "flex",
    textAlign: "left",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    fontSize: FontSize.size_8xl,
    left: 49,
  },
  imageRemovebgPreview1Icon: {
    top: 436,
    left: 211,
    width: 104,
    height: 60,
    borderRadius: Border.br_3xs,
  },
  imageRemovebgPreview21: {
    top: 668,
    left: 215,
    borderRadius: 20,
    width: 107,
  },
  imageRemovebgPreview31: {
    top: 320,
    left: 225,
    width: 80,
  },
  imageRemovebgPreview41: {
    top: 214,
    left: 213,
    width: 113,
  },
  androidLarge5: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge5;
