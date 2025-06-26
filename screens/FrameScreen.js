import * as React from "react";
import { StyleSheet, View, Text, Pressable, Dimensions } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { FontFamily, FontSize, Color, Border } from "../GlobalStyles";

const { width, height } = Dimensions.get("window");
const FrameScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.androidLarge8Parent}>
      <View style={styles.androidLarge8}>
        <View style={styles.androidLarge8Child} />
        <Text style={[styles.exercise1, styles.exerciseTypo]}>Exercise 1</Text>
      </View>
      <Text style={[styles.bicepsExercises, styles.backPosition]}>
        Biceps Exercises
      </Text>
      <Image
        style={styles.frameChild}
        contentFit="cover"
        source={require("../assets/rectangle-14.png")}
      />
      <View style={[styles.frameItem, styles.frameLayout]} />
      <Text style={[styles.exercise2, styles.exerciseTypo]}>Exercise 2</Text>
      <View style={[styles.frameInner, styles.frameLayout]} />
      <Text style={[styles.exercise3, styles.exerciseTypo]}>Exercise 3</Text>
      <Image
        style={styles.arrowIcon}
        contentFit="cover"
        source={require("../assets/arrow-4.png")}
      />
      <Pressable
        style={[styles.back, styles.backPosition]}
        onPress={() => navigation.navigate("AndroidLarge5")}
      >
        <Text style={[styles.back1, styles.back1FlexBox]}>BACK</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({

    exerciseTypo: {
      height: height * 0.08,
      width: width * 0.4,
      left: width * 0.26,
      fontFamily: FontFamily.montserratMedium,
      fontWeight: "500",
      fontSize: FontSize.size_6xl,
      //left: 94,
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      textAlign: "center",
      color: Color.white,
      position: "absolute",
    },
    backPosition: {
      top: height * 0.019,
      position: "absolute",
    },
    frameLayout: {
      height: height * 0.186,
      backgroundColor: Color.lightskyblue_200,
      borderRadius: Border.br_3xs,
      width: width,
      left: 0,
      position: "absolute",
    },
    back1FlexBox: {
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      textAlign: "center",
    },
    androidLarge8Child: {
      left: -width * 0.142,
      width: width * 1.25,
      height: height * 0.155,
      backgroundColor: Color.lightskyblue_200,
      borderRadius: Border.br_3xs,
      top: 0,
      position: "absolute",
    },
    exercise1: {
      top: height * 0.166,
    },
    androidLarge8: {
      backgroundColor: Color.darkslateblue_100,
      overflow: "hidden",
      width: width,
      left: 0,
      top: 0,
      position: "absolute",
      height: height,
    },
     bicepsExercises: {
      
      //top: 200,
      left: width * 0.200,
      fontSize: FontSize.size_11xl,
      fontWeight: "700",
      fontFamily: FontFamily.montserratBold,
      color: Color.darkslateblue_200,
      //top: height*0.166,
      width: width * 0.603,
      height: height * 0.121,
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      textAlign: "center",
    },
    frameChild: {
      top: height * 0.245,
      height: height * 0.174,
      borderRadius: Border.br_3xs,
      width: width,
      left: 0,
      position: "absolute",
    },
    frameItem: {
      top: height * 0.516,
    },
    exercise2: {
      top: height * 0.46,
    },
    frameInner: {
      top: height * 0.791,
    },
    exercise3: {
      top: height * 0.740,
    },
    back1: {
      fontSize: FontSize.size_xl,
      fontFamily: FontFamily.icebergRegular,
      width: width * 0.203,
      height: height * 0.03,
      color: Color.lightskyblue_200,
      alignItems: "center",
      display: "flex",
      textAlign: "center",
    },
    back: {
      left: width * 0.077,
    },
    arrowIcon: {
      top: height * 0.02,
      left: width * 0.028,
      width: width * 0.075,
      height: height * 0.022,
      position: "absolute",
    },
    androidLarge8Parent: {
      flex: 1,
      width: "100%",
      height: "100%",
    },
  });

export default FrameScreen;
