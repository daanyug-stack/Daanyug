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
import React, { useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../../common/images";
import { GET, POST } from "../../../services/Api";
import Toast from "react-native-toast-message";

interface Task {
  // id: string;
  id: number;

  title: string;
  description: string;
  location: string;
  time: string;
  status: "urgent" | "normal";
  volunteersNeeded: number;
  volunteersJoined: number;
  isAccepted?: boolean;

  // ✅ ADD THESE (from API)
  total_assigned_volunteers: number;
  active_volunteers: number;

  task_name?: string;
  task_description?: string;
  start_time?: string;
  end_time?: string;
  priority?: string;
  people?: number;
}

const VolunteerHistory = ({ navigation ,route}: any) => {
  const [activeTab, setActiveTab] = useState("Activity");
  const [isCompleted, setIsCompleted] = useState(false);
  const [pendingTasks, setPendingTasks] = useState<any[]>([]);
  const [ongoingTasks, setOngoingTasks] = useState<any[]>([]);
  const [completedTasks, setCompletedTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
const [selectedId, setSelectedId] = useState<number | null>(null); 
const onRefresh = async () => {
  try {
    setRefreshing(true);
    await getAllTasks();
  } catch (error) {
    console.log("refresh error:", error);
  } finally {
    setRefreshing(false);
  }
};
useEffect(() => {
    getAllTasks();
  }, []);

  const getAllTasks = async () => {
    try {
      setLoading(true);

      const res = await GET("/get-all-volunteer-tasks", {}, true);

      console.log("all tasks ===>", res);

      if (res?.data?.status === 1) {
        setPendingTasks(res?.data?.data?.pending_tasks || []);
        setOngoingTasks(res?.data?.data?.ongoing_tasks || []);
        setCompletedTasks(res?.data?.data?.completed_tasks || []);
      }
    } catch (error) {
      console.log("error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentData = () => {
    if (activeTab === "Activity") return pendingTasks;
    if (activeTab === "On-going") return ongoingTasks;
    if (activeTab === "Completed") return completedTasks;
    return [];
  };
  const formatTime12 = (time24: string) => {
    if (!time24) return "";

    const [hourStr, minute] = time24.split(":");
    let hour = parseInt(hourStr, 10);

    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12;
    if (hour === 0) hour = 12;

    return `${hour}:${minute} ${ampm}`;
  };
  const formatTimeRange = (start_time?: string, end_time?: string) => {
    if (!start_time || !end_time) return "";

    return `${formatTime12(start_time)} - ${formatTime12(end_time)}`;
  };


const acceptRejectTaskApi = async (task_id: number, value: 0 | 1) => {
  try {
    setLoading(true);

    const res = await POST(
      "/get-accept-reject-task",
      {
        task_id,
        value, // 1 = accept, 0 = reject
      },
      true
    );

    console.log("accept/reject res===========>>>", res);

    if (res?.data?.status === 1) {
      getAllTasks();
    }
  } catch (error) {
    console.log("accept/reject error:", error);
  } finally {
    setLoading(false);
  }
};

const markTaskCompleted = async (taskId: number) => {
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
            setSelectedId(null); 

      getAllTasks();
    }
  } catch (error) {
    console.log("complete error:", error);
  } finally {
    setLoading(false);
  }
};





  const renderTaskItem = ({ item }: { item: Task }) => {
    const total = item.total_assigned_volunteers || 0;
    const completed = item.active_volunteers || 0;

    const progress = total > 0 ? (completed / total) * 100 : 0;
    console.log('progress',progress);
    
    return (
      <View style={styles.taskCard}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.taskTitle}
          numberOfLines={1} ellipsizeMode="tail"
          >{item.task_name}</Text>

          {/* {item.status === "urgent" && ( */}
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
          {/* )} */}
        </View>

        <Text style={styles.taskDescription}>{item.task_description}</Text>

        {/* Location + Time */}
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
              height: 130,
              borderRadius: 15,
            }}
          >
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Image
                source={Images.location}
                style={{ height: 20, width: 20, tintColor: "#000" }}
              />
              <Text
                style={{
                  color: "#6B6B6B",
                  fontSize: 12,
                  fontFamily: "Poppins-Regular",
                }}
              >
                Location
              </Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: "Poppins-SemiBold",
                color: "#313131",
                marginTop: 15,
                marginBottom: 5,
              }}
            >
              {item.location}
            </Text>
          </View>

          {/* Time */}
          <View
            style={{
              backgroundColor: "#F4F8FB",
              width: "48%",
              padding: 15,
              borderRadius: 15,
              height: 130,
            }}
          >
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Image source={Images.time} style={{ height: 20, width: 20 }} />
              <Text
                style={{
                  color: "#6B6B6B",
                  fontSize: 12,
                  fontFamily: "Poppins-Regular",
                }}
              >
                Time
              </Text>
            </View>
            <Text
              style={{
                marginTop: 15,
                marginBottom: 5,
                fontSize: 12,
                fontFamily: "Poppins-SemiBold",
                color: "#313131",
              }}
            >
              {formatTimeRange(item.start_time, item.end_time)}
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
            <Text style={styles.volunteerNeeded}>
              {item.total_assigned_volunteers - item.active_volunteers} needed
            </Text>{" "}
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

        <View style={styles.feedBadge}>
          <Image source={Images.like} style={styles.feedIcon} />
          <Text style={styles.feedText}>Feed {item.people} people</Text>
        </View>

        <View style={styles.actionRow}>
          {activeTab === "Activity" && (
  <>
    <TouchableOpacity
      style={styles.acceptBtn}
      onPress={() => acceptRejectTaskApi(item.id, 1)} 
    >
      <Image source={Images.circletick} style={styles.acceptIcon} />
      <Text style={styles.acceptText}>Accept Task</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.rejectBtn}
      onPress={() => acceptRejectTaskApi(item.id, 0)} // ❌ REJECT
    >
      <Image source={Images.crossImg} style={styles.rejectIcon} />
    </TouchableOpacity>
  </>
)}

        {activeTab === "On-going" && (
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
        style={styles.markCompletedIcon}
      />
      <Text style={styles.markCompletedText}>
        Mark as Completed
      </Text>
    </TouchableOpacity>
  </>
)}

          {activeTab === "Completed" && (
            <TouchableOpacity style={styles.completedBtn} disabled>
              <Text style={styles.completedText}>Completed</Text>
            </TouchableOpacity>
          )}
        </View> 
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2A9179" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        
      >
        {/* Header */}
        <LinearGradient
          colors={["#FF6E31", "#f2975c"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <TouchableOpacity 
     onPress={() => {
  if (route?.params?.fromVolunteerTask) {
    navigation.goBack();
  } else {
    navigation.navigate('Home');
  }
}}
 
            // onPress={() => navigation.goBack()}
              >
              <Image
                source={Images.back}
                style={{ tintColor: "#fff", height: 20, width: 20 }}
              />
            </TouchableOpacity>
            <View>
              <View style={styles.headerBadge}>
                <Image
                  source={Images.sparkle}
                  style={{ height: 18, width: 18, tintColor: "#fff" }}
                  resizeMode="contain"
                />
                <Text style={styles.headerBadgeText}>Make a Direct Impact</Text>
              </View>
              <Text style={styles.headerTitle}>Volunteer Task History</Text>
            </View>
          </View>
        </LinearGradient>
        <View style={styles.statsCard}>
          <View style={styles.tabContainer}>
            {["Activity", "On-going", "Completed"].map((tab) => {
              const isActive = activeTab === tab;
              if (isActive) {
                return (
                  <LinearGradient
                    key={tab}
                    colors={["#FF6E31", "#f2975c"]} // gradient like your header
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.activeTab}
                  >
                    <TouchableOpacity
                      style={styles.tab}
                      onPress={() => setActiveTab(tab)}
                    >
                      <Text style={styles.activeTabText}>{tab}</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                );
              }
              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tab, isActive && styles.activeTab]}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text
                    style={[styles.tabText, isActive && styles.activeTabText]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <FlatList
          // data={tasksData}
          data={getCurrentData()}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 50 }}>
                  <Image source={Images.transaction} style={styles.emptyImage} />
              
              <Text>No tasks available</Text>
            </View>
          }
            refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#FF6E31"]}
      tintColor="#FF6E31"
    />
  }
        />

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

