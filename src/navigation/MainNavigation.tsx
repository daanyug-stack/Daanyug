// MainNavigation.tsx
import React, { useContext, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootStack from "./RootStack";
import useInternet from "../../utils/useInternet";
import NoInternetScreen from "../../utils/NoInternetScreen";

const MainNavigation = () => {
  const isConnected = useInternet();
  console.log("isconnenxted", isConnected);

  if (isConnected === null) {
    return null;
  }
  return (
    <>
      <NavigationContainer>
        {isConnected ? <RootStack /> : <NoInternetScreen />}

        {/* <RootStack /> */}
      </NavigationContainer>
    </>
  );
};

export default MainNavigation;
