const Stack = createNativeStackNavigator();
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import AndroidLarge11 from "./screens/AndroidLarge11";
import FrameScreen9 from "./screens/FrameScreen9";
import FrameScreen8 from "./screens/FrameScreen8";
import FrameScreen7 from "./screens/FrameScreen7";
import FrameScreen11 from "./screens/FrameScreen11";
import FrameScreen10 from "./screens/FrameScreen10";
import FrameScreen4 from "./screens/FrameScreen4";
import FrameScreen3 from "./screens/FrameScreen3";
import FrameScreen5 from "./screens/FrameScreen5";
import FrameScreen6 from "./screens/FrameScreen6";
import FrameScreen12 from "./screens/FrameScreen12";
import FrameScreen2 from "./screens/FrameScreen2";
import FrameScreen1 from "./screens/FrameScreen1";
import FrameScreen from "./screens/FrameScreen";
import FrameScreen13 from "./screens/FrameScreen13";
import FrameScreen14 from "./screens/FrameScreen14";
import AndroidLarge7 from "./screens/AndroidLarge7";
import AndroidLarge6 from "./screens/AndroidLarge6";
import AndroidLarge5 from "./screens/AndroidLarge5";
import AndroidLarge4 from "./screens/AndroidLarge4";
import AndroidLarge2 from "./screens/AndroidLarge2";
import AndroidLarge1 from "./screens/AndroidLarge1";
import AndroidLarge3 from "./screens/AndroidLarge3";
import AndroidLarge21 from "./screens/AndroidLarge21";
import AndroidLarge8 from "./screens/AndroidLarge8";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, Pressable, TouchableOpacity } from "react-native";

const App = () => {
  const [hideSplashScreen, setHideSplashScreen] = React.useState(true);
  const [fontsLoaded, error] = useFonts({
    Iceberg_regular: require("./assets/fonts/Iceberg_regular.ttf"),
    "Open Sans_regular": require("./assets/fonts/Open_Sans_regular.ttf"),
    "Open Sans_bold": require("./assets/fonts/Open_Sans_bold.ttf"),
    Montserrat_regular: require("./assets/fonts/Montserrat_regular.ttf"),
    Montserrat_medium: require("./assets/fonts/Montserrat_medium.ttf"),
    Montserrat_bold: require("./assets/fonts/Montserrat_bold.ttf"),
    Inter_bold: require("./assets/fonts/Inter_bold.ttf"),
  });

  if (!fontsLoaded && !error) {
    return null;
  }

  return (
    <>
      <NavigationContainer>
        {hideSplashScreen ? (
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="AndroidLarge1"
              component={AndroidLarge11}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame15"
              component={FrameScreen9}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame14"
              component={FrameScreen8}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame13"
              component={FrameScreen7}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame12"
              component={FrameScreen11}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame11"
              component={FrameScreen10}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame10"
              component={FrameScreen4}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame9"
              component={FrameScreen3}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame8"
              component={FrameScreen5}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame7"
              component={FrameScreen6}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame6"
              component={FrameScreen12}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame5"
              component={FrameScreen2}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame4"
              component={FrameScreen1}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame3"
              component={FrameScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame2"
              component={FrameScreen13}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Frame1"
              component={FrameScreen14}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge7"
              component={AndroidLarge7}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge6"
              component={AndroidLarge6}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge5"
              component={AndroidLarge5}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge4"
              component={AndroidLarge4}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge2"
              component={AndroidLarge2}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge11"
              component={AndroidLarge1}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge3"
              component={AndroidLarge3}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge21"
              component={AndroidLarge21}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AndroidLarge8"
              component={AndroidLarge8}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        ) : null}
      </NavigationContainer>
    </>
  );
};
export default App;
