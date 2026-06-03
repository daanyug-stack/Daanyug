import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../../common/images";
import { GET } from "../../../services/Api";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Analytics = ({ navigation }: any) => {
  const [rankStats, setRankStats] = useState<any>(null);
  const insets = useSafeAreaInsets();

  const [profileData, setProfileData] = useState<any>(null);
  useFocusEffect(
    useCallback(() => {
          getUserRankStats();
      getProfile();
    }, [])
  );

  const getProfile = async () => {
    try {
      const res = await GET("/getProfile", {}, true);
      console.log("jgjgfjs",res);
      
      if (res?.data?.status === 1) {
        setProfileData(res.data.data);
      }
    } catch (err) {
      console.log("Get profile error:", err);
    }
  };
  const getUserRankStats = async () => {
    try {
      const res = await GET("/get-user-rank-stats", {}, true);
      console.log("rank stats ===>", res);

      if (res?.data?.status === 1) {
        setRankStats(res.data.data);
      }
    } catch (error) {
      console.log("rank stats error:", error);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const current = rankStats?.total_donated_amount || 0;
  const start = rankStats?.current_rank?.start_price || 0;
  const end = rankStats?.current_rank?.end_price || 1;

  const progressPercent = ((current - start) / (end - start)) * 100;
  const hasNextRank =
    rankStats?.next_rank && rankStats?.remaining_to_next_rank !== null;
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6E31" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* HEADER */}
        <LinearGradient
          colors={["#FF6E31", "#f2975c"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          
          {/* Profile Row */}
          {/* <View style={styles.profileRow}>
            <View style={styles.avatarBox}>
              <Text style={styles.avatarText}>{profileData?.name ? profileData.name.charAt(0).toUpperCase() : ''}
</Text>
            </View>

            <View>
              <Text style={styles.userName}>{profileData?.name}</Text>
              <Text style={styles.userEmail}>{profileData?.email}</Text>
            </View>
          </View> */}
{/* Profile Row OR Update Button */}

 <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Image
              source={Images.back}
              style={{ tintColor: "#fff", height: 20, width: 20 }}
            />
          </TouchableOpacity>
{profileData?.name || profileData?.email ? (
  <View style={styles.profileRow}>
    <View style={styles.avatarBox}>
      <Text style={styles.avatarText}>
        {profileData?.name
          ? profileData.name.charAt(0).toUpperCase()
          : ""}
      </Text>
    </View>

    <View>
      <Text style={styles.userName}>{profileData?.name}</Text>
      <Text style={styles.userEmail}>{profileData?.email}</Text>
    </View>
  </View>
) : (
  <TouchableOpacity
    style={styles.updateBtn}
    onPress={() => navigation.navigate("EditProfile")}
  >
    <Text style={styles.updateText}>Update Profile</Text>
  </TouchableOpacity>
)} 
          {/* Donor Badge (Centered like Figma) */}
        
        {/* {(profileData?.name || profileData?.email) &&
  rankStats?.current_rank?.name && (
    <View style={[styles.donorBadge,{marginLeft:insets.left+100}]}>
      <Image
        source={Images.taskIcon}
        style={{ height: 15, width: 15, tintColor: "#fff" }}
      />
      <Text style={styles.donorText}>
        {rankStats.current_rank.name} Donor
      </Text>
    </View>
)} */}
{(profileData?.name || profileData?.email) &&
 (rankStats?.current_rank?.name) &&
 (rankStats?.total_donated_amount || 0) > 0 && (
  <View style={[styles.donorBadge, { marginLeft: insets.left + 100 }]}>
    <Image
      source={Images.taskIcon}
      style={{ height: 15, width: 15, tintColor: "#fff" }}
    />
    <Text style={styles.donorText}>
      {rankStats.current_rank.name} Donor
    </Text>
  </View>
)}
        </LinearGradient>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.innerCard}>
            {/* Top Row */}
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.scoreLabel}>Impact Score</Text>
                <Text style={styles.scoreValue}>
                  ₹{rankStats?.total_donated_amount || 0}
                </Text>{" "}
              </View>

              <LinearGradient
                colors={["#FF6E31", "#f2975c"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.trendBox}
              >
                <Image
                  source={Images.trendup}
                  style={{ height: 30, width: 30 }}
                />
              </LinearGradient>
            </View>

            {/* Progress Bar */}
            {hasNextRank ? (
              <View style={{ marginTop: 20 }}>
                {/* Progress Row */}
                <View style={styles.progressTopRow}>
                  <View style={styles.progressBg}>
                    {/* <View style={styles.progressFill} /> */}
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${progressPercent}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressPercent}>
                    {Math.round(progressPercent)}%
                  </Text>
                  {/* <Text style={styles.progressPercent}>75%</Text> */}
                </View>

                {/* Bottom Text */}
                <Text style={styles.progressText}>
                  {/* 153 points to reach Platinum Donor */}
                  {/* <Text style={styles.progressText}>
                    ₹{rankStats?.remaining_to_next_rank} to reach{" "}
                    {rankStats?.next_rank?.name}
                  </Text>{" "} */}
                  {(rankStats?.total_donated_amount || 0) > 0 ? (
  <Text style={styles.progressText}>
    ₹{rankStats?.remaining_to_next_rank} to reach{" "}
    {rankStats?.next_rank?.name}
  </Text>
) : (
  <Text style={styles.progressText}>
    No donations yet
  </Text>
)}
                </Text>
              </View>
            ) : (
              <Text
                style={{
                  textAlign: "center",
                  fontSize: 14,
                  color: "#000000",
                  fontFamily: "Poppins-Medium",
                  marginTop: 15,
                }}
              >
                🏆 You reached highest rank
              </Text>
            )}
          </View>

          {/* Bottom Cards */}
          <View style={styles.bottomRow}>
            <View style={styles.smallCard}>
              <Image source={Images.like} style={styles.smallIcon} />
              <View>
                <Text style={styles.smallNumber}>
                  {" "}
                  {rankStats?.total_people_food || 0}
                </Text>
                <Text style={styles.smallLabel}>Meals</Text>
              </View>
            </View>

            <View style={[styles.smallCard, { backgroundColor: "#F3ECFF" }]}>
              <Image source={Images.like} style={styles.smallIcon} />
              <View>
                <Text style={styles.smallNumber}>
                  {" "}
                  {rankStats?.total_people_impacted || 0}
                </Text>
                <Text style={styles.smallLabel}>Lives</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ padding: 26 }}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            {rankStats?.all_rank_list?.map((item: any) => {
              const isCurrent =
                item.rank_name === rankStats?.current_rank?.name;

              const isUnlocked =
                (rankStats?.total_donated_amount || 0) >= item.start_price;
              const getRankColor = (name: string) => {
                if (name === "Platinum") return "#77a17f";
                if (name === "Silver") return "#dfd3e3";
                if (name === "Gold") return "#f2e6bd";
                return "#999";
              };
              const getRankColorImg = (name: string) => {
                const rank = name?.toLowerCase().trim();

                if (rank === "platinum") return;
                if (rank === "silver") return "#fff";
                if (rank === "gold") return "#D4AF37";

                return "#999";
              };
              return (
                <View
                  key={item.id}
                  style={[
                    styles.goldCard,
                    {
                      backgroundColor: getRankColor(item.rank_name),
                    },
                  ]}
                >
                  <Image
                    source={Images.Platinum}
                    style={[
                      styles.goldIcon,
                      // { tintColor: isUnlocked ? "#fff" : "#999" },
                      { tintColor: getRankColorImg(item.rank_name) },
                    ]}
                  />

                  <Text style={styles.goldText}>{item.rank_name} Help</Text>
                </View>
              );
            })}
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: 25,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("DonationHistory")}
          >
            <Text
              style={{
                fontSize: 16,
                color: "#FF7237",
                fontFamily: "Poppins-SemiBold",
              }}
            >
              View All
            </Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={rankStats?.latest_donations || []}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 25, paddingTop: 10 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Left Icon */}
              <View style={styles.imageBg}>
                <Image source={Images.like} style={styles.image} />
              </View>

              {/* Middle Content */}
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={styles.title}>{item.donation_type}</Text>
                  <Text style={styles.amount}>₹{item.amount}</Text>
                </View>
                <Text style={styles.date}>
                  {formatDate(item.donation_date)}
                </Text>

                {/* Row: Delivered + People */}
                <View style={styles.rowBetween}>
                  <View style={styles.deliveredBadge}>
                    <Text style={styles.deliveredText}>
                      {item.payment_status === 1 ? "Completed" : "Pending"}
                    </Text>
                  </View>

                  <Text style={styles.peopleText}>
                    Fed {item.people} people
                  </Text>
                </View>
              </View>

              {/* Right Amount */}
            </View>
          )}
        />
      </ScrollView>
    </View>
  );
};

