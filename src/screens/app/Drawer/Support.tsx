import {
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import AppHeader from '../../../component/AppHeader';
import { Images } from '../../../common/images';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import AppInput from '../../../component/AppInput';
import AppButton from '../../../component/AppButton';
import Toast from 'react-native-toast-message';
import { GET, POST } from '../../../services/Api';
import { useFocusEffect } from '@react-navigation/native';
import SupportShimmer from '../../../skeleton/SupportShimmer';

const Support = () => {
  const insets = useSafeAreaInsets();
 
const [fullName, setFullName] = useState('');
const [mobile, setMobile] = useState('');
const [email, setEmail] = useState('');
const [message, setMessage] = useState('');
const [loading, setLoading] = useState(false);
const [contactInfo, setContactInfo] = useState<any>(null);
  const [profileData, setProfileData] = useState<any>(null);
const [successModal, setSuccessModal] = useState(false);
useEffect(() => {
  getContactInfo(); 
}, []);
const getContactInfo = async () => {
  try {
    setLoading(true)
    const res = await GET('/get-contact-us', {}, true);
    if (res?.data?.status === 1) {
      setContactInfo(res.data.data[0]); 
    }
  } catch (error) {
    console.log('Contact API error:', error);
  }finally{
    setLoading(false)
  }
};

const handleSubmit = async () => {
 
  try {
    setLoading(true);

    const payload = {
      full_name: fullName,
      mobile: mobile,
      email: email,
      comment: message,
    };

    const res = await POST('/help-support', payload, true);
    console.log("res",res);
    if (res?.data?.status === 1) {
      // Toast.show({
      //   type: 'success',
      //   text1: 'Success',
      //   text2: 'Submitted successfully',
      // });
  setSuccessModal(true);

      // setFullName('');
      // setMobile('');
      // setEmail('');
      setMessage('');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: res?.data?.message || 'Something went wrong',
      });
    }
  } catch (error) {
    Toast.show({
      type: 'error',
      text1: 'Server Error',
      text2: 'Please try again later',
    });
  } finally {
    setLoading(false);
  }
};
const getProfile = async () => {
  try {
    setLoading(true);
    const res = await GET("/getProfile", {}, true);
    console.log("PROFILE RESPONSE:", res?.data);

    if (res?.data?.status === 1) {
      const data = res.data.data;

      setProfileData(data);
      setFullName(data?.name || '');
      setMobile(data?.mobile || '');
      setEmail(data?.email || '');
    }
  } catch (err) {
    console.log("Get profile error:", err);
  } finally {
    setLoading(false);
  }
};
useFocusEffect(
  useCallback(() => {
    getProfile();
  }, [])
);
  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: '#f5e6e7', paddingTop: 10 }}
    >
      <AppHeader title="Support" />
      {loading ? (
  <SupportShimmer />
) : (
  <>
      <ScrollView style={{ paddingHorizontal: 20, marginTop: insets.top + 20 }}>
        <View
          style={{
            backgroundColor: '#FF723717',
            padding: 20,
            borderRadius: 13,
          }}
        >
          <Text
            style={{
              color: '#000000',
              fontSize: 16,
              fontFamily: 'Poppins-Regular',
            }}
          >
  Email : {contactInfo?.email }</Text>
          <Text
            style={{
              color: '#000000',
              fontSize: 16,
              fontFamily: 'Poppins-Regular',
            }}
          >
            Phone : {contactInfo?.phone}
          </Text>
        </View>
        <View style={{ marginTop: 41 }}>
          <AppInput
            placeholder="Enter Your Name"
             value={fullName}
  onChangeText={setFullName}
            
            showRightText={true}
            placeholderTextColor="#000000"
            style={{
              backgroundColor: '#FF723717',
              borderColor: '#FF7237',
              borderRadius: 12,
            }}
          />
          <AppInput
            placeholder="Enter Phone Number"
            value={mobile}
            onChangeText={setMobile}
            placeholderTextColor="#000000"
            style={{
              backgroundColor: '#FF723717',
              borderColor: '#FF7237',
              borderRadius: 12,
            }}
          />
          <AppInput
            placeholder="Enter Your Email Id"
          value={email}
  onChangeText={setEmail}
            placeholderTextColor="#000000"
            style={{
              backgroundColor: '#FF723717',
              borderColor: '#FF7237',
              borderRadius: 12,
            }}
          /> 

          <TextInput
            placeholder="Add Your Comment"
            value={message}
            onChangeText={setMessage}
            style={styles.messageInput}
            multiline
            numberOfLines={4}
            placeholderTextColor={'#000000'}
          />
          <View style={{ marginTop: insets.top + 30 }}>
            <AppButton title="Submit" onPress={handleSubmit}/>
          </View>
        </View>
      </ScrollView>
      
      <Modal
  transparent
  visible={successModal}
  animationType="fade"
>
  <View style={styles.overlay}>

    <View style={styles.card}>

      {/* Close Button */}
      <TouchableOpacity
        style={styles.closeBtn}
        onPress={() => setSuccessModal(false)}
      >
        <Text style={{ fontSize: 18, fontWeight: '700' }}>✕</Text>
      </TouchableOpacity>

      {/* Icon (success tick) */}
      <View style={styles.iconBox}>
        {/* <Icon name="check-circle" size={60} color="#22C55E" /> */}
        <Image source={Images.tick} style={{height:15,width:15}}/>
      </View>

      {/* Message */}
      <Text style={styles.title}>
        Success
      </Text>

      <Text style={styles.message}>
        Your request has been submitted successfully.
      </Text>

      {/* OK Button */}
      <TouchableOpacity
        style={styles.okBtn}
        onPress={() => setSuccessModal(false)}
      >
        <Text style={styles.okText}>OK</Text>
      </TouchableOpacity>

    </View>

  </View>
</Modal>
</>
)}
    </SafeAreaView>
  );
};

export default Support;

const styles = StyleSheet.create({
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
  },
  messageInput: {
    width: '100%',
    minHeight: 100,
    borderWidth: 1,
    padding: 10,
    textAlignVertical: 'top',
    backgroundColor: '#FF723717',
    borderColor: '#FF7237',
    borderRadius: 12,
  },
  overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.6)',
  justifyContent: 'center',
  alignItems: 'center',
},

card: {
  width: '80%',
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: 20,
  alignItems: 'center',
  position: 'relative',
},

closeBtn: {
  position: 'absolute',
  right: 10,
  top: 10,
  padding: 5,
},

iconBox: {
  marginTop: 10,
  marginBottom: 10,
},

title: {
  fontSize: 18,
  fontWeight: '700',
  color: '#000',
  marginBottom: 5,
},

message: {
  fontSize: 14,
  color: '#555',
  textAlign: 'center',
  marginBottom: 20,
  lineHeight: 20,
},

okBtn: {
  backgroundColor: '#FF7237',
  paddingVertical: 10,
  paddingHorizontal: 30,
  borderRadius: 10,
},

okText: {
  color: '#fff',
  fontWeight: '600',
},
});
