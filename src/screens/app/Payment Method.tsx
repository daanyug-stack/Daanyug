import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  ImageBackground,
  Alert,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SearchInput from '../../component/SearchInput';
import LinearGradient from 'react-native-linear-gradient';
import AppButton from '../../component/AppButton';
import { Images } from '../../common/images';
import AppInput from '../../component/AppInput';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { GET, POST } from '../../services/Api';
import RazorpayCheckout from 'react-native-razorpay'; 
import { useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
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
type CheckoutData = {
  donation_amount: string;
  total_people: number;
};
const PaymentMethod = ({ navigation, route }: any) => {
const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const {id, amount,campaign_id } = route.params;    
const [profile, setProfile] = useState<any>(null);
  
useEffect(() => {
  getPayment()
}, [])
  useFocusEffect(
    useCallback(() => {
      getProfile(); 
    }, [])
  );
 
const getProfile = async () => {
  try {
          const res = await GET("/getProfile", {}, true);
    if (res?.data?.status === 1) {
      setProfile(res?.data?.data);
    } 
  } catch (e) {
    console.log('Profile error', e);
  }
};
const getPayment = async () => {
  try {
    const payload = {
      id: id,
      amount: amount,
    };

    const res = await GET("/checkout-page", payload, true);
    console.log("res",res);
    
    if (res?.status === 200) {
      setCheckoutData(res?.data?.data);
    } else {
      Alert.alert(res?.data?.message || "Payment failed");
    }
  } catch (error) {
      const err = error as any;
console.log("dgd====",err);

  Toast.show({
    type: "error",
    text1:
      err?.response?.data?.message ||
      err?.message ||
      "Something went wrong",
  });
    // Alert.alert("Something went wrong");
     console.log("PAYMENT API ERROR ===>", err?.response || err);

  // Alert.alert(
  //   "Error",
  //   err?.response?.data?.message ||
  //     err?.message ||
  //     "Something went wrong"
  // );
  }
};
const handlePayment = () => {
  const payableAmount = Number(checkoutData?.donation_amount || amount);

  if (!payableAmount) {
    Alert.alert("Invalid amount");
    return;
  }

  const options = {
    description: 'Donation',
    image: 'https://i.imgur.com/3g7nmJC.png',
    currency: 'INR',
    key: 'rzp_test_pnDSNSSXHzvFLr',
    amount: String(payableAmount * 100), 
    name: 'Donation',
    prefill: {
     email: profile?.email || '',
    contact: profile?.mobile || '',
    name: profile?.name || '',
    },
    theme: { color: '#FF6E31' },
  };

  RazorpayCheckout.open(options)
    .then((data) => {
      console.log('Payment Success:', data);

      const paymentId = data?.razorpay_payment_id;
console.log("paymentId+++++++++++++++",paymentId);

      donateMoney(paymentId);
    })
    .catch((error) => {
      console.log('Payment error:', error);

      if (error.code === 0) {
        Alert.alert('Payment Cancelled');
      } else {
        Alert.alert('Payment Failed');
      }
    });
};

const donateMoney = async (paymentId: string) => {
  try {
    const payload = {
      // amount: Number(checkoutData?.donation_amount || amount),
      // transaction_id: paymentId,
      // campaign_id: id,
      plan_id: id, 
      amount: Number(checkoutData?.donation_amount || amount),
      transaction_id: paymentId,
      campaign_id: campaign_id, 
    };

    console.log("DONATE PAYLOAD===========:", payload);

    const res = await POST("/donate_money", payload, true);

    console.log("DONATE RESPONSE:", res);

    if (res?.data?.status === 1) {
      const donationData = res?.data?.data;
console.log("amount",donationData);

      navigation.navigate("DonateSuccessfull", {
        donationId: donationData?.donation_id,
        amount: donationData?.amount,
        campaignId: donationData?.campaign_id,
            people: donationData?.people,   

      });
    } else {
      Alert.alert(res?.data?.message || "Donation failed");
    }
  } catch (error) {
    console.log("Donate error:", error);
    Alert.alert("Something went wrong");
  }
};
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar hidden />

      {/* Orange Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <LinearGradient
              colors={['#FF6E31', '#f2c6ae']}
              style={{
                height: 45,
                width: 45,
                borderRadius: 30,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Image
                source={Images.tick}
                style={{ width: 18, height: 18 }}
                resizeMode="contain"
              />
            </LinearGradient>

            <View
              style={{
                width: 50,
                marginHorizontal: 5,
                height: 3,
                backgroundColor: '#FF6E31',
              }}
            />

            <LinearGradient
              colors={['#FF6E31', '#f2c6ae']}
              style={{
                height: 45,
                width: 45,
                borderRadius: 30,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>2</Text>
            </LinearGradient>
          </View>
          <Text style={styles.headerTitle}>Payment Method</Text>
          <Text style={styles.headerSubtitle}>Complete your donation</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            backgroundColor: '#FFFFFF',
            padding: 29,
            marginTop: 41,
            borderRadius: 15,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontFamily: 'Poppins-SemiBold',
              color: '#000000',
            }}
          >
            Order Summary
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 28,
            }}
          >
            <Text
              style={{
                color: '#7A7A7A',
                fontSize: 14,
                fontFamily: 'Poppins-Medium',
              }}
            >
              Donation Amount
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: 'Poppins-SemiBold',
                color: '#2A2A2A',
              }}
            >
           ₹{checkoutData?.donation_amount}
            </Text>
          </View>
          {checkoutData?.total_people ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 28,
            }}
          >
            <Text
              style={{
                color: '#7A7A7A',
                fontSize: 14,
                fontFamily: 'Poppins-Medium',
              }}
            >
              Helping for
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: 'Poppins-SemiBold',
                color: '#2A2A2A',
              }}
            >  
{checkoutData?.total_people} people</Text>
          </View>
          ) : null}
          <View
            style={{
              height: 1,
              width: '100%',
              backgroundColor: '#DEDEDE',
              marginTop: 21,
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 28,
            }}
          >
            <Text
              style={{
                color: '#000000',
                fontSize: 18,
                fontFamily: 'Poppins-SemiBold',
              }}
            >
              Total
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontFamily: 'Poppins-Bold',
                color: '#FF7237',
              }}
            >
           ₹{checkoutData?.donation_amount} 
            </Text>
          </View>
       
        </View>
           <View style={styles.buttonRow}>
  
  {/* BACK BUTTON */}
  <TouchableOpacity
    style={styles.backBtn}
    onPress={() => navigation.goBack()}
  >
    <Text style={styles.backText}>Back</Text>
  </TouchableOpacity>

  {/* PAY NOW BUTTON */}
  <TouchableOpacity
    style={{ flex: 1 }}
    onPress={handlePayment}
  >
    <LinearGradient
      colors={['#FF6E31', '#f2c6ae']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.payBtn}
    >
      <Text style={styles.payText}>Pay Now</Text>
    </LinearGradient>
  </TouchableOpacity>

</View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    backgroundColor: '#FFA78112',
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
    color: '#4C4C4C',
    fontFamily: 'Poppins-Bold',
    marginTop: 21,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#7C7A7A',
    fontFamily: 'Poppins-Medium',
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f3e7e3',
    paddingHorizontal: 20,
  },
  campaignsSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  card: {
    width: 100,
    height: 112,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  amount: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#000',
  },

  label: {
    fontSize: 10,
    fontFamily: 'Poppins-Medium',
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  // Your Impact Section Styles
  impactContainer: {
    backgroundColor: '#FEF2ED',
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    marginBottom: 20,
  },

  impactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  impactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  impactTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#4C4C4C',
  },

  impactContent: {
    gap: 12,
  },

  impactPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  impactDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF6E31',
    marginTop: 8,
    marginRight: 10,
    flexShrink: 0,
  },

  impactText: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: '#4C4C4C',
    lineHeight: 20,
    flex: 1,
  },
   buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 30,
    gap: 12,
  },

  backBtn: {
    flex: 1,
    // height: 50,
    paddingVertical:20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CACACA',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  backText: {
    color: '#747474',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },

  payBtn: {
    // height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
        paddingVertical:20,

  },

  payText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
});
