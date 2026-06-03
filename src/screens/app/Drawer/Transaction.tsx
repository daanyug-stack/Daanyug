import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  ScrollView,
  Image,
  FlatList,
  Alert,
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
interface Transaction {
  id: number;
  transaction_id: string;
  user_id: string;
  campaign_id: number | null;
  campaign_name: string | null;
  amount: string;
  type: "direct" | "campaign";
  payment_status: number;
  payment_status_text: string;
  transaction_date: string;
  label: string;
  status_text: string;
}

const Transaction = () => {
  const insets = useSafeAreaInsets();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [activeField, setActiveField] = useState<"from" | "to" | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

 const formatDateForUI = (date: any) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  useEffect(() => {
    getTransactions("", "");
  }, []);

  const getTransactions = async (from: string = "", to: string = "") => {
    try {
      setLoading(true);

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

      console.log("PAYLOAD:", payload);

      const res = await POST("/transaction_history", payload, true);

      if (res?.data?.status === 1) {
        setTransactions(res.data.data || []);
      } else {
        setTransactions([]);
      }
    } catch (err) {
      console.log("Transaction API error:", err);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  // Refresh with current filter dates
  const onRefresh = async () => {
    setRefreshing(true);
    await getTransactions(fromDate, toDate);
    setRefreshing(false);
  };

  // Clear filters
  const handleClearFilter = () => {
    setFromDate("");
    setToDate("");
    getTransactions("", "");
  };

  // Apply filter with validation
  const handleSubmit = () => {
      if (!fromDate || !toDate) {
      Toast.show({
        type: "error",
        text1: "Please select both From and To dates",
      });
      return;
    }
    // Validate date range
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
    getTransactions(fromDate, toDate);
  };

  const formatTransactionDateTime = (dateString: string) => {
    const date = new Date(dateString);

    const formattedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    const formattedTime = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    return `${formattedDate} • ${formattedTime}`;
  };

  const renderTransactionItem = ({ item }: { item: Transaction }) => (
    <View>
      <View style={styles.transactionItem}>
        <View style={styles.transactionIconContainer}>
          <View style={styles.transactionIcon}>
            {/* <Text style={styles.iconText}>✓</Text> */}
            <Image
              source={Images.upArrow}
              style={{ width: 15, height: 15,tintColor:'#FA2E35' }}
            />
          </View>
        </View>
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionIdText}>
            Transaction : {item.transaction_id}
          </Text>
          <Text style={styles.transactionDateText}>
            {formatTransactionDateTime(item.transaction_date)}
          </Text>
        </View>
        <View style={styles.transactionAmountContainer}>
          <Text style={styles.transactionAmount}>₹{item.amount}</Text>
        </View>
      </View>
      <View style={styles.separator} />
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5e6e7" }}>
      <AppHeader title="Transaction History" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: insets.top + 20,
        }}
      >
         {/* <View
          style={{
            flexDirection: "row",
            marginBottom: 8,
            justifyContent: "space-between",
            width: "65%",
          }}
        >
          <Text style={styles.inlineLabel}>From</Text>
          <Text style={styles.inlineLabel}>To</Text>
          <View style={{ height: 10, width: 10 }} />
        </View> */}
        {/* ROW */}
        <View
          style={{
            flexDirection: "row",
            marginBottom: 8,
            justifyContent: "space-between",
            width: "65%",
          }}
        >
          <Text style={styles.inlineLabel}>From</Text>
          <Text style={styles.inlineLabel}>To</Text>
          <View style={{ height: 10, width: 10 }} />
        </View>

        {/* FILTER INPUT ROW */}
        <View style={styles.row}>
          {/* FROM */}
          <TouchableOpacity
            onPress={() => {
              setActiveField("from");
              setShowCalendar(true);
            }}
          >
            <View style={styles.inputBox}>
              <View style={styles.inputInner}>
                <Text style={styles.inputText}>{fromDate || "Select"}</Text>
                <Image source={Images.Calendar} style={styles.icon} />
              </View>
            </View>
          </TouchableOpacity>

          {/* TO */}
          <TouchableOpacity
            onPress={() => {
              setActiveField("to");
              setShowCalendar(true);
            }}
          >
            <View style={styles.inputBox}>
              <View style={styles.inputInner}>
                <Text style={styles.inputText}>{toDate || "Select"}</Text>
                <Image source={Images.Calendar} style={styles.icon} />
              </View>
            </View>
          </TouchableOpacity>

          {/* SUBMIT */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
          Submit
            </Text>
          </TouchableOpacity>

          {/* CLEAR FILTER */}
          {/* {(fromDate || toDate) && ( */}
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearFilter}
            >
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          {/* )} */}
        </View>
        <View style={[styles.sectionHeader, { marginTop: insets.top + 10 }]}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
        </View>
        {transactions.length === 0 && !loading ? (
  <View style={styles.emptyWrapper}>
    <Image source={Images.transaction} style={styles.emptyImage} />

    <Text style={styles.emptyTitle}>No Transactions Yet</Text>

    <Text style={styles.emptySubtitle}>
      You haven’t made any transactions yet.
    </Text>
  </View>
) : (
  <View style={styles.transactionsList}>
    <FlatList
      data={transactions}
      renderItem={renderTransactionItem}
      keyExtractor={(item) => item.id.toString()}
      scrollEnabled={false}
      nestedScrollEnabled={false}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  </View>
)}
        {/* <View style={styles.transactionsList}>
          <FlatList
            data={transactions}
            renderItem={renderTransactionItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            nestedScrollEnabled={false}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        </View> */}
      </ScrollView>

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
                  textStyle={{ fontFamily: "Poppins-Regular" }}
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

export default Transaction;

const styles = StyleSheet.create({
  // row: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   alignSelf: "center",
  // },

  // inlineLabel: {
  //   fontSize: 10,
  //   marginRight: 10,
  //   fontFamily: "Poppins-Medium",
  // },

  // inputBox: {
  //   width: 100,
  //   height: 36,
  //   borderWidth: 1,
  //   borderColor: "#FF6E31",
  //   borderRadius: 6,
  //   justifyContent: "center",
  //   paddingHorizontal: 8,
  //   backgroundColor: "#fff",
  // },
  // inputInner: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   justifyContent: "space-between",
  // },

  // inputText: {
  //   fontSize: 10,
  //   color: "#000",
  // },

  // icon: {
  //   width: 14,
  //   height: 14,
  //   resizeMode: "contain",
  // },

  // button: {
  //   marginLeft: 8,
  //   backgroundColor: "#FF6E31",
  //   height: 40,
  //   paddingHorizontal: 20,
  //   borderRadius: 8,
  //   justifyContent: "center",
  // },

  // buttonText: {
  //   color: "#fff",
  //   fontSize: 11,
  //   fontFamily: "Poppins-Medium",
  // },

  calendarOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 10,
  },

  calendarContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
  },

  navArrow: {
    fontSize: 18,
    color: "#000",
  },
  sectionHeader: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    letterSpacing: 0.3,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
  },
  transactionIconContainer: {
    marginRight: 12,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fad5d2",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#28a745",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  iconText: {
    fontSize: 20,
    color: "#28a745",
    fontWeight: "700",
  },
  transactionDetails: {
    flex: 1,
  },
  transactionIdText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  transactionDateText: {
    fontSize: 11,
    color: "#999",
    fontWeight: "400",
  },
  transactionAmountContainer: {
    marginLeft: 12,
  },
  transactionAmount: {
    fontSize: 13,
    fontWeight: "700",
    // color: "#28a745",
    color:'#FA2E35'
  },
  separator: {
    height: 1,
    backgroundColor: "#f5f5f5",
    marginHorizontal: 16,
  },
  transactionsList: {
    backgroundColor: "#fff",
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyWrapper: {
  alignItems: "center",
  justifyContent: "center",
  marginTop: 60,
  paddingHorizontal: 20,
},

emptyImage: {
  width: 150,
  height: 150,
  resizeMode: "contain",
  marginBottom: 20,
  opacity: 0.8,
},

emptyTitle: {
  fontSize: 16,
  fontFamily: "Poppins-SemiBold",
  color: "#333",
  marginBottom: 6,
},

emptySubtitle: {
  fontSize: 12,
  fontFamily: "Poppins-Regular",
  color: "#777",
  textAlign: "center",
},











row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  inlineLabel: {
    fontSize: 10,
    marginRight: 10,
    fontFamily: "Poppins-Medium",
    color: "#333",
  },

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
    fontFamily: "Poppins-Regular",
  },

  icon: {
    width: 14,
    height: 14,
    resizeMode: "contain",
    tintColor: "#FF6E31",
  },

  button: {
    backgroundColor: "#FF6E31",
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Poppins-Medium",
  },

  clearButton: {
    borderWidth: 1,
    borderColor: "#FF6E31",
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  clearText: {
    color: "#FF6E31",
    fontSize: 10,
    fontFamily: "Poppins-Medium",
  },
});
