// AppNavigator.js
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from '../component/CustomDrawer';
import TabNavigator from './TabNavigation';
import AboutUs from '../screens/app/Drawer/AboutUs';
import DonationHistory from '../screens/app/Drawer/DonationHistory';
import FAQ from '../screens/app/Drawer/FAQ';
import Support from '../screens/app/Drawer/Support';
// import TermsPrivacy from '../screens/app/Drawer/TermsPrivacy';
import VolunteerHistory from '../screens/app/Drawer/VolunteerHistory';
import Transaction from '../screens/app/Drawer/Transaction';
import Analytics from '../screens/app/Drawer/Analytics';
import Notification from '../screens/app/Drawer/Notification';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#D4AF37',
        drawerLabelStyle: { fontSize: 16 },
        swipeEnabled: false
      }}
      drawerContent={props => <CustomDrawer {...props} />}>
            <Drawer.Screen name="Tabs" component={TabNavigator} />
            <Drawer.Screen name="AboutUs" component={AboutUs} />
            <Drawer.Screen name="DonationHistory" component={DonationHistory} />
            <Drawer.Screen name="Analytics" component={Analytics } />
            <Drawer.Screen name="Notification" component={Notification} />
            <Drawer.Screen name="FAQ" component={FAQ} />
            <Drawer.Screen name="Support" component={Support} />
            <Drawer.Screen name="MyOrder" component={Support} />
            <Drawer.Screen name="Transaction" component={Transaction } />
            {/* <Drawer.Screen name="VolunteerHistory" component={VolunteerHistory } /> */}
            {/* <Drawer.Screen name="TermsPrivacy" component={TermsPrivacy } /> */}
          

    </Drawer.Navigator>

  );
};

export default DrawerNavigation;