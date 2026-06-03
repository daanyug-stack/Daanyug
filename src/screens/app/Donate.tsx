import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import AppButton from "../../component/AppButton";
import { Images } from "../../common/images";
import AppInput from "../../component/AppInput";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { POST } from "../../services/Api";
import { useFocusEffect } from "@react-navigation/native";
import DonateSkeleton from "../../skeleton/DonateSkeleton";
import Toast from "react-native-toast-message";

interface Campaign {
  id: string;
  title: string;
  location: string;
  category: string;
  imageUrl: string;
  raised: string;
  goal: string;
  percentage: number;
  donors: number;
  daysLeft: number;
}
type Plan = {
  id: number;
  campaign_id: number;
  amount: number;
  people: number;
    per_person_price: number;

};
type CampaignText = {
  campaign_title: string;
  descriptions: string;
};

const Donate = ({ navigation, route }: any) => {
  const [amount, setAmount] = useState("");
  const [plans, setPlans] = useState<Plan[]>([]);
  const [campaignText, setCampaignText] = useState<CampaignText | null>(null);
  const [loading, setLoading] = useState(false);
  // const campaignId = route?.params?.campaignId;
  const category_name = route?.params?.category_name || "Help";

  const [campaignIdSelected, setCampaignIdSelected] = useState<number | null>(
    null
  );
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const insets = useSafeAreaInsets();
  // const category_name = route?.params?.category_name;
  const { campaignId } = route.params || {};
  console.log("campaignIdSelected", campaignIdSelected);
const [id, setId] = useState(campaignId);
// useEffect(() => {
//         getSelectAmount(campaignId);

// }, [])


  useFocusEffect(
  useCallback(() => {
    setAmount("");
    setSelectedId(null);
    getSelectAmount(campaignId);

    return () => {
      // clear campaignId on blur
      setId(null); // or "" depending on your state type
    };
  }, [campaignId])
);

  const getSelectAmount = async (campaign: number) => {
    try { 
      setLoading(true);
      console.log("campaignId===", campaign);

      const payload = {
        id: campaign,
      };
      console.log("payload", payload);

      const res = await POST("/get-select-amount-page", payload, true);

      console.log("get-select-amount-page========>>:", res);

      if (res?.data?.status === 1) {
        const apiData = res?.data?.data;

        setPlans(apiData?.campaign_plan || []);
        setCampaignText(apiData?.campaign_text || null);
      } else {
        setPlans([]);
        setCampaignText(null);

        Toast.show({
          type: "error",
          text1: "No Plans Found",
          text2: "This campaign has no donation plans",
        });
      }
    } catch (error) {
      console.log("error:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleContinue = () => {
    if (!amount) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Please select or enter amount",
      });
      return;
    }
    const cleanAmount = amount.replace(/,/g, "");

    // check if number
    if (!/^\d+$/.test(cleanAmount)) {
      Toast.show({
        type: "error",
        text1: "Invalid Input",
        text2: "Only numbers are allowed",
      });
      return;
    }
    const numericAmount = Number(cleanAmount);
    if (numericAmount <= 0) {
      Toast.show({
        type: "error",
        text1: "Invalid Amount",
        text2: "Amount must be greater than 0",
      });
      return;
    }
    navigation.navigate("PaymentMethod", {
      step: 2,
      id: selectedId,
      amount: amount,
  campaign_id: campaignIdSelected || campaignId, 
    });
  };
  const selectedPlan = plans.find(p => p.id === selectedId);
  const perPersonPrice =
  selectedPlan?.per_person_price ||
  plans[0]?.per_person_price ||
  50;

