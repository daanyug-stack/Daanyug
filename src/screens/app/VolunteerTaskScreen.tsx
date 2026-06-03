import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  RefreshControl,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../common/images";
import { GET, POST } from "../../services/Api";
import Toast from "react-native-toast-message";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppButton from "../../component/AppButton";

interface Task {
  id: number;
  title: string;
  description: string;
  location: string;
  time: string;
  status: "urgent" | "normal";
  volunteersNeeded: number;
  volunteersJoined: number;
  isAccepted?: boolean;

  total_assigned_volunteers: number;
  active_volunteers: number;

  task_name?: string;
  task_description?: string;
  start_time?: string;
  end_time?: string;
  priority?: string;
  people?: number;
  volunteer_status?: number;
}
const VolunteerTaskScreen = ({ navigation }: any) => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [tasksData, setTasksData] = useState<any[]>([]);
  const [volunteerStatus, setVolunteerStatus] = useState<number | null>(null);
  const insets = useSafeAreaInsets();
const [selectedId, setSelectedId] = useState<number | null>(null);
const [refreshing, setRefreshing] = useState(false);

const onRefresh = async () => {
  try {
    setRefreshing(true);

    await getVolunteerDashboard();
  } catch (error) {
    console.log("refresh error", error);
  } finally {
    setRefreshing(false);
  }
};
  useFocusEffect(
    useCallback(() => {
      getVolunteerDashboard();
    }, [])
  );

  const markTaskCompleted = async (taskId: number) => {
    console.log("taskId============",taskId);
    
  if (selectedId !== taskId) {
    Toast.show({
      type: "error",
      text1: "Please tick checkbox first",
    });
    return;
  }

  try {
    setLoading(true);

    const res = await POST(
      "/get-volunteer-task-completed",
      { task_id: taskId },
      true
    );

    console.log("complete task ===>", res);

    if (res?.data?.status === 1) {
      Toast.show({
        type: "success",
        text1: "Task Completed Successfully",
      });

      setSelectedId(null);

      getVolunteerDashboard();
    }
  } catch (error) {
    console.log("complete error:", error);
  } finally {
    setLoading(false);
  }
};
  const getVolunteerDashboard = async () => {
    try {
      setLoading(true);

      const res = await GET("/get-volunteer-dashboard", {}, true);
      console.log("volunteerdashboard----++++-------", res);

      if (res?.data?.status === 1) {
        setTasksData(res?.data?.data?.tasks);
        setDashboardData(res?.data?.data?.dashboard);
        setVolunteerStatus(res?.data?.data?.volunteer_status);
      }
    } catch (error) {
      console.log("dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };
  const acceptRejectTaskApi = async (task_id: number, value: 0 | 1) => {
    try {
      const res = await POST(
        "/get-accept-reject-task",
        {
          task_id,
          value, // 1 = accept, 0 = reject
        },
        true
      );
      console.log("res", res);

      return res;
    } catch (error) {
      console.log("accept/reject error:", error);
    }
  };

  const handleAcceptReject = async (task_id: number, value: 0 | 1) => {
    try {
      const res = await acceptRejectTaskApi(task_id, value);

      if (res?.data?.status === 1) {
        console.log(res?.data?.message);
        const msg =
          value === 1
            ? "Task Accepted Successfully"
            : "Task Rejected Successfully";

        Toast.show({
          type: "success",
          text1: msg,
        });
        setTasksData((prev) =>
          prev.map((item) =>
            item.id === task_id ? { ...item, isAccepted: value === 1 } : item
          )
        );
      }
    } catch (error) {
      console.log(error);
    }
  };
  const renderStatCard = (
    icon: string,
    value: number,
    label: string,
    colors: string[]
  ) => (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.statCard}
    >
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </LinearGradient>
  );
  const formatTime12 = (time24: string) => {
    if (!time24) return "";

    const [hourStr, minute] = time24.split(":");
    let hour = parseInt(hourStr, 10);

    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12;
    if (hour === 0) hour = 12;

    return `${hour}:${minute} ${ampm}`;
  };

  // const formatTimeRange = (start_time: string, end_time: string) => {
  //   return `${formatTime12(start_time)} - ${formatTime12(end_time)}`;
  // };
  const formatTimeRange = (start_time?: string, end_time?: string) => {
    if (!start_time || !end_time) return "";

    return `${formatTime12(start_time)} - ${formatTime12(end_time)}`;
  };
  const renderTaskItem = ({ item }: { item: Task }) => {
    // if (item.volunteer_status === null) return null;
    const total = item.total_assigned_volunteers || 0;
    const completed = item.active_volunteers || 0;

    const progress = total > 0 ? (completed / total) * 100 : 0;
    console.log("total",total);
        console.log("completed",completed);
    console.log("progress",progress);

    return (
      <View style={styles.taskCard}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.taskTitle}
             numberOfLines={1} ellipsizeMode="tail"
          >{item.task_name}</Text>

          <View
            style={{
              backgroundColor: "#FEF2F2",
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 15,
              borderRadius: 10,
              paddingVertical: 5,
              gap: 5,
                position:'absolute',
              right:-10
            }}
          >
            <View
              style={{
                backgroundColor: "#FFAFB3",
                height: 10,
                width: 10,
                borderRadius: 20,
              }}
            />
            <Text
              style={{
                fontSize: 10,
                color: "#EC343D",
                fontFamily: "Poppins-SemiBold",
              }}
            >
              {item.priority}
            </Text>
          </View>
        </View>

        <Text style={styles.taskDescription}>{item.task_description}</Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            marginTop: 19,
          }}
        >
          {/* Location */}
          <View
            style={{
              backgroundColor: "#F4F8FB",
              width: "48%",
              padding: 15,
              borderRadius: 15,
              paddingTop: 20,
            }}
          >
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Image
                source={Images.location}
                style={{ height: 20, width: 20, tintColor: "#000000" }}
              />
              <Text style={{ color: "#6B6B6B" }}>Location</Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: "Poppins-SemiBold",
                marginTop: 15,
                marginLeft: 10,
              }}
            >
              {item.location}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#F4F8FB",
              width: "48%",
              padding: 15,
              borderRadius: 15,
              paddingTop: 20,
            }}
          >
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Image
                source={Images.time}
                style={{ height: 20, width: 20, tintColor: "#000000" }}
              />
              <Text style={{ color: "#6B6B6B" }}>Time</Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: "Poppins-SemiBold",
                color: "#000000",
                marginTop: 15,
                marginLeft: 10,
              }}
            >
              {formatTimeRange(item.start_time, item.end_time)}{" "}
            </Text>
          </View>
        </View>

        {/* Volunteer Card */}
        <View style={styles.volunteerCard}>
          <View style={styles.volunteerTop}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              <Image source={Images.donor} style={{ width: 15, height: 15 }} />
              <Text style={styles.volunteerText}>
                {item.active_volunteers}/{item.total_assigned_volunteers}{" "}
                volunteers
              </Text>
            </View>
            {/* <Text style={styles.volunteerNeeded}>
           { {item.volunteersNeeded - item.volunteersJoined}} needed
          </Text> */}
            <Text style={styles.volunteerNeeded}>
              {item.total_assigned_volunteers - item.active_volunteers} needed
            </Text>
          </View>
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressFillnew,
                {
                  width: `${progress}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* Feed Badge */}
        <View style={styles.feedBadge}>
          <Image source={Images.like} style={styles.feedIcon} />
          <Text style={styles.feedText}>Feed {item.people} people</Text>
        </View>

        <View style={styles.actionRow}>
          {/* ✅ Pending */}
          {item.volunteer_status === 0 && (
            <>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => handleAcceptReject(item.id, 1)}
              >
                <Image source={Images.circletick} style={styles.acceptIcon} />
                <Text style={styles.acceptText}>Accept Task</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => handleAcceptReject(item.id, 0)}
              >
                <Image source={Images.crossImg} style={styles.rejectIcon} />
              </TouchableOpacity>
            </>
          )}

          {/* ✅ Accepted */}
          {/* {item.volunteer_status === 2 && (
            <TouchableOpacity
              style={styles.acceptBtn}
              // onPress={() => markTaskCompleted(item.id)}
            >
              <Text style={styles.acceptText}>Mark as Completed</Text>
            </TouchableOpacity>
          )} */}
{item.volunteer_status === 2 && (
  <>
    <TouchableOpacity
      onPress={() =>
        setSelectedId(selectedId === item.id ? null : item.id)
      }
      style={{
        width: 30,
        height: 30,
        marginLeft: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#DBDBDB",
        backgroundColor: selectedId === item.id ? "#FF6E31" : "#fff",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
      }}
    >
      {selectedId === item.id && (
        <Image
          source={Images.tick}
          style={{ height: 12, width: 12, tintColor: "#fff" }}
        />
      )}
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.acceptBtn}
      onPress={() => markTaskCompleted(item.id)}
    >
      <Image
        source={Images.circletick}
        style={styles.acceptIcon}
      />
      <Text style={styles.acceptText}>
        Mark as Completed
      </Text>
    </TouchableOpacity>
  </>
)} 
          {/* ✅ Completed */}
          {item.volunteer_status === 3 && (
            <TouchableOpacity style={styles.completedBtn} disabled>
              <Text style={styles.completedText}>Completed</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };
  if (volunteerStatus === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <View style={styles.card}>
          <Image source={Images.time} style={styles.icon} />

          <Text style={styles.title}>Application Under Review</Text>

          <Text style={styles.desc}>
            Your volunteer request has been submitted successfully. Our team
            will review your application and get back to you soon.
          </Text>
          <AppButton
            title={"Go Back TO Home"}
            onPress={() => navigation.navigate("Home")}
          />
        </View>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2A9179" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
         refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#2A9179"]}
      tintColor={"#2A9179"}
      progressViewOffset={120}
    />
  }
      > 
        {/* Header */}
        <LinearGradient
          colors={["#2A9179", "#1F6B5A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* <View style={styles.headerContent}> */}

          <View style={styles.headerBadge}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ position: "absolute", left: 5, top: 10, zIndex: 1 }}
            >
              <Image
                source={Images.back}
                style={{ tintColor: "#fff", height: 20, width: 20, bottom: 10 }}
              />
            </TouchableOpacity>
            <Image
              source={Images.sparkle}
              style={{
                height: 18,
                width: 18,
                tintColor: "#fff",
                marginLeft: insets.left + 40,
              }}
              resizeMode="contain"
            />
            <Text style={styles.headerBadgeText}>Make a Direct Impact</Text>
          </View>
          <Text style={[styles.headerTitle, { marginLeft: insets.left + 40 }]}>
            Volunteer Task
          </Text>
          <Text
            style={[styles.headerDescription, { marginLeft: insets.left + 40 }]}
          >
            Help those in need near you
          </Text>
          {/* </View> */}
        </LinearGradient>

        {/* <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      > */}
        {/* Overlapping Your Volunteer Stats Card */}

        <View style={styles.statsCardWrapper}>
          <View style={styles.statsCard}>
            <View style={styles.statsCardHeader}>
              <Image
                source={Images.taskIcon}
                style={{ height: 23, width: 23 }}
              />
              <Text style={styles.statsCardTitle}>Your Volunteer Stats</Text>
            </View>

            <View style={styles.statsContainer}>
              {renderStatCard("❤️", dashboardData?.meals, "Meals", [
                "#FFE8DC",
                "#FFF6F0",
              ])}

              {renderStatCard("🎁", dashboardData?.items, "Items", [
                "#E4EEFF",
                "#E4EEFF",
              ])}

              {renderStatCard("😊", dashboardData?.lives, "Lives", [
                "#F1E8F7",
                "#F1E8F7",
              ])}
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.contentPadding}>
          {/* Recent Activity Section */}
          <View style={styles.activitySection}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityTitle}>Recent Activity</Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("VolunteerHistory", {
                    fromVolunteerTask: true,
                  })
                }

                // onPress={()=>navigation.navigate('VolunteerHistory')}
                //               onPress={()=>navigation.navigate('Home', {
                //   screen: 'VolunteerHistory',
                // })}
              >
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={tasksData}
              renderItem={renderTaskItem}
              keyExtractor={(item) => item.id.toString()}
              ListEmptyComponent={
                <View style={{ alignItems: "center", marginTop: 50 }}>
                  <Text>No tasks available</Text>
                </View>
              }
            />
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

export default VolunteerTaskScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
  },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 80,
  },

  headerContent: {
    // marginHorizontal: 10,
  },
  headerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  headerBadgeText: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "Poppins-Medium",
  },

  headerTitle: {
    fontSize: 28,
    color: "#fff",
    fontFamily: "Poppins-Bold",
    marginBottom: 4,
  },

  headerDescription: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.85)",
    fontFamily: "Poppins-Regular",
  },

  // ScrollView
  scrollView: {
    flex: 1,
    marginTop: -60,
  },

  // Stats Card (Overlapping)
  statsCardWrapper: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },

  statsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    marginTop: -50, // 🔥 overlap effect
    // marginHorizontal: 20,
    // backgroundColor: '#fff',
    // borderRadius: 20,
    // padding: 20,
  },

  statsCardHeader: {
    flexDirection: "row",
    // justifyContent: 'space-between',
    alignItems: "center",
    marginBottom: 16,
    gap: 10,
  },

  statsCardTitle: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
  },

  statsCardIcon: {
    fontSize: 18,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 12,
    width: 82,
    height: 142,
  },

  statValue: {
    fontSize: 18,
    fontFamily: "Poppins-Regular",
    color: "#000000",
    marginBottom: 2,
  },

  statLabel: {
    fontSize: 15,
    fontFamily: "Poppins-Regular",
    color: "#686868",
    opacity: 0.9,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },

  contentPadding: {
    paddingHorizontal: 20,
  },

  // Activity Section
  activitySection: {
    marginTop: 8,
  },

  activityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  activityTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#000000",
  },

  viewAllText: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    color: "#000000",
  },
  completedBtn: {
    flex: 1,
    backgroundColor: "#c5d6c9",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.8,
  },

  completedText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
  },
  tasksList: {
    gap: 12,
  },

  taskCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 25,
    marginBottom: 4,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },

  taskHeaderRow: {
    marginBottom: 10,
  },

  taskTitle: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#000000",
    marginBottom: 3,
        paddingRight:80,

  },

  urgentBadge: {
    fontSize: 10,
    fontFamily: "Poppins-Medium",
    color: "#DC3C50",
  },

  taskDescription: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#000000",
    lineHeight: 16,
    // marginBottom: 10,
    marginTop: 20,
  },

  taskDetails: {
    gap: 6,
    marginBottom: 12,
  },

  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  detailIcon: {
    fontSize: 12,
  },

  detailText: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#666",
  },

  // Volunteers Section
  volunteersSection: {
    marginBottom: 10,
  },

  volunteersInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  volunteersLabel: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
  },

  volunteersCount: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
    color: "#999",
  },

  progressBar: {
    height: 5,
    backgroundColor: "#E8E8E8",
    borderRadius: 2.5,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#2A9179",
    borderRadius: 2.5,
  },

  // Buttons
  acceptButton: {
    borderRadius: 6,
    overflow: "hidden",
  },

  buttonGradient: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  acceptButtonText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },

  acceptedButton: {
    backgroundColor: "#2A9179",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignItems: "center",
  },

  acceptedButtonText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },
  volunteerCard: {
    backgroundColor: "#E6F4EF", // light green bg like figma
    borderRadius: 12,
    padding: 12,
    marginTop: 15,
  },

  volunteerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  volunteerText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#2E5E4E",
  },

  volunteerNeeded: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#6B6B6B",
  },

  progressBarBg: {
    height: 6,
    backgroundColor: "#D6EAE3",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFillnew: {
    height: "100%",
    backgroundColor: "#88BC4F", // green fill
    borderRadius: 10,
  },
  feedBadge: {
    backgroundColor: "#FFF7ED",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 15,
    gap: 6,
  },

  feedIcon: {
    height: 12,
    width: 14,
    tintColor: "#FF7237",
  },

  feedText: {
    fontSize: 11,
    color: "#FF7237",
    fontFamily: "Poppins-Medium",
  },

  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
  },

  acceptBtn: {
    flex: 1, // replaces 80%
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7DB443",
    height: 48,
    borderRadius: 12,
    gap: 8,
  },

  acceptIcon: {
    height: 16,
    width: 16,
    tintColor: "#fff",
  },

  acceptText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
  },

  rejectBtn: {
    width: 48,
    height: 48,
    marginLeft: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DBDBDB",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  rejectIcon: {
    height: 16,
    width: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    marginHorizontal: 20,
  },
  icon: {
    width: 60,
    height: 60,
    tintColor: "#FF6E31",
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: "#333",
    marginBottom: 10,
  },
  desc: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
});
