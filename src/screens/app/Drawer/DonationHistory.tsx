import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import CalendarPicker from "react-native-calendar-picker";

import AppHeader from "../../../component/AppHeader";
import { Images } from "../../../common/images";
import { POST } from "../../../services/Api";
import Toast from "react-native-toast-message";

interface DonationItem {
  id: number;
  donation_id: string;
  user_id: string;
  campaign_id: number | null;
  campaign_name: string | null;
  amount: string;
  type: "direct" | "campaign";
  payment_status: number;
  payment_status_text: string;
  transaction_id: string;
  donation_date: string;
}
const DonationHistory = () => {
  const insets = useSafeAreaInsets();

  const [showCalendar, setShowCalendar] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [activeField, setActiveField] = useState<"from" | "to" | null>(null);
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  // Refresh with current filter dates
  const onRefresh = async () => {
    setRefreshing(true);
    await getDonationHistory(fromDate, toDate);
    setRefreshing(false);
  };
  useEffect(() => {
    // getDonationHistory();
        getDonationHistory("", "");
  }, []);
const getDonationHistory = async (from: string = "", to: string = "") => {
    try {
      setLoading(true);

      // Build payload with date filters
      const payload: any = {};

      if (from) {
        // Convert DD/MM/YYYY to YYYY-MM-DD
        const [day, month, year] = from.split("/");
        payload.from_date = `${year}-${month}-${day}`;
      }
  if (to) {
        // Convert DD/MM/YYYY to YYYY-MM-DD
        const [day, month, year] = to.split("/");
        // Add 1 day to include all data from the selected date
        const toDate = new Date(`${year}-${month}-${day}`);
        toDate.setDate(toDate.getDate() + 1);
        const toDay = String(toDate.getDate()).padStart(2, "0");
        const toMonth = String(toDate.getMonth() + 1).padStart(2, "0");
        const toYear = toDate.getFullYear();
        payload.to_date = `${toYear}-${toMonth}-${toDay}`;
      }
      // if (to) {
      //   // Convert DD/MM/YYYY to YYYY-MM-DD
      //   const [day, month, year] = to.split("/");
      //   payload.to_date = `${year}-${month}-${day}`;
      // }

      console.log("API Payload:", payload);

      const res = await POST("/donation_history", payload, true);
      console.log("API Response:", res);

      if (res?.data?.status === 1) {
        setDonations(res.data.data || []);
      } else {
        setDonations([]);
      }
    } catch (err) {
      console.log("Donation API error:", err);
      setDonations([]);
    } finally {
      setLoading(false);
    }
  };
  // const getDonationHistory = async () => {
  //   try {
  //     setLoading(true);
  //     const res = await POST("/donation_history", {}, true);
  //     console.log("hhhh===========?",res);
      
  //     if (res?.data?.status === 1) {
  //       setDonations(res.data.data);
  //     } else {
  //       setDonations([]);
  //     }
  //   } catch (err) {
  //     console.log("Donation API error:", err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
   // Clear filter
  const handleClearFilter = () => {
    setFromDate("");
    setToDate("");
    getDonationHistory("", "");
  };

  const formatDonationDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });
  };
  const getPaymentStatusText = (status: number) => {
  switch (status) {
    case 0:
      return "Pending";
    case 1:
      return "Completed";
    case 2:
      return "Failed";
    default:
      return "Unknown";
  }
};
  const renderItem = ({ item }: { item: DonationItem }) => {
    return (
      <View style={styles.card}>
        {/* ICON */}
        <View style={styles.iconBox}>
          <Image source={Images.food} style={styles.icon} />
        </View>

        {/* DETAILS */}
        <View style={styles.details}>
          <Text style={styles.title}>{item.campaign_name || "N/A"}</Text>
          <Text style={styles.date}>
            {formatDonationDate(item.donation_date)}
          </Text>
          <View style={styles.bottomRow}>
<Text style={styles.status}>
  {getPaymentStatusText(item.payment_status)}
</Text>            <Text style={styles.note}>{item.category_name} {item.people} people</Text>
          </View>
        </View>

        {/* AMOUNT */}
        <Text style={styles.amount}>₹{item.amount}</Text>
      </View>
    );
  };
