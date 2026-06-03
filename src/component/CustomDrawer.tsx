import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Modal,
} from "react-native";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { Images } from "../common/images";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GET } from "../services/Api";

const { width, height } = Dimensions.get("window");

const CustomDrawer = (props: any) => {
  const { navigation } = props;
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [profileData, setProfileData] = useState<any>(null);
  useFocusEffect(
    useCallback(() => {
      getProfile();
    }, [])
  );

  const getProfile = async () => {
    try {
      const res = await GET("/getProfile", {}, true);
      console.log("drawer=====",res);
      
      if (res?.data?.status === 1) {
        setProfileData(res.data.data);
      }
    } catch (err) {
      console.log("Get profile error:", err);
    }
  };
  const drawerItems = [
    {
      section: "",
      items: [
        { label: "My Profile", icon: Images.profile, screen: "Profile" },
        {
          label: "Donation History",
          icon: Images.history,
          screen: "DonationHistory",
        },
        {
          label: "Analytics",
          icon: Images.history,
          screen: "Analytics",
        },

        {
          label: "Notification",
          icon: Images.notificationImg,
          screen: "Notification",
        },
        {
          label: "Transaction History",
          icon: Images.transation,
          screen: "Transaction",
        },
        {
          label: "Volunteer History",
          icon: Images.history,
          screen: "VolunteerHistory",
        },
        {
          label: "Support",
          icon: Images.support,
          screen: "Support",
        },
        {
          label: "About Us",
          icon: Images.about,
          screen: "AboutUs",
        },
        {
          label: "FAQ",
          icon: Images.faq,
          screen: "FAQ",
        },
        {
          label: "Terms & Privacy",
          icon: Images.secure,
          screen: "TermsPrivacy",
        },
      ],
    },
  ];

  const handleNavigation = (screen: string) => {
    switch (screen) {
      case "Profile":
        navigation.navigate("Tabs", {
          screen: "Profile",
        });
        break;
      case "DonationHistory":
        navigation.navigate("DonationHistory");
        break;
      case "Analytics":
        navigation.navigate("Analytics");
        break;
      case "FAQ":
        navigation.navigate("FAQ");
        break;
      case "Notification":
        navigation.navigate("Notification");
        break;

      case "Transaction":
        navigation.navigate("Transaction");
        break;

      case "VolunteerHistory":
        navigation.navigate("VolunteerHistory");
        break;

      case "Support":
        navigation.navigate("Support");
        break;

      case "AboutUs":
        navigation.navigate("AboutUs");
        break;

      case "TermsPrivacy":
        navigation.navigate("TermsPrivacy");
        break;

      default:
        navigation.navigate("Tabs");
        break;
    }
  };
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      console.log("✅ Token removed");

      navigation.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    } catch (error) {
      console.log("Logout error:", error);
    }
  };
  console.log("profileData?.current_rank",profileData?.current_rank);
  
  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <LinearGradient
        colors={["#FF6E31", "#f0b299"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientHeader}
      >
        <View style={styles.profileSection}>
          <View style={styles.profileRow}>
            {/* <Image
              source={Images.logo}
              style={styles.profileImage}
            /> */}
            <Image
              source={
                profileData?.profile_picture
                  ? { uri: profileData.profile_picture }
                  : Images.logo
              }
              style={styles.profileImage}
            />
            <View style={styles.profileTextContainer}>
              <Text style={styles.userName}>{profileData?.name || "User"}</Text>
              {/* <Text style={styles.userRole}>
                {profileData?.current_rank || "Donor"} Donor
              </Text> */}
              <Text style={styles.userRole}>
  {profileData?.donation_count > 0
    ? `${profileData?.current_rank || ""} Donor`
    : ""}
</Text>
            </View>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{profileData?.donation_count}</Text>
            <Text style={styles.statLabel}>Donations</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{profileData?.lives}</Text>
            <Text style={styles.statLabel}>Lives</Text>
          </View>
        </View>
      </LinearGradient>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 0 }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
      >
        {/* White Section with Items */}
        <View style={styles.whiteSection}>
          {drawerItems.map((section, index) => (
            <View key={index} style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>{section.section}</Text>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.itemRow}
                  onPress={() => handleNavigation(item.screen)}
                  activeOpacity={0.7}
                >
                  <View
                    style={{
                      backgroundColor: "#F3F4F6",
                      padding: 10,
                      borderRadius: 20,
                      marginRight: 10,
                    }}
                  >
                    <Image
                      source={item.icon}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.itemLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}

          {/* Spacer */}
          <View style={{ height: height * 0.05 }} />
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: "#4B4B4B2B",
            marginHorizontal: 20,
          }}
        />
        {/* Logout Button at Bottom */}
        <TouchableOpacity
          style={styles.logoutContainer}
          // onPress={handleLogout}
          onPress={() => setLogoutModalVisible(true)}
        >
          <Image
            source={Images.logout}
            style={styles.logoutIcon}
            resizeMode="contain"
          />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </DrawerContentScrollView>
      <Modal transparent visible={logoutModalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              Are you sure you want to logout?
            </Text>
            <Text style={[styles.modalTitle, { paddingBottom: 20 }]}>
              Confirm logout?
            </Text>

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={{ color: "#000", fontWeight: "600" }}>No</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#FF6E31" }]}
                onPress={() => {
                  setLogoutModalVisible(false);
                  handleLogout();
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "600" }}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  gradientHeader: {
    paddingHorizontal: width * 0.05,
    paddingVertical: height * 0.035,
    paddingTop: 50,
  },
  profileSection: {
    marginBottom: 10,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileImage: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: "#FFFFFF",
    marginRight: width * 0.05,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  profileTextContainer: {
    flex: 1,
    top:10
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.95,
    fontWeight: "500",
  },

  statsRow: {
    flexDirection: "row",
    // justifyContent: 'space-between',
    marginTop: 15,
  },

  statBox: {
    // flex: 1,
    backgroundColor: "#FF9870",
    borderRadius: 10,
    paddingVertical: 10,
    marginHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    height: 51,
    width: 61,
  },

  statNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },

  statLabel: {
    fontSize: 11,
    color: "#fff",
    marginTop: 2,
  },
  statDivider: {
    width: 1.5,
    height: 35,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    marginHorizontal: width * 0.03,
  },
  whiteSection: {
    backgroundColor: "#FFFFFF",
    flex: 1,
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.025,
  },
  sectionContainer: {
    marginBottom: height * 0.025,
  },
  sectionTitle: {
    color: "#83899F",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: height * 0.02,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    paddingLeft: width * 0.02,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: height * 0.014,
    paddingHorizontal: width * 0.03,
    marginVertical: height * 0.006,
    borderRadius: 10,
    marginHorizontal: width * 0.01,
  },
  icon: {
    width: width * 0.055,
    height: width * 0.055,
    // marginRight: width * 0.045,
    tintColor: "#313843",
  },
  itemLabel: {
    color: "#313843",
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
  },
  logoutContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: height * 0.016,
    paddingHorizontal: width * 0.05,
    // borderTopWidth: 1,
    // borderTopColor: '#E5E5E5',
    marginBottom: height * 0.015,
    backgroundColor: "#FFFFFF",
    alignSelf: "center",
    marginTop: 30,
  },
  logoutIcon: {
    width: width * 0.055,
    height: width * 0.055,
    marginRight: width * 0.045,
    tintColor: "#FF0000",
  },
  logoutText: {
    color: "#FF0000",
    fontSize: 14,
    fontWeight: "600",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 30,
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 20,
    color: "#000",
    textAlign: "center",
  },

  modalBtnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  modalBtn: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
  },
});
