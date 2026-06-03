import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Images } from "../../common/images";
import AppButton from "../../component/AppButton";
import { GET } from "../../services/Api";
import { useFocusEffect } from "@react-navigation/native";
import ProfileSkeleton from "../../skeleton/ProfileSkeleton";

const ProfileManagement = ({ navigation }: any) => {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();
  useFocusEffect(
    useCallback(() => {
      getProfile();
    }, [])
  );
  const getProfile = async () => {
    try {
      setLoading(true);
      const res = await GET("/getProfile", {}, true);
      console.log("PROFILE RESPONSE:========", res);
      if (res?.data?.status === 1) {
        setProfileData(res.data.data);
      }
    } catch (err) { 
      console.log("Get profile error:", err);
    } finally {
      setLoading(false);
    }
  };
  console.log("profileData=========",profileData);
  
  return (
    <SafeAreaView style={styles.container}>
        {loading ? (
      <ProfileSkeleton />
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
        <TouchableOpacity style={{}} onPress={()=>navigation.goBack()}>
        <Image source={Images.back} style={styles.icon} />
        </TouchableOpacity>
        <Text style={styles.title}>Profile Management</Text>
      </View>
      <View style={styles.profileContainer}>
       <Image
  source={
    profileData?.profile_picture
      ? { uri: profileData.profile_picture }
      : Images.user
  }
  style={styles.profileImage}
/>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>
          Name : <Text style={styles.value}>{profileData?.name || "N/A"}</Text>
        </Text>
        <Text style={styles.label}>
          Email ID :{" "}
          <Text style={styles.value}>{profileData?.email || "N/A"}</Text>
        </Text>
        <Text style={styles.label}>
          Phone Number :
          <Text style={styles.label}>
            <Text style={styles.value}>
              {" "}
              +91 {profileData?.mobile || "N/A"}
            </Text>
          </Text>
        </Text>
        <Text style={styles.label}>
          DOB : <Text style={styles.value}>{profileData?.dob || "N/A"}</Text>
        </Text>
        <Text style={styles.label}>
          Gender :{" "}
          <Text style={styles.value}>{profileData?.gender || "N/A"}</Text>
        </Text>
        <Text style={styles.label}>
          Volunteer :{" "}
          <Text style={styles.value}>
            {profileData?.volunteer === 1 ? "Yes" : "No"}
          </Text>
        </Text>
      </View>

      <View style={{ marginTop: insets.top + 30 }}>
        <AppButton
          title="Edit Profile"
          onPress={() => navigation.navigate("EditProfile")}
        />
      </View>
      </>
    )}
    </SafeAreaView>
  );
};

export default ProfileManagement;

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

  infoBox: {
    borderWidth: 1,
    borderColor: "#FF6E31",
    borderRadius: 12,
    padding: 20,
  },

  label: {
    fontSize: 13,
    marginBottom: 8,
    color: "#000000",
    padding: 5,
        fontFamily: "Poppins-Refular",

  },

  value: {
    fontSize:12,
    fontFamily: "Poppins-Refular",
        color: "#000000",

  },

  button: {
    marginTop: 20,
    backgroundColor: "#FF6E31",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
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
});