const EmptyState = () => {
  return (
    <View style={styles.emptyContainer}>
      <Image source={Images.money} style={styles.emptyIcon} />

      <Text style={styles.emptyTitle}>No donations yet</Text>

      <Text style={styles.emptySub}>
        Your contribution history will appear here once you start donating.
      </Text>
    </View>
  );
};
  // const renderItem = ({ item }: any) => {
  //   return (
  //     <View style={styles.card}>
  //       {/* LEFT ICON */}
  //       <View style={styles.iconBox}>
  //         <Image source={getIcon(item.type)} style={styles.icon} />
  //       </View>

  //       {/* CENTER DETAILS */}
  //       <View style={styles.details}>
  //         <Text style={styles.title}>
  //           {item.campaign_name || 'Direct Donation'}
  //         </Text>

  //         <Text style={styles.date}>
  //           {formatDonationDate(item.donation_date)}
  //         </Text>

  //         <View style={styles.bottomRow}>
  //           {/* STATUS BADGE */}
  //           <Text style={styles.status}>
  //             {item.payment_status_text}
  //           </Text>

  //           {/* NOTE */}
  //           <Text style={styles.note}>
  //             {item.type === 'campaign'
  //               ? 'Campaign donation'
  //               : 'Direct support'}
  //           </Text>
  //         </View>
  //       </View>

  //       {/* RIGHT AMOUNT */}
  //       <Text style={styles.amount}>₹{item.amount}</Text>
  //     </View>
  //   );
  // };
  //  const handleSubmit = () => {
  //   console.log("Filter applied - From:", fromDate, "To:", toDate);
  //   getDonationHistory(fromDate, toDate);
  // };
  const handleSubmit = () => {
    if (!fromDate || !toDate) {
  Toast.show({
    type: "error",
    text1: "Please select both From and To dates",
  });
  return;
}
    if (fromDate && toDate) {
      const [fromDay, fromMonth, fromYear] = fromDate.split("/");
      const [toDay, toMonth, toYear] = toDate.split("/");

      const from = new Date(`${fromYear}-${fromMonth}-${fromDay}`);
      const to = new Date(`${toYear}-${toMonth}-${toDay}`);

      if (from > to) {
        Toast.show({
    type: "error",
    text1: "Invalid Date Range",
    text2: "From date cannot be after To date",
  });
  return;
      }
    }

    console.log("Filter applied - From:", fromDate, "To:", toDate);
    getDonationHistory(fromDate, toDate);
  };
   const formatDateForUI = (date: any) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Donation History" />

      <View style={[styles.content, { marginTop: insets.top + 10 }]}>
        {/* TABS */}
        <View style={{flexDirection:'row', marginLeft: insets.right ,justifyContent:'space-between',width:'65%',
}}>
                  <Text style={styles.inlineLabel}>From</Text>
          <Text style={[styles.inlineLabel, { }]}>To</Text>
          <View style={{height:10,width:10}}/>
</View>
        <View style={styles.row}>
          {/* FROM */}
          {/* <Text style={styles.inlineLabel}>From</Text> */}
          <TouchableOpacity
            onPress={() => {
              setActiveField("from");
              setShowCalendar(true);
            }}
          >
            <View style={styles.inputBox}>
              <View style={styles.inputInner}>
                <Text style={styles.inputText}>{fromDate || "Select"}</Text>
                <Image
                  source={Images.Calendar}
                  style={{ width: 20, height: 20 }}
                />
              </View>
            </View>
          </TouchableOpacity>

          {/* TO */}
          {/* <Text style={[styles.inlineLabel, { marginLeft: 8 }]}>To</Text> */}
          <TouchableOpacity
            onPress={() => {
              setActiveField("to");
              setShowCalendar(true);
            }}
          >
            <View style={styles.inputBox}>
              <View style={styles.inputInner}>
                <Text style={styles.inputText}>{toDate || "Select"}</Text>
                <Image
                  source={Images.Calendar}
                  style={{ width: 20, height: 20 }}
                />
              </View>
            </View>
          </TouchableOpacity>

          {/* SUBMIT */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
            {/* {(fromDate || toDate) && ( */}
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearFilter}
            >
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          {/* )} */}
        </View>
  {/* CLEAR FILTER */}
        
        {/* LIST */}
        <FlatList
          data={donations}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
 contentContainerStyle={{
    paddingBottom: insets.bottom + 80,
    marginTop: 32,
  }}  
    refreshing={refreshing}
  onRefresh={onRefresh} 
          ListEmptyComponent={<EmptyState />}
  />
      </View>

      {/* 📅 CALENDAR MODAL */}
      <Modal visible={showCalendar} transparent animationType="slide">
        <TouchableWithoutFeedback onPress={() => setShowCalendar(false)}>
          <View style={styles.calendarOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.calendarContainer}>
                <CalendarPicker
                  onDateChange={(date) => {
                    const formatted = formatDateForUI(date);

                    if (activeField === "from") {
                      setFromDate(formatted);
                    } else if (activeField === "to") {
                      setToDate(formatted);
                    } 

                    setShowCalendar(false);
                  }}
                  maxDate={new Date()}
                  selectedDayColor="#094749"
                  selectedDayTextColor="#fff"
                  todayBackgroundColor="#064648"
                  textStyle={{ fontFamily: "Poppins-Regular",fontSize:10 }}
                  previousTitle="‹"
                  nextTitle="›"
                  previousTitleStyle={styles.navArrow}
                  nextTitleStyle={styles.navArrow}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

