import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  Text,
  ScrollView,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AppHeader from "../../component/AppHeader";
import { Images } from "../../common/images";
import AppButton from "../../component/AppButton";
import AppInput from "../../component/AppInput";
import CalendarPicker from "react-native-calendar-picker";
import { launchImageLibrary } from "react-native-image-picker";
import { GET, POST } from "../../services/Api";
import Toast from "react-native-toast-message";
import EditProfileSkeleton from "../../skeleton/EditProfileSkeleton";

const EditProfile = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [volunteer, setVolunteer] = useState("");
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [imageUri, setImageUri] = useState("");

  useEffect(() => {
    getProfile();
  }, []);
  const getProfile = async () => {
    try {
      setLoading(true); // ✅ must

      const res = await GET("/getProfile", {}, true);
      console.log("PROFILE RESPONSE:", res?.data);

      if (res?.data?.status === 1) {
        const data = res.data.data;

        setName(data?.name || "");
        setEmail(data?.email || "");
        setPhone(data?.mobile || "");
        setDob(data?.dob || "");
        setGender(data?.gender || "");
        // setVolunteer(data?.volunteer ? 'Yes' : 'No');
        // 👇 volunteer comes as 0/1 → convert to Yes/No
        setVolunteer(data?.volunteer === 1 ? "Yes" : "No");
        // setImageUri(data?.profile_picture || '');
        // profile image
        if (data?.profile_picture) {
          setImageUri(data.profile_picture);
        }
      }
    } catch (err) {
      console.log("Get profile error:", err);
    } finally {
      setLoading(false); // ✅ must
    }
  };

  const formatDateForApi = (dateStr: string) => {
    if (!dateStr) return "";
    if (dateStr.includes("-") && dateStr.length === 10) {
      return dateStr;
    }
    const parts = dateStr.split("/");
    if (parts.length !== 3) return "";

    const [day, month, year] = parts;

    return `${year}-${month}-${day}`;
  };

  const updateProfile = async () => {
    try {
      setLoading(true); 

      const formData = new FormData();

      formData.append("name", name);
      formData.append("mobile", phone);
      formData.append("email", email);
      formData.append("dob", formatDateForApi(dob));
      formData.append("gender", gender);

      // ✅ FIXED: use imageUri instead of profile_picture
      if (imageUri) {
        formData.append("profile_picture", {
          uri: imageUri,
          name: "profile.jpg",
          type: "image/jpeg",
        });
      }
      // console.log("formData", formData);

      const res = await POST("/updateProfile", formData, true);
      // console.log("Response", formData);

      // console.log("Response:", res);

      if (res?.status) {
        Toast.show({
          type: "success",
          text1: "Success",
          text2: "Profile updated successfully",
        });

        // optional: refresh profile
        getProfile();
        setTimeout(() => {
          navigation.goBack();
        }, 1000);
      } else {
        console.log("res.data.message", res.data.message);

        Toast.show({
          type: "error",
          text1: "Update Failed",
          text2: res.data.message || "Something went wrong",
        });
      }
    } catch (error: any) {
      // updateProfile();
      console.log("Update Error:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      // Toast.show({
      //   type: "error",
      //   text1: message,
      // });
    } finally {
      setLoading(false);
    }
  };
  const openGallery = () => {
    launchImageLibrary({ mediaType: "photo", quality: 0.7 }, (response) => {
      if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        setImageUri(uri || "");
      }
    });
  };

  const formatDate = (date: any) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <EditProfileSkeleton />
      ) : (
        <>
          <View
            style={{
              flexDirection: "row",
              marginTop: 30,
              gap: 20,
              alignItems: "center",
            }}
          >
            <TouchableOpacity style={{}} onPress={() => navigation.goBack()}>
              <Image source={Images.back} style={styles.icon} />
            </TouchableOpacity>
            <Text style={styles.title}>Edit Profile</Text>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 40,
            }}
          >
            <View style={styles.profileContainer}>
              <Image
                source={imageUri ? { uri: imageUri } : Images.user}
                style={styles.profileImage}
              />
              <TouchableOpacity style={styles.camera} onPress={openGallery}>
                <Image source={Images.camera} style={styles.cameraIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <AppInput
                placeholder="Enter Name"
                value={name}
                onChangeText={setName}
              />

              <AppInput
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
              />

              <AppInput
                placeholder="Enter Phone Number"
                value={phone}
                onChangeText={setPhone}
                editable={false}
                style={{ backgroundColor: "#0000001F", borderRadius: 12 }}
              />

              <AppInput
                placeholder="Select DOB"
                value={dob}
                editable={false}
                showRightImage
                rightImage={Images.Calendar}
                onPressRightImage={() => setShowCalendar(true)}
              />

              <AppInput
                placeholder="Select Gender"
                value={gender}
                editable={false}
                showRightImage
                rightImage={Images.dropdown}
                onPressRightImage={() => setShowGenderModal(true)}
              />

              <AppInput
                placeholder="Select Volunteer Status"
                value={volunteer}
                editable={false}
                style={{ backgroundColor: "#0000001F", borderRadius: 12 }}
              />
            </View>

            <View style={{ marginTop: insets.top + 20 }}>
              <AppButton title="Update" onPress={updateProfile} />
            </View>

            <Modal visible={showCalendar} transparent animationType="slide">
              <TouchableWithoutFeedback onPress={() => setShowCalendar(false)}>
                <View style={styles.overlay}>
                  <TouchableWithoutFeedback>
                    <View style={styles.calendarContainer}>
                      <CalendarPicker
                        onDateChange={(date) => {
                          setDob(formatDate(date));
                          setShowCalendar(false);
                        }}
                        maxDate={new Date()}
                        selectedDayColor="#FF6E31"
                        selectedDayTextColor="#fff"
                        todayBackgroundColor="#FFE5D8"
                        textStyle={{
                          fontFamily: "Poppins-Regular",
                          fontSize: 10,
                        }}
                      />
                    </View>
                  </TouchableWithoutFeedback>
                </View>
              </TouchableWithoutFeedback>
            </Modal>
            <Modal visible={showGenderModal} transparent animationType="slide">
              <TouchableWithoutFeedback
                onPress={() => setShowGenderModal(false)}
              >
                <View style={styles.bottomOverlay}>
                  <TouchableWithoutFeedback>
                    <View style={styles.bottomSheet}>
                      <Text style={styles.sheetTitle}>Select Gender</Text>

                      {["Male", "Female", "Other"].map((item) => (
                        <TouchableOpacity
                          key={item}
                          style={styles.option}
                          onPress={() => {
                            setGender(item);
                            setShowGenderModal(false);
                          }}
                        >
                          <Text style={styles.optionText}>{item}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </TouchableWithoutFeedback>
                </View>
              </TouchableWithoutFeedback>
            </Modal>
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
    paddingHorizontal: 20,
  },

  profileContainer: {
    alignItems: "center",
    marginVertical: 20,
  },

  profileImage: {
    width: 99,
    height: 99,
    borderRadius: 50,
  },

  camera: {
    position: "absolute",
    bottom: 0,
    right: 80,
    padding: 6,
  },

  cameraIcon: {
    width: 28,
    height: 28,
  },

  form: {
    gap: 12,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 10,
  },

  calendarContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
  },
  icon: {
    width: 22,
    height: 22,
    tintColor: "#000000",
    resizeMode: "contain",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#4B4B4B",
    fontFamily: "Poppins-Bold",
    marginLeft: 20,
  },
  bottomOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  bottomSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },

  sheetTitle: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    marginBottom: 10,
  },

  option: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  optionText: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
  },
});
