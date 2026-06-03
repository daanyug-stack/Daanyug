import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../src/common/images";

const NoInternetScreen = ({ onRetry }: any) => {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFF5F1"
        barStyle="dark-content"
      />

      {/* Emoji */}
      <View style={styles.emojiContainer}>
        {/* <Text style={styles.emoji}>📡</Text> */}
        <Image source={Images.logo} style={{height:100,width:100,
            // bottom:10,
            alignSelf:'center',alignItems:'center'}}/>
      </View>

      {/* Title */}
      <Text style={styles.title}>
        Oops! No Internet
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Your connection seems to be offline.
     
    
    </Text>
      <Text style={{ fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    fontFamily: "Poppins-Regular",
    marginBottom: 35,}}>
Please check your internet and try again.</Text>  

      {/* Retry Button */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onRetry}
        style={styles.buttonWrapper}
      >
        <LinearGradient
          colors={["#FF8A50", "#FF6E31"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.retryBtn}
        >

          <Text style={styles.retryText}>
            Retry Connection
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Bottom Text */}
      <Text style={styles.footerText}>
        We’ll reconnect automatically once
        internet is available 🚀
      </Text>
    </View>
  );
};

export default NoInternetScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F1",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emojiContainer: {
    width: 130,
    height: 130,
    borderRadius: 100,
    backgroundColor: "#FFE3D7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  }, 

  emoji: {
    fontSize: 60,
  },

  title: {
    fontSize: 28,
    color: "#222",
    fontFamily: "Poppins-Bold",
    marginBottom: 12,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    fontFamily: "Poppins-Regular",
    // marginBottom: 35,
  },

  buttonWrapper: {
    width: "100%",
  },

  retryBtn: {
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#FF6E31",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },

  retryEmoji: {
    fontSize: 18,
  },

  retryText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
  },

  footerText: {
    marginTop: 28,
    fontSize: 13,
    color: "#888",
    textAlign: "center",
    lineHeight: 22,
    fontFamily: "Poppins-Regular",
    paddingHorizontal: 20,
  },
});









// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// const NoInternetScreen = ({ onRetry }: any) => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>No Internet Connection</Text>
//       <Text style={styles.subtitle}>
//         Please check your internet connection and try again.
//       </Text>

//       <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
//         <Text style={styles.retryText}>Retry</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default NoInternetScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 14,
//     color: '#666',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   retryBtn: {
//     backgroundColor: '#FF6E31',
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//   },
//   retryText: {
//     color: '#fff',
//     fontSize: 14,
//   },
// });
