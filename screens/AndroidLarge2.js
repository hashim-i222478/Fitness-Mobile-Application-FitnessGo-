import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { Color, Border, FontFamily, FontSize } from "../GlobalStyles";

const AndroidLarge2 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge2}>
      <View style={styles.blackMonochromePortraitDark} />
      <Text style={[styles.chooseYourFocus, styles.back1FlexBox]}>
        CHOOSE YOUR FOCUS AREA
      </Text>
      <Text style={styles.fitnessgo}>FitnessGo</Text>
      <Image
        style={styles.pngkey1Icon}
        contentFit="cover"
        source={require("../assets/pngkey-1.png")}
      />
      <View style={[styles.androidLarge2Child, styles.androidChildLayout]} />
      <View style={[styles.androidLarge2Item, styles.androidChildLayout]} />
      <View style={[styles.androidLarge2Inner, styles.androidChildLayout]} />
      <View style={[styles.rectangleView, styles.androidChildLayout]} />
      <Text style={[styles.abs, styles.absTypo]}>ABS</Text>
      <View style={[styles.androidLarge2Child1, styles.androidChildLayout]} />
      <Text style={[styles.fullBody, styles.fullBodyPosition]}>Full Body</Text>
      <Text style={[styles.chest, styles.legsTypo]}>CHEST</Text>
      <Text style={[styles.arms, styles.absTypo]}>ARMS</Text>
      <Image
        style={[styles.lineIcon, styles.androidChildPosition]}
        contentFit="cover"
        source={require("../assets/line-1.png")}
      />
      <Image
        style={[styles.androidLarge2Child2, styles.androidChildPosition]}
        contentFit="cover"
        source={require("../assets/line-2.png")}
      />
      <Image
        style={[styles.androidLarge2Child3, styles.androidChildPosition]}
        contentFit="cover"
        source={require("../assets/line-3.png")}
      />
      <Text style={[styles.legs, styles.legsTypo]}>LEGS</Text>
      <Image
        style={styles.androidLarge2Child4}
        contentFit="cover"
        source={require("../assets/line-4.png")}
      />
      <Text
        style={[styles.congratulationsYouAre, styles.back1FlexBox]}
      >{`Congratulations!
 You Are One Step closer to your dream Physic.`}</Text>
      <View style={styles.androidLarge2Child5} />
      <Pressable
        style={styles.continue}
        onPress={() => navigation.navigate("AndroidLarge4")}
      >
        <Text style={[styles.continue1, styles.back1Typo]}>{`CONTINUE
`}</Text>
      </Pressable>
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge11")}
      >
        <Text style={[styles.back1, styles.back1Typo]}>BACK</Text>
      </Pressable>
      <View style={styles.lineView} />
      <Image
        style={[styles.arrowIcon, styles.fullBodyPosition]}
        contentFit="cover"
        source={require("../assets/arrow-4.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
  },
  androidChildLayout: {
    height: 27,
    width: 98,
    backgroundColor: Color.lightskyblue_100,
    borderRadius: Border.br_3xs,
    left: 12,
    position: "absolute",
  },
  absTypo: {
    color: Color.black,
    fontFamily: FontFamily.montserratMedium,
    fontWeight: "500",
    fontSize: FontSize.size_lg,
    height: 24,
    textAlign: "left",
  },
  fullBodyPosition: {
    left: 18,
    position: "absolute",
  },
  legsTypo: {
    height: 23,
    color: Color.black,
    fontFamily: FontFamily.montserratMedium,
    fontWeight: "500",
    fontSize: FontSize.size_lg,
    textAlign: "left",
    position: "absolute",
  },
  androidChildPosition: {
    left: 92,
    position: "absolute",
  },
  back1Typo: {
    fontSize: FontSize.size_xl,
    textAlign: "center",
  },
  blackMonochromePortraitDark: {
    top: 0,
    left: 0,
    width: 360,
    position: "absolute",
    height: 800,
  },
  chooseYourFocus: {
    top: 264,
    fontSize: FontSize.size_4xl,
    width: 290,
    height: 68,
    textAlign: "center",
    alignItems: "center",
    display: "flex",
    position: "absolute",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    left: 35,
  },
  fitnessgo: {
    top: 63,
    left: 50,
    fontSize: FontSize.size_31xl,
    textAlign: "left",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  pngkey1Icon: {
    top: 373,
    left: 130,
    width: 218,
    height: 253,
    position: "absolute",
  },
  androidLarge2Child: {
    top: 402,
  },
  androidLarge2Item: {
    top: 452,
  },
  androidLarge2Inner: {
    top: 498,
  },
  rectangleView: {
    top: 546,
  },
  abs: {
    top: 548,
    left: 41,
    width: 40,
    height: 24,
    position: "absolute",
  },
  androidLarge2Child1: {
    top: 599,
  },
  fullBody: {
    top: 404,
    width: 93,
    height: 24,
    color: Color.black,
    fontFamily: FontFamily.montserratMedium,
    fontWeight: "500",
    fontSize: FontSize.size_lg,
    textAlign: "left",
  },
  chest: {
    top: 500,
    left: 27,
    width: 68,
  },
  arms: {
    top: 455,
    left: 32,
    width: 58,
    height: 24,
    position: "absolute",
  },
  lineIcon: {
    top: 418,
    width: 92,
    height: 54,
  },
  androidLarge2Child2: {
    top: 434,
    width: 136,
    height: 83,
  },
  androidLarge2Child3: {
    top: 470,
    width: 153,
    height: 96,
  },
  legs: {
    top: 602,
    width: 52,
    left: 35,
    height: 23,
  },
  androidLarge2Child4: {
    top: 529,
    left: 93,
    width: 174,
    height: 87,
    position: "absolute",
  },
  congratulationsYouAre: {
    top: 147,
    left: 7,
    fontSize: FontSize.size_5xl,
    color: "#8cb9fd",
    width: 339,
    height: 101,
    fontFamily: FontFamily.openSans,
    textAlign: "center",
    alignItems: "center",
    display: "flex",
    position: "absolute",
  },
  androidLarge2Child5: {
    top: 719,
    left: 94,
    borderRadius: Border.br_7xs,
    backgroundColor: Color.gainsboro,
    width: 162,
    height: 33,
    position: "absolute",
  },
  continue1: {
    color: Color.darkslateblue_100,
    width: 123,
    height: 26,
    fontFamily: FontFamily.openSans,
  },
  continue: {
    left: 116,
    top: 724,
    position: "absolute",
  },
  back1: {
    fontFamily: FontFamily.icebergRegular,
    width: 73,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    color: Color.white,
  },
  back: {
    left: 37,
    top: 20,
    position: "absolute",
  },
  lineView: {
    top: 332,
    left: 34,
    borderStyle: "solid",
    borderColor: "#fff",
    borderTopWidth: 1,
    width: 291,
    height: 1,
    position: "absolute",
  },
  arrowIcon: {
    top: 21,
    width: 27,
    height: 22,
  },
  androidLarge2: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    overflow: "hidden",
    height: 800,
  },
});

export default AndroidLarge2;
