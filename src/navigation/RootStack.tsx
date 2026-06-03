// RootStack.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../Splash';
import OnboardingFirst from '../OnboardingFirst';
import Login from '../screens/auth/Login';
import OtpSend from '../screens/auth/OtpSend';
import DrawerNavigation from './DrawerNavigation';
import EditProfile from '../screens/app/EditProfile';
import PaymentMethod from '../screens/app/Payment Method';
import DonateSuccessfull from '../screens/app/DonateSuccessfull';
import VolunteerForm from '../screens/app/VolunteerForm';
import VolunteerTaskScreen from '../screens/app/VolunteerTaskScreen';
import TermsPrivacy from '../screens/app/Drawer/TermsPrivacy';
import VolunteerStatusScreen from '../screens/app/VolunteerStatusScreen';
import VolunteerHistory from '../screens/app/Drawer/VolunteerHistory';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Splash"
    >
      <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen name="OnboardingFirst" component={OnboardingFirst} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="OtpSend" component={OtpSend} />
            <Stack.Screen name="Home" component={DrawerNavigation} />
            <Stack.Screen name="EditProfile" component={EditProfile} />
            <Stack.Screen name="PaymentMethod" component={PaymentMethod} />
            <Stack.Screen name="DonateSuccessfull" component={DonateSuccessfull} />
            <Stack.Screen name="VolunteerForm" component={VolunteerForm} />
            <Stack.Screen name="VolunteerTaskScreen" component={VolunteerTaskScreen} />
<Stack.Screen name="TermsPrivacy" component={TermsPrivacy} />
<Stack.Screen name="VolunteerStatusScreen" component={VolunteerStatusScreen} />
<Stack.Screen name="VolunteerHistory" component={VolunteerHistory} />
    </Stack.Navigator>
  );
};

export default RootStack;
