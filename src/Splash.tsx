import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Images } from './common/images';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import  AsyncStorage  from '@react-native-async-storage/async-storage';
const Splash = ({navigation}:any) => {
  const progress = useRef(new Animated.Value(0)).current;
//   useEffect(() => {
//   Animated.timing(progress, {
//     toValue: 1,
//     duration: 3000, // 2 seconds
//     useNativeDriver: false, // width animation needs false
//   }).start();
// }, []);
// useEffect(() => {
//   Animated.timing(progress, {
//     toValue: 1,
//     duration: 2000, // 👈 2 sec (match your requirement)
//     useNativeDriver: false,
//   }).start(() => {
//     navigation.navigate('OnboardingFirst'); // ✅ navigate after animation
//   });
// }, []);
const widthInterpolated = progress.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],
});
// useEffect(() => {
//   Animated.timing(progress, {
//     toValue: 1,
//     duration: 2000,
//     useNativeDriver: false,
//   }).start(async () => {

//     const token = await AsyncStorage.getItem('token');

//     console.log('TOKEN:', token);

//     if (token) {
//       navigation.replace('Home'); 
//     } else {
//       navigation.replace('Login'); 
//     }

//   });
// }, []);


useEffect(() => {
  Animated.timing(progress, {
    toValue: 1,
    duration: 2000,
    useNativeDriver: false,
  }).start(async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const isFirstLaunch = await AsyncStorage.getItem('isFirstLaunch');

      console.log('TOKEN:', token);
      console.log('FIRST LAUNCH:', isFirstLaunch);

      // First time install
      if (isFirstLaunch === null) {
        await AsyncStorage.setItem('isFirstLaunch', 'false');
        navigation.replace('OnboardingFirst');
        return;
      }

      //  Already opened app before
      if (token) {
        navigation.replace('Home');
      } else {
        navigation.replace('Login');
      }
    } catch (e) {
      console.log('Error:', e);
      navigation.replace('Login');
    }
  });
}, []);

  return (
    <LinearGradient
      colors={['#FF6E31', '#FFA26B']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.centerContainer}>
        <View style={styles.logoBox}>
          <Image source={Images.logo} style={styles.logo} />
          <View style={styles.check}>
            <Image
              source={Images.tick}
              style={{
                width: 24,
                height: 24,
                resizeMode: 'contain',
              }}
            />
          </View>
        </View>

        {/* TITLE */}
        <Text
          style={{
            fontFamily: 'Poppins-Bold',
            fontSize: 35,
            color: '#FFFFFF',
            marginTop: 10,
          }}
        >
          DaanYug
        </Text>

        {/* SUBTITLE */}
        <View style={styles.taglineBox}>
          <Text
            style={{
              fontFamily: 'Poppins-Bold',
              fontSize: 16,
              color: '#FFFFFF',
              fontWeight: '600',
            }}
          >
            From hunger to Hope
          </Text>
        </View>

        {/* LOADER */}
      <View style={styles.loader}>
  <Animated.View
    style={[
      styles.loaderFill,
      { width: widthInterpolated },
    ]}
  />
</View> 
      </View>
    </LinearGradient>
  );
};
export default Splash;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center', // ✅ vertical center
    alignItems: 'center', // ✅ horizontal center
  },

  logoBox: {
    width: 172,
    height: 172,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },

  logo: {
    width: 119,
    height: 119,
    resizeMode: 'contain',
  },
  check: {
    position: 'absolute',
    bottom: -15,
    right: -20,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
    // fontFamily: 'Poppins-Bold',
  },

  taglineBox: {
    backgroundColor: '#FFA781',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginBottom: 25,
    marginTop: 10,
  },

  tagline: {
    color: '#fff',
    fontSize: 12,
  },

  loader: {
    width: '40%',
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop:50
  },

  loaderFill: {
    width: '40%',
    height: '100%',
    backgroundColor: '#fff',
  },
});