export default DonationHistory;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
  },

  content: {
    paddingHorizontal: 20,
  },

  tabRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  tab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#eee",
    marginRight: 8,
  },

  activeTab: {
    backgroundColor: "#FF6E31",
  },

  tabText: {
    fontSize: 12,
    color: "#333",
    fontFamily: "Poppins-Medium",
  },

  activeTabText: {
    color: "#fff",
  },

  calendarBtn: {
    marginLeft: "auto",
    padding: 6,
  },

  calendarIcon: {
    width: 18,
    height: 18,
    tintColor: "#FF6E31",
  },
  button: {
    marginLeft: 8,
    backgroundColor: "#FF6E31",
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Poppins-Medium",
  },

  selectedDateText: {
    fontSize: 11,
    color: "#666",
    marginBottom: 10,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F7F7",
    padding: 14,
    borderRadius: 16,
    marginBottom: 14,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#FFE8D6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  icon: {
    width: 26,
    height: 26,
    resizeMode: "contain",
    tintColor: "#FF6E31",
  },

  details: {
    flex: 1,
  },

  title: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#222",
  },

  date: {
    fontSize: 11,
    color: "#888",
    marginTop: 2,
    fontFamily: "Poppins-Regular",
  },

  bottomRow: {
    flexDirection: "row",
    marginTop: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },

  status: {
    backgroundColor: "#D4EDDA",
    color: "#28A745",
    fontSize: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontFamily: "Poppins-SemiBold",
    overflow: "hidden",
  },

  note: {
    fontSize: 10,
    color: "#666",
    fontFamily: "Poppins-Regular",
  },

  amount: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#000",
  },

  calendarOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 5,
  },

  calendarContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    // alignSelf: "center",
    gap:5
  },
  inlineLabel: {
    fontSize: 12,
    marginRight: 10,
    fontFamily: "Poppins-Medium",
  },

  // inputBox: {
  //   width: '100%',
  //   height: 40,
  //   borderWidth: 1,
  //   borderColor: '#ddd',
  //   borderRadius: 8,
  //   justifyContent: 'center',
  //   paddingHorizontal: 15,
  //   backgroundColor: '#fff',

  // },
  inputBox: {
    width: 100,
    height: 36,
    borderWidth: 1,
    borderColor: "#FF6E31",
    borderRadius: 6,
    justifyContent: "center",
    paddingHorizontal: 8,
    backgroundColor: "#fff",
  },
  inputInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  inputText: {
    fontSize: 10,
    color: "#000",
  },

  navArrow: {
    fontSize: 25,
    color: "#000",
  },
  emptyContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 80,
},

emptyIcon: {
  width: 120,
  height: 90,
  tintColor: '#d1b5b9',
  marginBottom: 14,
},

emptyTitle: {
  fontSize: 16,
  fontFamily: 'Poppins-SemiBold',
  color: '#333',
},

emptySub: {
  fontSize: 12,
  color: '#777',
  marginTop: 6,
  textAlign: 'center',
  paddingHorizontal: 30,
  fontFamily: 'Poppins-Regular',
},
 clearButton: {
    // marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#FF6E31",
    // alignSelf: "flex-end"
  },

  clearText: {
    color: "#FF6E31",
    fontSize: 8,
    fontFamily: "Poppins-Medium",
  },
});
