import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CustomTabBar from '../component/CustomTabBar';
import Home from '../screens/app/Home';
import Stories from '../screens/app/Stories';
import Donate from '../screens/app/Donate';
import Explore from '../screens/app/Explore';
import Profile from '../screens/app/Profile';

const Tab = createBottomTabNavigator();

const TabNavigator = () => (
  <Tab.Navigator
    tabBar={props => <CustomTabBar {...props} />}
    screenOptions={{ headerShown: false }}
  >
    <Tab.Screen name="Home" component={Home} />
    <Tab.Screen name="Explore" component={Explore} />
    <Tab.Screen name="Donate" component={Donate} />
    <Tab.Screen name="Stories" component={Stories} />
        <Tab.Screen name="Profile" component={Profile} />

  </Tab.Navigator>
);

export default TabNavigator;