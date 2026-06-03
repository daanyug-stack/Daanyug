import {
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import AppHeader from "../../../component/AppHeader";
import { Images } from "../../../common/images";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { GET } from "../../../services/Api";

const AboutUs = () => {
  const insets = useSafeAreaInsets();
  interface NotificationItem {
    id: string;
    type: "success" | "error" | "warning" | "info";
    title: string;
    message: string;
  created_at: string; 
  }
  const [notifications, setNotifications] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = async () => {
  try {
    setRefreshing(true);
    await getNotifications();
  } catch (error) {
    console.log("Refresh error:", error);
  } finally {
    setRefreshing(false);
  }
};
  useEffect(() => {
    getNotifications();
  }, []);

  const getNotifications = async () => {
    try {
      const res = await GET("/get-notification", {}, true);
      console.log("notifications ===>", res);

      if (res?.data?.status === 1) {
        setNotifications(res?.data?.data || []);
      }
    } catch (error) {
      console.log("notification error:", error);
    }
  };
  // const notifications: NotificationItem[] = [
  //   {
  //     id: '1',
  //     type: 'success',
  //     title: 'Success',
  //     message: 'Order placed successfully. Thank you for shopping with us.',
  //     date: 'Today, 10:30 AM',

  //   },
  //   {
  //     id: '2',
  //     type: 'error',
  //     title: 'Error',
  //     message: 'Payment for order could not be processed. Please try again.',
  //     date: 'Today, 10:30 AM',
  //   },
  //   {
  //     id: '3',
  //     type: 'warning',
  //     title: 'Warning',
  //     message: 'Order will not be delivered in this pincode.',
  //     date: 'Today, 10:30 AM',
  //   },
  //   {
  //     id: '4',
  //     type: 'info',
  //     title: 'Info',
  //     message: 'You will receive tracking link once your order ships.',
  //     date: 'Today, 10:30 AM',
  //   },
  // ];
  const getStyles = (type: string) => {
    console.log(type);

    switch (type) {
      case "success":
        return {
          bg: "#DFF5EC",
          border: "#28C76F",
          iconBg: "#28C76F",
          icon: Images.call,
        };
      case "error":
        return {
          bg: "#FDEAEA",
          border: "#EA5455",
          iconBg: "#EA5455",
          icon: Images.call,
        };
      case "warning":
        return {
          bg: "#FFF4E5",
          border: "#FF9F43",
          iconBg: "#FF9F43",
          icon: Images.call,
        };
      case "info":
        return {
          bg: "#E7EDFF",
          border: "#5A8DEE",
          iconBg: "#5A8DEE",
          icon: Images.call,
        };
      default:
        return {};
    }
  };
  const formatDateTime = (dateString: string) => {
    if (!dateString) return "";

    const date = new Date(dateString.replace(" ", "T"));

    return date.toLocaleString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const renderItem = ({ item }: { item: NotificationItem }) => {
    // const stylesType = getStyles(item.type);

    return (
      <View style={styles.card}>
        {/* LEFT BORDER */}
        <View style={styles.leftBorder} />

        {/* ICON */}
        <View style={styles.iconCircle}>
          <Image source={Images.notificationImg} style={styles.iconImage} />
        </View>

        {/* TEXT */}
        <View style={styles.textContainer}>
          {/* TITLE + TIME ROW */}
          <View style={styles.topRow}>
            <Text style={styles.title}>{item.title}</Text>
          </View>

          <Text style={styles.message} numberOfLines={2}>
            {item.message}
          </Text>
          <Text style={styles.time}>{formatDateTime(item.created_at)}</Text>
        </View>
      </View>
    );
  };
  const EmptyState = () => {
    return (
      <View style={styles.emptyContainer}>
        <Image source={Images.notificationImg} style={styles.emptyIcon} />
        <Text style={styles.emptyTitle}>No Notifications</Text>
        <Text style={styles.emptySub}>
          You don’t have any new notifications right now.
        </Text>
      </View>
    );
  };
  return (
    <SafeAreaView
      edges={["top"]}
      style={{ flex: 1, backgroundColor: "#f5e6e7", paddingTop: 10 }}
    >
      <AppHeader title="Notification" />
      {/* <ScrollView style={{paddingHorizontal:20,marginTop:insets.top +20 }}>
   </ScrollView> */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 50,
          paddingHorizontal: 20,
          marginTop: insets.top + 20,
        }}
        refreshControl={ 
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#FF7034"]}
      tintColor="#FF7034"
    />
  }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyState />}
      />
    </SafeAreaView>
  );
};

export default AboutUs;

const styles = StyleSheet.create({
  //    card: {
  //   flexDirection: 'row',
  //   borderRadius: 14,
  //   padding: 14,
  //   marginBottom: 12,
  //   alignItems: 'center',
  // },
  card: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
    alignItems: "center",
    backgroundColor: "#f2e4e7",

    // Android shadow
    elevation: 10,

    // iOS shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  leftBorder: {
    width: 4,
    height: "100%",
    borderRadius: 4,
    marginRight: 10,
  },

  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    backgroundColor: "#f0c5d0",
  },

  iconText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#222",
  },

  message: {
    fontSize: 12,
    color: "#555",
    marginTop: 2,
    fontFamily: "Poppins-Regular",
  },
  iconImage: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    tintColor: "#000",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  time: {
    fontSize: 10,
    color: "#888",
    fontFamily: "Poppins-Regular",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
  },

  emptyIcon: {
    width: 80,
    height: 80,
    marginBottom: 12,
    tintColor: "#bbb",
  },

  emptyTitle: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#333",
  },

  emptySub: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
    fontFamily: "Poppins-Regular",
  },
});
