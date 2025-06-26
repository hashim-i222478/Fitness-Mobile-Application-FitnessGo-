import * as React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { FontFamily, FontSize, Color, Border } from "../GlobalStyles";

const AndroidLarge4 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge4}>
      <View style={styles.androidLarge4Child} />
      <Text style={styles.workoutPlans}>{`WORKOUT PLANS `}</Text>
      <Text style={[styles.muscleBuilding, styles.fatLossTypo]}>
        MUSCLE BUILDING
      </Text>
      <Image
        style={[styles.ss1Icon, styles.iconLayout2]}
        contentFit="cover"
        source={require("../assets/ss-1.png")}
      />
      <Image
        style={[styles.sss1Icon, styles.iconLayout2]}
        contentFit="cover"
        source={require("../assets/sss-1.png")}
      />
      <Pressable
        style={[styles.androidLarge4Item, styles.androidLayout1]}
        onPress={() => navigation.navigate("AndroidLarge5")}
      />
      <Pressable
        style={[styles.androidLarge4Inner, styles.androidLayout]}
        onPress={() => navigation.navigate("AndroidLarge6")}
      />
      <Pressable
        style={[styles.rectanglePressable, styles.rectanglePressableLayout]}
        onPress={() => navigation.navigate("AndroidLarge7")}
      />
      <Pressable
        style={[styles.androidLarge4Child1, styles.rectanglePressableLayout]}
        onPress={() => navigation.navigate("AndroidLarge7")}
      />
      <Text style={[styles.bigginer, styles.bigginerTypo]}>BIGGINER</Text>
      <Pressable
        style={[styles.androidLarge4Child2, styles.androidLayout]}
        onPress={() => navigation.navigate("AndroidLarge6")}
      />
      <Pressable
        style={[styles.androidLarge4Child3, styles.androidLayout1]}
        onPress={() => navigation.navigate("AndroidLarge5")}
      />
      <Text style={[styles.months, styles.monthsTypo1]}>{`6 MONTHS `}</Text>
      <Text style={[styles.months1, styles.monthsTypo1]}>{`6 MONTHS `}</Text>
      <Text style={[styles.months2, styles.monthsTypo]}>3 MONTHS</Text>
      <Text style={[styles.months3, styles.monthsTypo]}>3 MONTHS</Text>
      <Text style={[styles.fatLoss, styles.fatLossTypo]}>FAT LOSS</Text>
      <Image
        style={[styles.s1Icon, styles.iconLayout1]}
        contentFit="cover"
        source={require("../assets/s-1.png")}
      />
      <Image
        style={[styles.s21Icon, styles.iconLayout1]}
        contentFit="cover"
        source={require("../assets/s2-1.png")}
      />
      <Text
        style={[styles.powerLifting, styles.fatLossTypo]}
      >{`POWER LIFTING `}</Text>
      <Image
        style={[styles.sp21Icon, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/sp2-1.png")}
      />
      <Image
        style={[styles.sp31Icon, styles.iconLayout]}
        contentFit="cover"
        source={require("../assets/sp3-1.png")}
      />
      <Text style={[styles.advanced, styles.bigginerTypo]}>{`ADVANCED
`}</Text>
      <Text style={[styles.fitnessGoProvides, styles.back1FlexBox]}>
        FITNESS GO provides you workout plans according to your desire
      </Text>
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge2")}
      >
        <Text style={[styles.back1, styles.back1FlexBox]}>BACK</Text>
      </Pressable>
      <Image
        style={styles.arrowIcon}
        contentFit="cover"
        source={require("../assets/arrow-4.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  fatLossTypo: {
    fontFamily: FontFamily.openSansBold,
    fontSize: FontSize.size_8xl,
    textAlign: "center",
    color: Color.white,
    fontWeight: "700",
    position: "absolute",
  },
  iconLayout2: {
    height: 99,
    width: 147,
    top: 207,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  androidLayout1: {
    height: 32,
    top: 318,
    width: 147,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  androidLayout: {
    top: 507,
    backgroundColor: Color.lightsteelblue_200,
    height: 32,
    width: 147,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  rectanglePressableLayout: {
    top: 718,
    height: 32,
    width: 147,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  bigginerTypo: {
    color: Color.black,
    fontSize: FontSize.size_mid,
    top: 724,
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  monthsTypo1: {
    left: 43,
    color: Color.black,
    fontSize: FontSize.size_mid,
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  monthsTypo: {
    left: 219,
    color: Color.black,
    fontSize: FontSize.size_mid,
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  iconLayout1: {
    height: 85,
    top: 412,
    width: 147,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  iconLayout: {
    height: 104,
    top: 603,
    width: 147,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  androidLarge4Child: {
    top: -1,
    left: -1,
    backgroundColor: Color.lightskyblue_200,
    width: 360,
    height: 159,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  workoutPlans: {
    top: 42,
    fontSize: 28,
    textAlign: "center",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    color: Color.white,
    left: 47,
    position: "absolute",
  },
  muscleBuilding: {
    top: 165,
    left: 58,
  },
  ss1Icon: {
    left: 18,
  },
  sss1Icon: {
    left: 192,
  },
  androidLarge4Item: {
    backgroundColor: Color.lightsteelblue_100,
    left: 18,
  },
  androidLarge4Inner: {
    left: 17,
    backgroundColor: Color.lightsteelblue_200,
  },
  rectanglePressable: {
    backgroundColor: Color.lightsteelblue_200,
    left: 18,
  },
  androidLarge4Child1: {
    backgroundColor: Color.lightsteelblue_100,
    left: 192,
  },
  bigginer: {
    left: 47,
    color: Color.black,
    fontSize: FontSize.size_mid,
    top: 724,
  },
  androidLarge4Child2: {
    backgroundColor: Color.lightsteelblue_200,
    left: 192,
  },
  androidLarge4Child3: {
    backgroundColor: "rgba(153, 184, 231, 0.5)",
    left: 192,
  },
  months: {
    top: 324,
  },
  months1: {
    top: 513,
  },
  months2: {
    top: 324,
  },
  months3: {
    top: 513,
  },
  fatLoss: {
    top: 370,
    left: 116,
  },
  s1Icon: {
    left: 18,
  },
  s21Icon: {
    left: 192,
  },
  powerLifting: {
    top: 560,
    left: 73,
  },
  sp21Icon: {
    left: 18,
  },
  sp31Icon: {
    left: 192,
  },
  advanced: {
    left: 206,
    width: 122,
    height: 23,
  },
  fitnessGoProvides: {
    top: 69,
    left: 30,
    fontSize: FontSize.size_3xl,
    fontFamily: FontFamily.openSans,
    color: Color.darkslateblue_200,
    width: 298,
    height: 96,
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
    left: 29,
    top: 12,
    position: "absolute",
  },
  arrowIcon: {
    top: 13,
    left: 10,
    width: 27,
    height: 22,
    position: "absolute",
  },
  androidLarge4: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge4;
