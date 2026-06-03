import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { Images } from "../../common/images";
import OTPTextInput from "react-native-otp-textinput";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AppButton from "../../component/AppButton";
import Toast from "react-native-toast-message";
import { POST } from "../../services/Api";
import messaging from '@react-native-firebase/messaging';

const { width } = Dimensions.get("window");
const OtpSend = ({ navigation, route }: any) => {
  const [enteredOtp, setEnteredOtp] = useState("");
  const insets = useSafeAreaInsets();
  const otpInputRef = useRef<any>(null);
  const { mobile, otp } = route.params;
  const [timer, setTimer] = useState(15);
  const [isResendEnabled, setIsResendEnabled] = useState(false);
  useEffect(() => {
    let interval: any;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendEnabled(true);
    }

    return () => clearInterval(interval);
  }, [timer]);
  const handleResendOtp = async () => {
    try {
      const formData = new FormData();
      formData.append("mobile", mobile);

      const res = await POST("/resendOtp", formData);

      console.log("RESEND RESPONSE:", res?.data);

      if (res?.data?.status === 1) {
        Toast.show({
          type: "success",
          text1: "OTP Resent",
          text2: res?.data?.message || "OTP sent again",
        });

        // reset timer
        setTimer(15);
        setIsResendEnabled(false);

        // OPTIONAL: show new OTP (only for testing)
        const newOtp = res?.data?.data?.otp;
        if (newOtp) {
          Toast.show({
            type: "info",
            text1: "New OTP",
            text2: newOtp.toString(),
          });
        }
      } else {
        Toast.show({
          type: "error",
          text1: "Failed",
          text2: res?.data?.message || "Unable to resend OTP",
        });
      }
    } catch (error: any) {
      console.log("RESEND ERROR:", error);

      Toast.show({
        type: "error",
        text1: "Error",
        text2: error?.response?.data?.message || "Something went wrong",
      });
    }
  };
  const handleVerifyOtp = async () => {
    // if (enteredOtp.length !== 6) {
    //   Toast.show({
    //     type: 'error',
    //     text1: 'Invalid OTP',
    //     text2: 'Enter 6 digit OTP',
    //   });
    //   return;
    // }
 const device_token = await messaging().getToken();
    const device_id = Platform.OS;
    console.log('devicetoken======>>', device_token);
    console.log('device_id====>', device_id);
    try {
      const formData = new FormData();
      formData.append("mobile", mobile);
      formData.append("otp", enteredOtp);
       formData.append("device_type", device_id);
      formData.append("device_token", device_token);
      // formData.append("device_type", Platform.OS);
      // formData.append("device_token", "123456789");

      const res = await POST("/verifyOtp", formData);
      if (res?.data?.status === 1) {
          const token = res?.data?.data?.api_token;

  if (token) {
    await AsyncStorage.setItem('token', token);
  }

        Toast.show({
          type: "success",
          text1: "Success",
          text2: res?.data?.message || "Login successful",
        });
navigation.reset({
  index: 0,
  routes: [{ name: "Home" }],
});
        // navigation.replace("Home"); 
      } else {
        Toast.show({
          type: "error",
          text1: "Failed",
          text2: res?.data?.message || "Invalid OTP",
        });
      }  
    } catch (error: any) {
      console.log("VERIFY ERROR:", error);

      Toast.show({
        type: "error",
        text1: "Error",
        text2: error?.response?.data?.message || "Something went wrong",
      });
    }
  };
  useEffect(() => {
    if (otp) {
      Toast.show({
        type: "success",
        text1: "Your OTP",
        text2: otp.toString(),
      });
    }
  }, [otp]);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5e6e7" }}>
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
            fontSize: 18,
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

        <View
          style={{
            backgroundColor: "#FFFFFF",

            borderRadius: 20,
            marginTop: 26,
            paddingHorizontal: 20,
            flexDirection: "row",
            alignItems: "center",
            // justifyContent: 'center',
            paddingVertical: 14,
          }}
        >
          <Image source={Images.circletick} style={styles.icon} />

          <View>
            <Text
              style={{
                // textAlign: 'center',
                fontFamily: "Poppins-SemiBold",
                fontSize: 14,
              }}
            >
              OTP sent successfully!{" "}
            </Text>
            <Text
              style={{
                // textAlign: 'center',
                fontFamily: "Poppins-Regular",
                fontSize: 11,
                color: "#656565",
              }}
            >
              Enter the 4-digit code sent to {mobile}
            </Text>
          </View>
        </View>
        <OTPTextInput
          ref={otpInputRef}
          inputCount={4}
          handleTextChange={(val) => setEnteredOtp(val)}
          containerStyle={styles.otpContainer}
          textInputStyle={styles.otpInput}
        />
        <AppButton
          onPress={handleVerifyOtp}
          title="Verify & Continue"
          style={{ marginTop: 26 }}
        />
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text
            style={{
              marginTop: insets.top + 30,
              color: "#000000",
              fontFamily: "Poppins-Regular",
              fontSize: 14,
            }}
          >
            Change Number
          </Text>
        </TouchableOpacity>

        {isResendEnabled ? (
          <TouchableOpacity onPress={handleResendOtp}>
            <Text
              style={{
                marginTop: 17,
                color: "#FF7237",
                fontFamily: "Poppins-Medium",
              }}
            >
              Resend OTP
            </Text>
          </TouchableOpacity>
        ) : (
          <Text
            style={{
              marginTop: 17,
              color: "#999",
              fontFamily: "Poppins-Regular",
            }}
          >
            Resend OTP in {timer}s
          </Text>
        )}
      
      </ScrollView>
    </SafeAreaView>
  );
};

export default OtpSend;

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
  otpContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 34,
  },
  otpInput: {
    width: 47,
    height: 54,
    borderRadius: 10,
    borderWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#FFA78136",
    fontSize: width * 0.05,
    color: "#000",
    textAlign: "center",
    backgroundColor: "#EEF6FF",
  },
});
