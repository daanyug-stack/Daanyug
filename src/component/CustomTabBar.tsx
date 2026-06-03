import React from 'react';
import { View, TouchableOpacity, StyleSheet, Image, Text } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../common/color';

const getTabIcon = (routeName: string) => {
  switch (routeName) {
    case 'Home':
      return require('../assets/images/Home.png');
        case 'Explore':
      return require('../assets/images/explore.png');
   
    case 'Donate':
      return require('../assets/images/heartfill.png');
       case 'Stories':
      return require('../assets/images/stories.png');
  
    case 'Profile':
      return require('../assets/images/profile.png');
    default:
      return require('../assets/images/call.png');
  }
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  return (
    <SafeAreaView style={{ backgroundColor: '#fff' }} edges={['bottom']}>
      <View style={styles.tabBarContainer}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.tabItem}
            >
              <View
                style={[
                  styles.iconWrapper,
                  isFocused && styles.activeIconWrapper,
                ]}
              >
                <Image
                  source={getTabIcon(route.name)}
                  style={[
                    styles.icon,
                    { tintColor: isFocused ? '#fff' : '#888' },
                  ]}
                />
              </View>

              <Text
                style={[
                  styles.label,
                  { color: isFocused ? '#FF7237' : '#888' },
                ]}
              >
                {route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};
export default CustomTabBar;
const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    height: 80,
    borderTopWidth: 0.5,
    borderTopColor: '#ddd',
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconWrapper: {
    width: 45,
    height: 45,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeIconWrapper: {
    backgroundColor: '#FF7237',
      width: 45,
    height: 45,
    borderRadius: 12,
  },

  icon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },

  label: {
    fontSize: 11,
    fontFamily: 'Poppins-Medium',
    marginTop: 4,
  },
});