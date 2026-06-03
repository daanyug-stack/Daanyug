import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { Images } from "../../common/images";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AppInput from "../../component/AppInput";
import AppButton from "../../component/AppButton";
import { POST } from "../../services/Api";
import Toast from "react-native-toast-message";
const Login = ({ navigation }: any) => {
  const [mobile, setMobile] = useState("");
  const insets = useSafeAreaInsets();

  const handleLoginApi = async () => {
    try {
      const formData = new FormData();
      formData.append("mobile", mobile);
      const res = await POST("/login", formData);
      console.log("mobile", res);

      if (res?.data?.status === 1) {
        Toast.show({
          type: "success",
          text1: "OTP Sent",
          text2: res?.data?.message || "Success",
        });

        navigation.navigate("OtpSend", {
          mobile: mobile,
          otp: res?.data?.data?.otp,
        });
      } else {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: res?.data?.message || "Something went wrong",
        });
      }
    } catch (error: any) {
      console.log("API Error:", error);

      Toast.show({
        type: "error",
        text1: "Error",
        text2:
          error?.response?.data?.message || "Something went wrong. Try again",
      });
    }
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5e6e7" }}>
      <StatusBar hidden />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 30,
          paddingBottom: insets.bottom + 40,
        }}
      >
        <View style={styles.logoBox}>
          <Image source={Images.logo} style={styles.logo} />
        </View>
        <Text
          style={{
            fontFamily: "Poppins-SemiBold",
            fontSize: 28,
            textAlign: "center",
          }}
        >
          Welcome Back
        </Text>
        <Text
          style={{
            textAlign: "center",
            fontFamily: "Poppins-Regular",
            fontSize: 14,
          }}
        >
          Login to continue making a difference
        </Text>
        <View style={{ marginTop: 41 }}>
          <AppInput
            label="Mobile Number"
            placeholder="Enter phone number"
            value={mobile}
            onChangeText={setMobile}
            showRightText={true}
            leftImage={Images.call}
            showLeftImage={true}
            keyboardType="numeric"
            maxLength={10}
          />
        </View>
        <Text
          style={{
            fontFamily: "Poppins-Regular",
            fontSize: 12,
            bottom: 8,
            marginLeft: 10,
            color: "#6F6F6F",
          }}
        >
          We’ll send you a verfication code
        </Text>

        <AppButton
          onPress={handleLoginApi}
          title="Send OTP"
          style={{ marginTop: 26 }}
        />
        <View style={styles.dividerContainer}>
          <View style={styles.line} />

          <Text style={styles.dividerText}>Or continue with</Text>

          <View style={styles.line} />
        </View>
        <TouchableOpacity style={styles.googleBtn}>
          <Image source={Images.googleImg} style={styles.icon} />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>
        <View
          style={{
            backgroundColor: "#FFFFFF",

            borderRadius: 20,
            marginTop: 26,
            paddingHorizontal: 20,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 14,
          }}
        >
          <Image source={Images.secure} style={styles.icon} />

          <View>
            <Text
              style={{
                textAlign: "center",
                fontFamily: "Poppins-Medium",
                fontSize: 16,
              }}
            >
              100% Secure & Verified
            </Text>
            <Text
              style={{
                textAlign: "center",
                fontFamily: "Poppins-Regular",
                fontSize: 11,
              }}
            >
              Your data is encrypted and protected
            </Text>
          </View>
        </View>
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}
        >
          <Text
            style={{
              fontFamily: "Poppins-Regular",
              fontSize: 11,
              textAlign: "center",
              color: "#000000",
            }}
          >
            By continuing, you agree to our{" "}
          </Text>
          <TouchableOpacity
           onPress={() =>
             navigation.navigate('TermsPrivacy')
            }
          >
            <Text
              style={{
                color: "#FF6E31",
                fontFamily: "Poppins-Medium",
                fontSize: 11,
              }}
            >
              Terms{" "}
            </Text>
          </TouchableOpacity>
          <Text> & </Text>
          <TouchableOpacity
            onPress={() =>
             navigation.navigate('TermsPrivacy')
            }
          >
            <Text
              style={{
                color: "#FF6E31",
                fontFamily: "Poppins-Medium",
                fontSize: 11,
              }}
            >
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFA78112",
    paddingHorizontal: 30,
  },
  logoBox: {
    width: 172,
    height: 172,
    borderRadius: 25,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 20,
    position: "relative",
  },

  logo: {
    width: 119,
    height: 119,
    resizeMode: "contain",
    alignSelf: "center",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    width: "90%",
  },

  line: {
    // flex: 1,              // 👈 important (responsive)
    height: 1,
    backgroundColor: "#C0C0C0",
    width: "30%",
  },

  dividerText: {
    marginHorizontal: 10,
    color: "#666",
    fontSize: 16,
    fontFamily: "Poppins-Medium",
  },
  googleBtn: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8D8D8",
    borderWidth: 1,
    borderRadius: 20,
    marginTop: 26,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },

  icon: {
    width: 23,
    height: 23,
    resizeMode: "contain",
    marginRight: 10,
  },

  googleText: {
    color: "#4A4A4A",
    fontSize: 15,
    fontFamily: "Poppins-Medium",
  },
});
