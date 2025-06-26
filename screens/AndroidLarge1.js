import  {React,useState,Button} from "react";
import { Image } from "expo-image";
import { StyleSheet, View, Text, Pressable,TouchableHighlight } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { FontFamily, Color, Border, FontSize } from "../GlobalStyles";
import { TextInput } from "react-native-gesture-handler";

const AndroidLarge1 = () => {
const navigation = useNavigation();
const [gender,setmale,setfemale]=useState("");
const[ft,setft]=useState("");
const[height,setheight]=useState("");
const[weight,setweight]=useState(0);
const[age,setage]=useState("");
  return (
    <View style={styles.androidLarge1}>
      <Image
        style={styles.androidLarge1Child}
        contentFit="cover"
        source={require("../assets/arrow-2.png")}
      />
      <View style={styles.blackMonochromePortraitDark} />
      <Text style={[styles.fitnessgo, styles.fitnessgoTypo]}>FitnessGo</Text>
      <Text style={[styles.selectYourGender, styles.fitnessgoTypo]}>
        Select your Gender:
      </Text>
      
      <Pressable
      title="Male"
       style={[styles.androidLarge1Item, styles.androidLayout]}
      onPress={()=>setmale("Male")} />
      
      <Pressable style={[styles.androidLarge1Inner, styles.androidLayout]}
      onPress={()=>setfemale("Female")} />
      <Text style={[styles.male, styles.kgTypo]}>MALE</Text>
      <Text style={[styles.female, styles.kgTypo]}>FEMALE</Text>
      <Text style={[styles.enterYourHeight, styles.enterTypo]}>
        Enter your Height:
      </Text>
      <TextInput
      style={[styles.rectangleView, styles.rectangleViewLayout]}
      placeholder="   6 in"
      onChangeText={(val)=>setheight(ft+" "+val)
      } />
      <TextInput style={[styles.androidLarge1Child1, styles.rectangleViewLayout]}
      placeholder="   6ft "
      onChangeText={(val)=>setft(val)} />
      <Text style={[styles.ft, styles.ftTypo]}>ft.</Text>
      <Text style={styles.in}>in.</Text>
      <Text style={[styles.enterYourWeight, styles.enterTypo]}>
        Enter Your Weight:
      </Text>
      <TextInput style={[styles.androidLarge1Child2, styles.androidChildLayout]}
      placeholder="   70 kg"
      onChangeText={(val)=>{setweight(val)}
      } />
      <TextInput
      style={[styles.androidLarge1Child3, styles.androidChildLayout]}
      placeholder="   18 yrs"
      onChangeText={(val)=>{
        setage(val);
        console.log(age);
      }} />
      <View style={[styles.androidLarge1Child4, styles.androidChildLayout]} />
      <Pressable
        style={styles.continue}
        onPress={() => navigation.navigate("AndroidLarge2")}
      >
        <Text style={[styles.continue1, styles.ftTypo]}>{`CONTINUE
`}</Text>
      </Pressable>
      <Text style={[styles.kg, styles.kgTypo]}>kg</Text>
      <Text
        style={[styles.enterYourAge, styles.enterTypo]}
      >{`Enter Your Age: `}</Text>
      <Text style={[styles.yrs, styles.ftTypo1]}>{`yrs
`}</Text>
      <Image
        style={styles.pngtreehandDrawnWindAbdomi}
        contentFit="cover"
        source={require("../assets/pngtreehand-drawn-wind-abdominal-muscle-5751015-1.png")}
      />
      <Image
        style={styles.pngtreehandDrawnWindAbdomi1}
        contentFit="cover"
        source={require("../assets/pngtreehand-drawn-wind-abdominal-muscle-5751015-2.png")}
      />
      <Text style={[styles.createYourProfile, styles.back1FlexBox]}>
        Create your Profile
      </Text>
      <Image
        style={[styles.lineIcon, styles.lineIconLayout]}
        contentFit="cover"
        source={require("../assets/line-5.png")}
      />
      <Image
        style={[styles.androidLarge1Child5, styles.lineIconLayout]}
        contentFit="cover"
        source={require("../assets/line-5.png")}
      />
      <Pressable
        style={styles.back}
        onPress={() => navigation.navigate("AndroidLarge3")}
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
  fitnessgoTypo: {
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    textAlign: "center",
    color: Color.white,
    position: "absolute",
  },
  androidLayout: {
    height: 32,
    borderRadius: Border.br_3xs,
    top: 304,
    position: "absolute",
  },
  kgTypo: {
    textAlign: "left",
    fontFamily: FontFamily.interBold,
    fontSize: FontSize.size_xl,
    fontWeight: "700",
    position: "absolute",
  },
  enterTypo: {
    fontSize: FontSize.size_3xl,
    left: 23,
    textAlign: "left",
    color: Color.white,
    fontFamily: FontFamily.montserratBold,
    fontWeight: "700",
    position: "absolute",
  },
  rectangleViewLayout: {
    height: 23,
    width: 99,
    backgroundColor: Color.lightskyblue_100,
    top: 422,
    borderRadius: Border.br_3xs,
    position: "absolute",
  },
  ftTypo: {
    height: 21,
    fontSize: FontSize.size_xl,
    textAlign: "center",
  },
  androidChildLayout: {
    height: 33,
    position: "absolute",
  },
  ftTypo1: {
    fontFamily: FontFamily.interBold,
    color: Color.white,
    fontWeight: "700",
    position: "absolute",
  },
  back1FlexBox: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    textAlign: "center",
  },
  lineIconLayout: {
    height: 11,
    width: 290,
    left: 46,
    position: "absolute",
  },
  androidLarge1Child: {
    top: 30,
    left: 45,
    width: 25,
    height: 0,
    position: "absolute",
  },
  blackMonochromePortraitDark: {
    top: 0,
    left: 0,
    width: 360,
    position: "absolute",
    height: 800,
  },
  fitnessgo: {
    top: 67,
    left: 40,
    width: 300,
    fontSize: FontSize.size_31xl,
    textAlign: "center",
    color: Color.white,
  },
  selectYourGender: {
    top: 259,
    left: 47,
    fontSize: FontSize.size_5xl,
    width: 263,
    textAlign: "center",
    color: Color.white,
  },
  androidLarge1Item: {
    left: 33,
    backgroundColor: "rgba(150, 185, 238, 0.6)",
    width: 127,
  },
  androidLarge1Inner: {
    left: 186,
    backgroundColor: Color.lightsteelblue_200,
    width: 133,
  },
  male: {
    left: 68,
    color: Color.gray_100,
    top: 308,
    textAlign: "left",
  },
  female: {
    left: 213,
    color: Color.gray_100,
    top: 308,
    textAlign: "left",
  },
  enterYourHeight: {
    top: 381,
  },
  rectangleView: {
    left: 180,
  },
  androidLarge1Child1: {
    left: 23,
    height: 23,
    width: 99,
  },
  ft: {
    top: 423,
    left: 127,
    width: 29,
    fontFamily: FontFamily.interBold,
    color: Color.white,
    fontWeight: "700",
    position: "absolute",
  },
  in: {
    left: 288,
    top: 422,
    fontFamily: FontFamily.interBold,
    fontSize: FontSize.size_xl,
    textAlign: "center",
    color: Color.white,
    fontWeight: "700",
    position: "absolute",
  },
  enterYourWeight: {
    top: 487,
  },
  androidLarge1Child2: {
    top: 523,
    backgroundColor: Color.lightskyblue_200,
    width: 92,
    height: 33,
    left: 23,
    borderRadius: Border.br_3xs,
  },
  androidLarge1Child3: {
    top: 629,
    width: 92,
    height: 33,
    left: 23,
    borderRadius: Border.br_3xs,
    backgroundColor: Color.lightskyblue_100,
  },
  androidLarge1Child4: {
    top: 719,
    left: 97,
    borderRadius: Border.br_7xs,
    backgroundColor: Color.gainsboro,
    width: 162,
  },
  continue1: {
    color: Color.darkslateblue_100,
    width: 122,
    fontFamily: FontFamily.openSans,
  },
  continue: {
    left: 119,
    top: 724,
    position: "absolute",
  },
  kg: {
    top: 529,
    left: 123,
    color: Color.white,
  },
  enterYourAge: {
    top: 592,
  },
  yrs: {
    top: 633,
    left: 122,
    width: 32,
    height: 29,
    fontSize: FontSize.size_xl,
    textAlign: "center",
  },
  pngtreehandDrawnWindAbdomi: {
    top: 647,
    left: 157,
    width: 2,
    height: 1,
    position: "absolute",
  },
  pngtreehandDrawnWindAbdomi1: {
    top: 517,
    left: 201,
    width: 140,
    height: 145,
    position: "absolute",
  },
  createYourProfile: {
    top: 164,
    left: 48,
    fontSize: FontSize.size_8xl,
    color: "#94bdfc",
    width: 257,
    height: 63,
    fontFamily: FontFamily.openSans,
    position: "absolute",
  },
  lineIcon: {
    top: 207,
  },
  androidLarge1Child5: {
    top: 155,
  },
  back1: {
    fontFamily: FontFamily.icebergRegular,
    width: 74,
    height: 24,
    fontSize: FontSize.size_xl,
    color: Color.white,
  },
  back: {
    left: 37,
    top: 20,
    position: "absolute",
  },
  arrowIcon: {
    top: 21,
    left: 18,
    width: 27,
    height: 22,
    position: "absolute",
  },
  androidLarge1: {
    backgroundColor: Color.darkslateblue_100,
    flex: 1,
    width: "100%",
    overflow: "hidden",
    height: 800,
  },
});

export default AndroidLarge1;
