import  {React,useState} from "react";
import { Text, StyleSheet, Pressable, View } from "react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { FontSize, FontFamily, Border, Color } from "../GlobalStyles";
import { TextInput } from "react-native-gesture-handler";

const AndroidLarge3 = () => {
const navigation = useNavigation();
const[name,setname]=useState("");
const[email,setemail]=useState("");
const[password,setpassword]=useState("");

  return (
    <View style={styles.androidLarge3}>
      <Text style={[styles.fitnessgo, styles.enterFlexBox]}>FitnessGo</Text>
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge21")}
      >
        <Text style={[styles.back1, styles.back1Typo]}>BACK</Text>
      </Pressable>
      <Image
        style={styles.androidLarge3Child}
        contentFit="cover"
        source={require("../assets/arrow-1.png")}
      />
      <Text
        style={[styles.enterName, styles.passwordTypo]}
      >{`ENTER NAME: `}</Text>
      <Text style={[styles.enterEmail, styles.passwordTypo]}>ENTER EMAIL:</Text>
      <Text style={[styles.createAccount, styles.enterFlexBox]}>
        Create Account
      </Text>
      <Text style={[styles.password, styles.passwordFlexBox]}>PASSWORD:</Text>
      <Text
        style={[styles.reEnterPassword, styles.passwordTypo]}
      >{`    RE-ENTER PASSWORD: `}</Text>
      <TextInput
      style={[styles.androidLarge3Item, styles.androidChildLayout]} 
      placeholder="  JOHN WICK"
      onChangeText={(val)=>setname(val)}
       />
      <TextInput
       style={[styles.androidLarge3Inner, styles.androidChildLayout]}
       placeholder="    someone@someplace.com" 
       onChangeText={(val)=>setemail(val)} 
        />
      <TextInput
       style={[styles.rectangleView, styles.androidChildLayout]}
       placeholder=" " 
       secureTextEntry={true}
       onChangeText={(val)=>setpassword(val)}
       />
      <TextInput
       style={[styles.androidLarge3Child1, styles.androidChildLayout]}
       secureTextEntry={true}
       onChangeText ={(val)=>{
        if(val!=password) {
          <Text style={[styles.errorText,{top:660}]}>
            Passwords Don’t Match
            </Text>
          console.log("10")
        }
       }}/>
      <View style={[styles.androidLarge3Child2, styles.androidChildLayout]} />
      <Pressable
        style={styles.signUp}
        onPress={() => navigation.navigate("AndroidLarge11")}
      >
        <Text style={[styles.signUp1, styles.back1Typo]}>SIGN UP</Text>
      </Pressable>
      <Text style={[styles.enterYourInformation, styles.enterFlexBox]}>
        Enter your information below to get started
      </Text>
      <Text style={[styles.pressSignupTo, styles.passwordFlexBox]}>
        Press signup to create your account
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  enterFlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
  },
  back1Typo: {
    fontSize: FontSize.size_xl,
    textAlign: "center",
  },
  passwordTypo: {
    fontSize: FontSize.size_5xl,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
  },
  passwordFlexBox: {
    height: 39,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    position: "absolute",
  },
  androidChildLayout: {
    height: 36,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  fitnessgo: {
    top: 51,
    left: 31,
    fontSize: FontSize.size_31xl,
    color: "#fbfbfb",
    width: 299,
    height: 74,
    textAlign: "center",
    justifyContent: "center",
    position: "absolute",
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
  },
  back1: {
    fontFamily: FontFamily.icebergRegular,
    width: 150,
    height: 250,
    top:20  ,
    left:-15,
    color: Color.white,
    fontSize: FontSize.size_xl,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  back: {
    left: "3.33%",
    top: 2,
    position: "absolute",
  },
  androidLarge3Child: {
    top: 22,
    left: 14,
    width: 32,
    height: 22,
    position: "absolute",
  },
  enterName: {
    top: 258,
    color: "#fdfdfd",
    width: 188,
    height: 34,
    left: 30,
    fontSize: FontSize.size_5xl,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    position: "absolute",
  },
  enterEmail: {
    top: 361,
    left: 26,
    width: 195,
    height: 28,
    color: Color.white,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
    position: "absolute",
  },
  createAccount: {
    top: 128,
    left: 50,
    fontSize: FontSize.size_11xl,
    width: 257,
    height: 46,
    color: Color.cornflowerblue,
    fontFamily: FontFamily.openSans,
    textAlign: "center",
    justifyContent: "center",
    position: "absolute",
  },
  password: {
    top: 461,
    left: 20,
    width: 192,
    fontSize: FontSize.size_5xl,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    color: Color.white,
  },
  reEnterPassword: {
    top: 549,
    left: 10,
    textAlign: "left",
    width: 325,
    height: 58,
    color: Color.white,
    alignItems: "center",
    display: "flex",
    fontSize: FontSize.size_5xl,
    position: "absolute",
  },
  androidLarge3Item: {
    top: 298,
    width: 300,
    backgroundColor: Color.mediumslateblue,
    height: 36,
    borderRadius: Border.br_3xs,
    left: 30,
  },
  androidLarge3Inner: {
    top: 397,
    width: 300,
    backgroundColor: Color.mediumslateblue,
    height: 36,
    borderRadius: Border.br_3xs,
    left: 30,
  },
  rectangleView: {
    top: 500,
    width: 300,
    backgroundColor: Color.mediumslateblue,
    height: 36,
    borderRadius: Border.br_3xs,
    left: 30,
  },
  androidLarge3Child1: {
    top: 599,
    width: 300,
    backgroundColor: Color.mediumslateblue,
    height: 36,
    borderRadius: Border.br_3xs,
    left: 30,
  },
  mismatch:{ 
      top: 600,
      left: -50,
      fontSize: FontSize.size_4xl,
      width: 500,
      color: Color.cornflowerblue,
      fontFamily: FontFamily.openSans,
  },
  androidLarge3Child2: {
    top:720,
    left: 112,
    backgroundColor: Color.gainsboro,
    width: 123,
    height: 36,
    borderRadius: Border.br_3xs,
  },
  signUp1: {
    color: Color.darkslateblue_100,
    width: 108,
    height: 37,
    fontFamily: FontFamily.openSans,
  },
  signUp: {
    left: 121,
    top: 726,
    position: "absolute",
  },
  enterYourInformation: {
    top: 180,
    left: 45,
    fontSize: FontSize.size_3xl,
    fontFamily: FontFamily.montserratRegular,
    width: 267,
    height: 75,
    color: Color.cornflowerblue,
    textAlign: "center",
    justifyContent: "center",
    position: "absolute",
  },
  pressSignupTo: {
    top: 660,
    left: -50,
    fontSize: FontSize.size_4xl,
    width: 500,
    color: Color.cornflowerblue,
    fontFamily: FontFamily.openSans,
  },
  errorText: {
    position: 'absolute',
    top: 0, 
    fontSize: 16,
    color: 'red',
  },
  androidLarge3: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    height: 800,
    overflow: "hidden",
  },
});

export default AndroidLarge3;