export default Analytics;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
  },

  // HEADER
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 110, // extra space for floating badge
    position: "relative",
    flexDirection:"row"
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },

  avatarBox: {
    height: 55,
    width: 55,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    bottom:10,
    marginLeft:5
  },

  avatarText: {
    fontSize: 22,
    color: "#FF6B2C",
    fontFamily: "Poppins-Bold",
  },

  userName: {
    fontSize: 24,
    color: "#fff",
    fontFamily: "Poppins-Bold",
  },

  userEmail: {
    fontSize: 14,
    color: "#fff",
    fontFamily: "Poppins-Medium",
    marginTop: 4,
  },

  // DONOR BADGE (MAIN FIX)
  donorBadge: {
    position: "absolute",
    top: 135, // adjust if needed
    alignSelf: "center",
marginTop:10,
    backgroundColor: "rgba(255,255,255,0.25)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
  },

  donorIcon: {
    fontSize: 13,
  },

  donorText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },

  // CARD
  statsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    marginHorizontal: 20,
    marginTop: -50,
  },
  scoreLabel: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#000000",
    marginBottom: 4,
  },

  scoreValue: {
    fontSize: 18,
    fontFamily: "Poppins-Regular",
    color: "#000000",
  },
  innerCard: {
    borderRadius: 16,
    borderColor: "#FF7237",
    borderWidth: 1,
    padding: 26,
    backgroundColor: "#FFE8DC",
  },

  trendBox: {
    height: 60,
    width: 60,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  progressTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  progressBg: {
    flex: 1, // IMPORTANT (takes full width)
    height: 6,
    backgroundColor: "#E5E5E5",
    borderRadius: 10,
    overflow: "hidden",
    marginRight: 10, // space before 75%
  },

  progressFill: {
    width: "75%",
    height: "100%",
    backgroundColor: "#FF6E31",
    borderRadius: 10,
  },

  progressPercent: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#000",
  },

  progressText: {
    fontSize: 12,
    color: "#000000",
    fontFamily: "Poppins-Regular",
    marginTop: 8,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  smallCard: {
    width: "48%",
    backgroundColor: "#FFF1EA",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },

  smallIcon: {
    height: 22,
    width: 25,
    marginBottom: 6,
    tintColor: "#FF6E31",
  },

  smallNumber: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    color: "#000",
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
    marginBottom: 12,
  },

  smallLabel: {
    fontSize: 12,
    color: "#6B6B6B",
    fontFamily: "Poppins-Regular",
  },
  goldCard: {
    height: 84,
    width: 84,
    backgroundColor: "#D9AF3D",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },

  goldIcon: {
    height: 28,
    width: 28,
    tintColor: "#fff",
  },

  goldText: {
    fontSize: 8,
    color: "#fff",
    fontFamily: "Poppins-SemiBold",
    textAlign: "center",
  },

  subText: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    alignItems: "center",
    elevation: 2,
  },

  imageBg: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#FFF2E9",
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 26,
    height: 24,
    tintColor: "#FF6E31",
  },

  title: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#000",
  },

  date: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
    fontFamily: "Poppins-Regular",
  },

  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    justifyContent: "space-between",
  },

  deliveredBadge: {
    backgroundColor: "#E6F4EA",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
  },

  deliveredText: {
    color: "#34A853",
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
  },

  peopleText: {
    fontSize: 12,
    color: "#6B6B6B",
    fontFamily: "Poppins-Regular",
  },

  amount: {
    fontSize: 14,
    fontFamily: "Poppins-Bold",
    color: "#000",
  },
  updateBtn: {
  backgroundColor: "#fff",
  paddingVertical: 10,
  paddingHorizontal: 16,
  borderRadius: 10,
  alignSelf: "flex-start",
},

updateText: {
  color: "#FF6E31",
  fontSize: 14,
  fontFamily: "Poppins-SemiBold",
},
  backButton: {
    // marginBottom: 16,
    padding: 8,
  },

});
