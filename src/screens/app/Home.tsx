import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ImageBackground,
  RefreshControl,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Images } from "../../common/images";
import AppButton from "../../component/AppButton";
import { GET } from "../../services/Api";
import HomeShimmer from "../../skeleton/HomeShimmer";
import { useFocusEffect } from "@react-navigation/native";
// Banner
interface Banner {
  id: number;
  banner_title: string;
  banner_subtitle: string;
  banner_image: string;
  banner_tag: string;
  campaign_id: number;
  created_at: string;
  updated_at: string;
}

// Campaign (food & money)
interface Campaign {
  id: number;
  category_id: number;
  title: string;
  campaign_image: string;
  start_date: string | null;
  end_date: string | null;
  campaign_target: string | null;
  locations: string | null;
  descriptions: string | null;
  status: number;
  is_default: number;
  created_at: string;
  updated_at: string;
}

// Volunteer
interface Volunteer {
  volunteer_status: number;
}

// Main Data
interface CampaignData {
  volunteer: Volunteer;
  banner: Banner;
  food: Campaign;
  money: Campaign;
}

// Full API response
interface CampaignResponse {
  status: number;
  message: string;
  data: CampaignData;
}
const Home = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [campaigns, setCampaigns] = useState<CampaignData | null>(null);
  const [loading, setLoading] = useState(false);
  const [volunteerStatus, setVolunteerStatus] = useState<number>(0);
  const [profileData, setProfileData] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  console.log("camp", campaigns);

  useFocusEffect(
    useCallback(() => {
      getDefaultCampaigns();
      getProfile();
    }, [])
  );
  const onRefresh = async () => {
    try {
      setRefreshing(true);

      await Promise.all([getDefaultCampaigns(), getProfile()]);
    } catch (e) {
      console.log("Refresh error:", e);
    } finally {
      setRefreshing(false);
    }
  };
  const getProfile = async () => {
    try {
      setLoading(true);
      const res = await GET("/getProfile", {}, true);
      console.log("PROFILE RESPONSE:", res?.data);
      if (res?.data?.status === 1) {
        setProfileData(res.data.data);
      }
    } catch (err) {
      console.log("Get profile error:", err);
    } finally {
      setLoading(false);
    }
  };
  const getDefaultCampaigns = async () => {
    try {
      setLoading(true);

      const res = await GET("/get-default-campaigns", {}, true);
      if (res?.status === 200) {
        setCampaigns(res?.data?.data || []);
        setVolunteerStatus(res?.data?.data?.volunteer?.volunteer_status || 0);
      }
    } catch (error) {
      console.log("API ERROR:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleVolunteerPress = () => {
    if (volunteerStatus === 1) {
      navigation.navigate("VolunteerTaskScreen");
                  // navigation.navigate("VolunteerStatusScreen");

    } else {
      navigation.navigate("VolunteerForm");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar hidden />
      {loading ? (
        <HomeShimmer />
      ) : (
        <>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={styles.headerIconBox}
            >
              <Image source={Images.drawer} style={styles.icon} />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <Image source={Images.logo} style={styles.logo} />
              <Text style={styles.logoText}>Daanyug</Text>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate("Notification")}
              style={styles.headerIconBox}
            >
              <Image source={Images.notification} style={styles.icon} />
            </TouchableOpacity>
          </View>
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingTop: insets.top + 10,
              paddingHorizontal: 20,
              paddingBottom: 40,
              backgroundColor: "#f5e6e7",
            }}
          >
            <Text style={styles.greeting}>
              {profileData?.name
                ? `Hello ${profileData.name.split(" ")[0]} 👋`
                : "Hello 👋"}
            </Text>
            <Text style={styles.subText}>Make someone smile today</Text>

            <ImageBackground
              source={{ uri: campaigns?.banner?.banner_image }}
              style={styles.banner}
              imageStyle={{ borderRadius: 20 }}
            >
              <View style={styles.overlay}>
                <View style={styles.badgeContainer}>
                  <Image source={Images.sparkle} style={styles.badgeIcon} />
                  <Text style={styles.badgeText}>
                    {campaigns?.banner?.banner_tag}
                  </Text>
                </View>
                <Text style={styles.bannerTitle}>
                  {campaigns?.banner?.banner_title}
                </Text>

                <Text style={styles.bannerSub}>
                  {campaigns?.banner?.banner_subtitle}
                </Text>

                <AppButton
                  title="Donate Now"
                  onPress={() =>
                    navigation.navigate("Donate", {
                      campaignId: campaigns?.banner?.campaign_id,
                      category_name: campaigns?.banner?.banner_title,
                    })
                  }
                />
              </View>
            </ImageBackground>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionRow}>
              {/* Donate Food */}
              <TouchableOpacity
                style={[styles.actionCard, { backgroundColor: "#FF7A45" }]}
                onPress={() =>
                  navigation.navigate("Tabs", {
                    screen: "Donate",
                    params: {
                      campaignId: campaigns?.food?.id,
                      category_name: campaigns?.food?.title,
                    },
                  })
                }
              >
                <View
                  style={[styles.iconWrapper, { backgroundColor: "#FF9165" }]}
                >
                  <Image
                    source={Images.donatemoney}
                    style={styles.actionIcon}
                  />
                </View>

                <Text style={styles.actionText}>{campaigns?.food?.title}</Text>
              </TouchableOpacity>

              {/* Donate Money */}
              <TouchableOpacity
                style={[styles.actionCard, { backgroundColor: "#2F9E88" }]}
                onPress={() =>
                  navigation.navigate("Tabs", {
                    screen: "Donate",
                    params: {
                      campaignId: campaigns?.money?.id,
                      category_name: campaigns?.money?.title,
                    },
                  })
                }
              >
                <View
                  style={[styles.iconWrapper, { backgroundColor: "#4E9F8C" }]}
                >
                  <Image source={Images.donatefood} style={styles.actionIcon} />
                </View>

                <Text style={styles.actionText}>{campaigns?.money?.title}</Text>
              </TouchableOpacity>
            </View>
            {/* VOLUNTEER */}
            <TouchableOpacity
              // onPress={()=>navigation.navigate('VolunteerForm')}
              onPress={handleVolunteerPress}
              style={styles.volunteerCard}
            >
              <View
                style={[styles.iconWrapper, { backgroundColor: "#FAC34A" }]}
              >
                <Image source={Images.volunteer} style={styles.actionIcon} />
              </View>
              <Text style={styles.volunteerText}>Volunteer</Text>
            </TouchableOpacity>
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
};

export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 20,
    paddingHorizontal: 20,
  },

  headerIconBox: {
    height: 48,
    width: 48,
    backgroundColor: "#EDEDED",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },

  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,

    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,

    // 🔥 Android
    elevation: 2,

    // 🔥 iOS (soft shadow like figma)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  logo: {
    width: 26,
    height: 26,
  },

  logoText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
  },

  /* GREETING */
  greeting: {
    fontSize: 28,
    fontFamily: "Poppins-Bold",
    color: "#000",
    marginHorizontal: 10,
  },

  subText: {
    fontSize: 15,
    color: "#626262",
    marginBottom: 20,
    fontFamily: "Poppins-Regular",
    marginHorizontal: 10,
  },

  /* BANNER */
  banner: {
    height: 294,
    width: 314,
    borderRadius: 20,
    overflow: "hidden",
    alignSelf: "center",
    // justifyContent: 'flex-end',
  },

  // overlay: {
  //   padding: 16,
  //   backgroundColor: 'rgba(0,0,0,0.3)',
  //   borderRadius: 30,
  // },

  overlay: {
    ...StyleSheet.absoluteFill, // ✅ full cover
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.3)",

    // justifyContent: 'flex-end', // 👈 content bottom (figma style)
    borderRadius: 20, // match banner radius
  },
  badge: {
    color: "#fff",
    fontSize: 10,
    marginBottom: 6,
  },

  bannerTitle: {
    fontSize: 25,
    width: "80%",
    color: "#fff",
    fontFamily: "Poppins-Bold",
  },

  bannerSub: {
    fontSize: 15,
    color: "#FFFFFF",
    fontFamily: "Poppins-Regular",
    marginVertical: 6,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#FF6E31",
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 6,
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },

  badgeContainer: {
    flexDirection: "row",
    alignItems: "center", // ✅ center properly
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 9,
    width: "60%",
    backgroundColor: "rgba(255,255,255,0.2)", // 🔥 glass effect (better than black)
    marginTop: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)", // softer border
  },

  badgeIcon: {
    width: 14,
    height: 14,
    marginRight: 6, // ✅ spacing
  },

  badgeText: {
    fontSize: 10,
    color: "#fff",
    fontFamily: "Poppins-Medium",
  },
  sectionTitle: {
    fontSize: 22,
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 20,
    fontFamily: "Poppins-SemiBold",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  actionCard: {
    width: "48%", // ✅ responsive (better than fixed 152)
    height: 168,
    borderRadius: 16,
    padding: 16,
    gap: 20,
    // justifyContent: 'space-between', // ✅ proper spacing inside
  },

  iconWrapper: {
    height: 50,
    width: 50,
    borderRadius: 12,

    justifyContent: "center",
    alignItems: "center",
  },

  actionIcon: {
    width: 24,
    height: 24,
    tintColor: "#fff",
  },

  actionText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Poppins-Bold",
  },
  volunteerCard: {
    // marginHorizontal: 20,
    marginTop: 25,
    backgroundColor: "#F4B400",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    height: 108,
  },
  volunteerIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },

  volunteerText: {
    // fontWeight: '600',
    color: "#fff",
    marginLeft: 15,
    fontFamily: "Poppins-Bold",
    fontSize: 16,
  },
});
