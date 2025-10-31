import { Stack } from "expo-router";
import './globals.css';
import {useFonts} from "expo-font";
import {RecipeProvider} from "@/app/RecipeContext";

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        "Outfit-Black": require("../assets/fonts/Outfit-Black.ttf"),
        "Outfit-Bold": require("../assets/fonts/Outfit-Bold.ttf"),
        "Outfit-ExtraBold": require("../assets/fonts/Outfit-ExtraBold.ttf"),
        "Outfit-ExtraLight": require("../assets/fonts/Outfit-ExtraLight.ttf"),
        "Outfit-Light": require("../assets/fonts/Outfit-Light.ttf"),
        "Outfit-Medium": require("../assets/fonts/Outfit-Medium.ttf"),
        "Outfit-Regular": require("../assets/fonts/Outfit-Regular.ttf"),
        "Outfit-SemiBold": require("../assets/fonts/Outfit-SemiBold.ttf"),
        "Outfit-Thin": require("../assets/fonts/Outfit-Thin.ttf"),
    });

  return(
      <RecipeProvider>
          <Stack>
              <Stack.Screen
                  name="index"
                  options={{headerShown: false}}
              />
              <Stack.Screen
                  name="recipe/[id]"
                  options={{headerShown: false}}
              />
          </Stack>
      </RecipeProvider>
  );
}
