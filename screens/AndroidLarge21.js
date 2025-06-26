import  {React,useState} from "react";
import { Text, StyleSheet, Pressable, View } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { FontFamily, Color, FontSize, Border } from "../GlobalStyles";
import { TextInput } from "react-native-gesture-handler";

const AndroidLarge21 = () => {
  const navigation = useNavigation();
const[username,setusername]=useState("");
const[email,setemail]=useState("");
const[password,setpassword]=useState("");
  return (
    <View style={styles.androidLarge2}>
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge1")}
      >
        <Text style={[styles.back1, styles.back1FlexBox]}>BACK</Text>
      </Pressable>
      <Image
        style={styles.androidLarge2Child}
        contentFit="cover"
        source={require("../assets/arrow-21.png")}
      />
      <Text style={[styles.welcomeToFitnessgo, styles.userNameTypo]}>
        Welcome to FitnessGo
      </Text>
      <Pressable
        style={styles.dontHaveAnContainer}
        onPress={() => navigation.navigate("AndroidLarge3")}
      >
        <Text
          style={[styles.dontHaveAnAccountCreateN, styles.loginTypo]}
        >{`Don’t have an account
          Create new account`}</Text>
      </Pressable>
      <Text style={[styles.loginToYour, styles.userNameFlexBox]}>
        Login to your account to get started
      </Text>
      <Text style={[styles.userName, styles.userNameFlexBox]}>User Name:</Text>
      <TextInput
       style={[styles.androidLarge2Item, styles.androidLayout]}
       placeholder="  user1"
       onChangeText={(val)=>setusername(val)}
       />
      <TextInput
       style={[styles.androidLarge2Inner, styles.androidLayout]}
       placeholder="    someone@someplace.com"
       onChangeText={(val)=>setemail(val)}
       />
      <TextInput style={[styles.rectangleView, styles.androidLayout]}
       secureTextEntry={true}
       onChangeText={(val)=>setpassword(val)}
       />
      <Text style={[styles.emailAddress, styles.passwordTypo]}>
        Email Address:
      </Text>
      <Text style={[styles.password, styles.passwordTypo]}>Password:</Text>
      <Image
        style={[styles.pngegg71, styles.loginPosition]}
        contentFit="cover"
        source={require("../assets/pngegg-7-1.png")}
      />
      <Pressable
        style={styles.rectanglePressable}
        onPress={() => navigation.navigate("AndroidLarge11")}
      />
      <Text style={[styles.login, styles.loginPosition]}>LOGIN</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  userNameTypo: {
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    color: Color.white,
  },
  loginTypo: {
    fontFamily: FontFamily.openSans,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    fontSize: FontSize.size_xl,
  },
  userNameFlexBox: {
    fontSize: FontSize.size_5xl,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    position: "absolute",
  },
  androidLayout: {
    height: 35,
    width: 294,
    backgroundColor: Color.mediumslateblue,
    borderRadius: Border.br_3xs,
    left: 29,
    position: "absolute",
  },
  passwordTypo: {
    height: 29,
    left: 30,
    fontSize: FontSize.size_5xl,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    color: Color.white,
    position: "absolute",
  },
  loginPosition: {
    width: 136,
    left: 112,
    position: "absolute",
  },
  back1: {
    fontFamily: FontFamily.icebergRegular,
    width: 150,
    height: 250,
    top: 0 ,
    left:-20,
    color: Color.white,
    fontSize: FontSize.size_xl,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  back: {
    left: 22,
    top: 22,
    position: "absolute",
  },
  androidLarge2Child: {
    top: 23,
    left: 16,
    width: 27,
    height: 22,
    position: "absolute",
  },
  welcomeToFitnessgo: {
    top: 71,
    left: 45,
    fontSize: 42,
    width: 270,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    position: "absolute",
  },
  dontHaveAnAccountCreateN: {
    width: 245,
    height: 52,
    color: Color.white,
  },
  dontHaveAnContainer: {
    left: 58,
    top: 718,
    position: "absolute",
  },
  loginToYour: {
    top: 187,
    left: 42,
    fontFamily: FontFamily.montserratRegular,
    color: Color.cornflowerblue,
    width: 277,
    height: 65,
  },
  userName: {
    top: 266,
    left: 34,
    width: 182,
    height: 27,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    color: Color.white,
  },
  androidLarge2Item: {
    top: 300,
  },
  androidLarge2Inner: {
    top: 400,
  },
  rectangleView: {
    top: 493,
  },
  emailAddress: {
    top: 361,
    width: 217,
  },
  password: {
    top: 459,
    width: 158,
  },
  pngegg71: {
    top: 549,
    height: 99,
  },
  rectanglePressable: {
    top: 665,
    left: 99,
    borderRadius: Border.br_7xs,
    backgroundColor: Color.gainsboro,
    width: 162,
    height: 33,
    position: "absolute",
  },
  login: {
    top: 670,
    color: Color.darkslateblue_100,
    height: 30,
    fontFamily: FontFamily.openSans,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    fontSize: FontSize.size_xl,
  },
  androidLarge2: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge21;
