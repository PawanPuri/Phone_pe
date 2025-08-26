import { View, Image, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

const Splash = () => {
    const navigation = useNavigation()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("Home"); 
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={st.splash}>
      <Image style={st.logo} source={require("../assets/logo.jpeg")} />
    </View>
  );
};

const st = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white", // make sure background is visible
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
});

export default Splash;