// const calculatedPeople = Math.floor(
//   Number(amount || 0) / Number(perPersonPrice)
// );
const calculatedPeople =
  Number(amount) > 0
    ? Math.max(
        1,
        Math.floor(Number(amount) / Number(perPersonPrice))
      )
    : 0;
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      {loading ? (
        <DonateSkeleton />
      ) : (
        <>
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{ position: "absolute", left: 5, top: 10, zIndex: 1 }}
              >
                <Image
                  source={Images.back}
                  style={{ tintColor: "#000", height: 20, width: 20 }}
                />
              </TouchableOpacity>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingLeft: insets.left + 20,
                }}
              >
                {/* STEP 1 */}
                <LinearGradient
                  colors={["#FF6E31", "#f2c6ae"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    height: 45,
                    width: 45,
                    borderRadius: 30,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#fff", fontWeight: "bold" }}>1</Text>
                </LinearGradient>
                {/* LINE */}
                <View
                  style={{
                    width: 50,
                    marginHorizontal: 5,
                    height: 3,
                    backgroundColor: "#D9D9D9",
                  }}
                />

                {/* STEP 2 */}
                <LinearGradient
                  colors={["#D9D9D9", "#EDEDED"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    height: 45,
                    width: 45,
                    borderRadius: 30,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#000" }}>2</Text>
                </LinearGradient>
              </View>
              <Text
                style={[styles.headerTitle, { paddingLeft: insets.left + 20 }]}
              >
                Select Amount
              </Text>
              <Text
                style={[
                  styles.headerSubtitle,
                  { paddingLeft: insets.left + 20 },
                ]}
              >
                Choose how much you want to donate
              </Text>
            </View>
          </View>
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            <Text
              style={{
                marginTop: 12,
                fontSize: 14,
                fontFamily: "Poppins-SemiBold",
                color: "#4C4C4C",
              }}
            >
              Choose Amount
            </Text>

            <View style={styles.row}>
              {plans.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.card,
                    selectedId === item.id && {
                      borderColor: "#FF6E31",
                      borderWidth: 2,
                    },
                  ]} // onPress={() => setAmount(String(item.amount))}
                  onPress={() => {
                    setSelectedId(item.id);

                    setAmount(String(item.amount));
                    setCampaignIdSelected(item.campaign_id);

                    // setCampaignIdSelected(item.campaign_id);
                  }}
                >
                  <Text style={styles.amount}>₹{item.amount}</Text>
                  <Text style={styles.label}>
                    {category_name} {item.people} people
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ marginTop: 20 }}>
              <AppInput
                placeholder="3000"
                value={amount}
                // onChangeText={setAmount}
                onChangeText={(text) => {
  setAmount(text);
  setSelectedId(null);
  // setCampaignIdSelected(null);
    setCampaignIdSelected(campaignId); // ✅ IMPORTANT

}}
                leftText="₹"
                label="Or Enter Custom Amount"
                showLeftText
                keyboardType="numeric"
                editable={true}
              />
            </View>
            {/* <Text
              style={{
                fontSize: 10,
                color: "#FF682B",
                bottom: 10,
                marginLeft: 10,
                fontFamily: "Poppins-Regular",
              }}
            >
              Feed for 60 people
            </Text> */}
{/* {selectedPlan && (
  <Text
    style={{
      fontSize: 10,
      color: "#FF682B",
      marginLeft: 10,
      marginTop: 4,
      fontFamily: "Poppins-Regular",
    }}
  >
    Feed for {selectedPlan.people} people
  </Text>
)} */}
{amount ? (
  <Text
    style={{
      fontSize: 10,
      color: "#FF682B",
      marginLeft: 10,
      marginTop: 4,
      fontFamily: "Poppins-Regular",
    }}
  >
    Feed for {calculatedPeople} people
  </Text>
) : null}
            <View style={styles.impactContainer}>
              <View style={styles.impactHeader}>
                <LinearGradient
                  colors={["#FF6E31", "#f2c6ae"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.impactIconContainer}
                >
                  <Image
                    source={Images.foodImg}
                    style={{ width: 24, height: 24, tintColor: "#fff" }}
                    resizeMode="contain"
                  />
                </LinearGradient>
                <Text style={styles.impactTitle}>
                  {campaignText?.campaign_title}
                </Text>
              </View>

              <View
                style={[
                  styles.impactContent,
                  { paddingLeft: insets.left + 50 },
                ]}
              >
                {[campaignText?.descriptions || ""].map((text, index) => (
                  <View style={styles.impactPoint} key={index}>
                    <View style={styles.impactDot} />
                    <Text style={styles.impactText}>{text}</Text>
                  </View>
                ))}
              </View>
            </View>
            <AppButton
              onPress={handleContinue}
              title="Continue"
              style={{ marginTop: 26, marginBottom: 30 }}
            />
          </ScrollView>
        </>
      )}
    </View>
  );
};

export default Donate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  header: {
    backgroundColor: "#FFA78112",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 20,
  },
  headerContent: {
    // gap: 12,
    marginTop: 10,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    color: "#4C4C4C",
    fontFamily: "Poppins-Bold",
    marginTop: 21,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#7C7A7A",
    fontFamily: "Poppins-Medium",
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#fff",
    fontWeight: "500",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#f3e7e3",
    paddingHorizontal: 20,
  },
  campaignsSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },

  card: {
    width: 100,
    height: 112,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  amount: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: "#000",
  },

  label: {
    fontSize: 10,
    fontFamily: "Poppins-Medium",
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },
  // Your Impact Section Styles
  impactContainer: {
    backgroundColor: "#FEF2ED",
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    marginBottom: 20,
  },

  impactHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  impactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  impactTitle: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: "#4C4C4C",
  },

  impactContent: {
    gap: 12,
  },

  impactPoint: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  impactDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FF6E31",
    marginTop: 8,
    marginRight: 10,
    flexShrink: 0,
  },

  impactText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: "#4C4C4C",
    lineHeight: 20,
    flex: 1,
  },
});
