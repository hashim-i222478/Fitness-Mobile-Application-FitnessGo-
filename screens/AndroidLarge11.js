import * as React from "react";
import { View, StyleSheet, Text, Pressable, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Color, Border, FontFamily, FontSize } from "../GlobalStyles";

const AndroidLarge11 = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        style={styles.backgroundImage}
        resizeMode="cover"
        source={require("../assets/edgarchaparroshfo3woggtuunsplash-1.png")}
      />
      <View style={styles.overlay} />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>FITNESS GO</Text>
        <Text style={styles.subtitle}>A perfect app to keep your body fit and healthy</Text>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate("AndroidLarge21")}
        >
          <Text style={styles.buttonText}>Continue</Text>
          <Image style={styles.buttonIcon} source={require("../assets/arrow-11.png")} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
    alignItems: "center",
    justifyContent: "center",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    //backgroundColor: "rgba(192,192,192,0.8)",
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: "10%",
    paddingVertical: "5%",
  },
  title: {
    fontFamily: FontFamily.openSans,
    fontSize: 50,
    top: -150,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: "5%",
    color: Color.white,
  },
  subtitle: {
    fontFamily: FontFamily.icebergRegular,
    fontSize: 22,
    top: 350,
    textAlign: "center",
    marginVertical: "5%",
    color: Color.white,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    top:180,
    backgroundColor: Color.gainsboro,
    borderRadius: Border.br_3xs,
    paddingVertical: "3%",
    paddingHorizontal: "5%",
    marginVertical: "10%",
  },
  buttonText: {
    fontFamily: FontFamily.icebergRegular,
    fontSize: 25,
    color: Color.black,
  },
  buttonIcon: {
    marginLeft: "5%",
    width: 21,
    height: 22,
  },
});

export default AndroidLarge11;