export default VolunteerHistory;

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
    marginHorizontal: 10,
    flexDirection: "row",
    gap: 15,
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
    fontSize: 24,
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

  statsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    marginHorizontal: 20,
    marginTop: -50,
  },
  tabContainer: {
    flexDirection: "row",
    borderRadius: 16,
    padding: 4,
  },

  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  activeTab: {
    flex: 1,
    borderRadius: 12,
  },

  tabText: {
    color: "#000",
    fontSize: 13,
    fontFamily: "Poppins-Medium",
  },

  activeTabText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
  },

  taskCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 25,
    marginBottom: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    marginTop: 30,
    marginHorizontal: 20,
  },

  taskHeaderRow: {
    marginBottom: 10,
  },

  taskTitle: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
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
    backgroundColor: "#E6F4EF",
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
    backgroundColor: "#88BC4F",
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
    width: 13,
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
    tintColor: "#000",
  },
  markCompletedBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#5B9FD9",
    height: 48,
    borderRadius: 12,
    gap: 8,
  },

  markCompletedIcon: {
    height: 16,
    width: 16,
    tintColor: "#FFFFFF",
  },

  markCompletedText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
  },

  completedBtn: {
    flex: 1,
    backgroundColor: "#7DB443",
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
  emptyImage: {
  width: 150,
  height: 150,
  resizeMode: "contain",
  marginBottom: 20,
  opacity: 0.8,
},
});
