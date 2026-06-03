import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../common/images";
import { SafeAreaView } from "react-native-safe-area-context";
import AppInput from "../../component/AppInput";
import { GET, POST } from "../../services/Api";
import Toast from "react-native-toast-message";

const VolunteerForm = ({ navigation }: any) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [area1, setArea1] = useState("");
  const [area2, setArea2] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [interestOptions, setInterestOptions] = useState<any[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(false);
const [area1Id, setArea1Id] = useState<number | null>(null); // for API
  // const handleSubmit = () => {
  //   navigation.navigate("VolunteerTaskScreen");
  // };
  useEffect(() => {
    getInterestOptions();
  }, []);

  const getInterestOptions = async () => {
    try {
      setLoadingOptions(true);

      const res = await GET("/volunteer_interest_option", {}, true);

      console.log("INTEREST OPTIONS:", res?.data);

      if (res?.data?.status === 1) {
        setInterestOptions(res.data.data); 
      } else {
        setInterestOptions([]);
      }
    } catch (err) {
      console.log("Interest API error:", err);
    } finally {
      setLoadingOptions(false);
    }
  };
const handleSubmit = async () => {
  // if (!fullName || !email || !phone || !city || !area1 || !area2) {
  //   Toast.show({
  //     type: 'error',
  //     text1: 'Error',
  //     text2: 'Please fill all fields',
  //   });
  //   return;
  // }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
  Toast.show({
    type: "error",
    text1: "Invalid Email",
    text2: "Enter a valid email address",
  });
  return;
}
 if (!/^[A-Za-z\s]+$/.test(fullName)) {
    Toast.show({
      type: "error",
      text1: "Invalid Name",
      text2: "Only letters allowed in name",
    });
    return;
  }
    if (!/^\d{10}$/.test(phone)) {
    Toast.show({
      type: "error",
      text1: "Invalid Phone",
      text2: "Enter 10 digit number",
    });
    return;
  }
   if (!/^[A-Za-z\s]+$/.test(city)) {
    Toast.show({
      type: "error",
      text1: "Invalid City",
      text2: "Only letters allowed",
    });
    return;
  }
    // description length check
  if (area2.length > 200) {
    Toast.show({
      type: "error",
      text1: "Too Long",
      text2: "Description max 200 characters",
    });
    return;
  }
  try {
    const formData = {
      fullname: fullName,
      email: email,
      mobile: phone,
      city: city,
      area_interest: area1Id,
      descriptions: area2,
    };

    console.log("VOLUNTEER REQUEST:", formData);

    const res = await POST("/volunteerRequest", formData, true);

    console.log("VOLUNTEER RESPONSE:", res?.data);

    if (res?.data?.status === 1) {
      // Alert.alert(res?.data?.message || "Request submitted successfully");
 Toast.show({
        type: 'success',
        text1: 'Success',
        text2: res?.data?.message || 'Request submitted successfully',
      });
      // ✅ Navigate after success
      navigation.navigate("VolunteerStatusScreen");

      // ✅ Optional: reset form
      setFullName("");
      setEmail("");
      setPhone("");
      setCity("");
      setArea1("");
      setArea2("");
    } else {
      // Alert.alert(res?.data?.message || "Something went wrong");
      Toast.show({
        type: 'error',
        text1: 'Failed',
        text2: res?.data?.message || 'Something went wrong',
      });
    }
  } catch (err) {
    console.log("Volunteer API error:", err);
    // Alert.alert("Server error, please try again");
    Toast.show({
      type: 'error',
      text1: 'Server Error',
      text2: 'Please try again later',
    });
  }
};
  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor="#2A9179" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* HEADER */}
        <LinearGradient
          colors={["#2A9179", "#1F6B5A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerBadge}>
              <Image
                source={Images.sparkle}
                style={{ height: 17, width: 17, tintColor: "#fff" }}
              />
              <Text style={styles.headerTitle}>Become a Volunteer</Text>
            </View>

            <Text style={styles.headerDescription}>
              Fill out the form below and we'll get in touch with you soon
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.formWrapper}>
          {/* Full Name */}
       
          <AppInput
            label="Full Name *"
            placeholder="Enter Full Name"
            value={fullName}
            onChangeText={setFullName}
          />

          {/* Email */}
          <AppInput
            label="Email Address *"
            placeholder="Enter Email ID"
            value={email}
            onChangeText={setEmail}
          />

          {/* Phone */}
          <AppInput
            label="Phone Number *"
            placeholder="Enter Number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="numeric"
            maxLength={10}
            
          />

          <AppInput
            label="City *"
            placeholder="Your City"
            value={city}
            onChangeText={setCity}
          />
          <AppInput
            label="Area of Interest *"
            placeholder="Select an area"
            value={area1}
            onChangeText={setArea1}
            rightImage={Images.dropdown}
            showRightImage={true}
            rightImageStyle={{ tintColor: "#2A9179" }}
            onPressRightImage={() => setShowDropdown(!showDropdown)}
            editable={false}
          />
          {showDropdown && (
            <View style={styles.dropdown}>
              {loadingOptions ? (
                <Text style={{ padding: 10 }}>Loading...</Text>
              ) : interestOptions.length > 0 ? (
                interestOptions.map((item: any, index: number) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setArea1(item.name);
                      setShowDropdown(false);
setArea1Id(item.id);   // store id for API
                    }}
                  >
                    <Text style={styles.dropdownText}>{item.name}</Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={{ padding: 10 }}>No data found</Text>
              )}
            </View>
          )}
          {/* Area 2 */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Why do you want to volunteer *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Tell us about your motivation and 
what you hope to contribution"
              placeholderTextColor="#999"
              multiline
              numberOfLines={3}
              value={area2}
              onChangeText={setArea2}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <LinearGradient
              colors={["#367760", "#0CB479"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.submitButtonText}>Submit Application</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default VolunteerForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 80,
  },

  headerContent: {
    marginHorizontal: 10,
  },

  headerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  headerTitle: {
    fontSize: 28,
    color: "#fff",
    fontFamily: "Poppins-Bold",
  },

  headerDescription: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    fontFamily: "Poppins-Regular",
    marginTop: 10,
    marginLeft: 30,
  },

  formWrapper: {
    marginTop: -50, // 🔥 overlap effect
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },

  formGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    backgroundColor: "#F9F9F9",
  },

  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },

  submitButton: {
    marginTop: 24,
    borderRadius: 8,
    overflow: "hidden",
  },

  buttonGradient: {
    paddingVertical: 16,
    alignItems: "center",
  },

  submitButtonText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },
  dropdown: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginTop: -10,
    marginBottom: 10,
  },

  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  dropdownText: {
    fontSize: 13,
    color: "#333",
  },
});
