import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Images } from "../../common/images";
import AppButton from "../../component/AppButton";

const VolunteerStatusScreen = ({navigation}:any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Image source={Images.time} style={styles.icon} />

        <Text style={styles.title}>Application Under Review</Text>

        <Text style={styles.desc}>
          Your volunteer request has been submitted successfully.
          Our team will review your application and get back to you soon.
        </Text>
        <AppButton title={"Go Back TO Home"} onPress={()=>navigation.navigate('Home')}/>
      </View>
    </SafeAreaView>
  );
};

export default VolunteerStatusScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
    justifyContent: "center",
    alignItems: "center",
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
    marginBottom:20
  },
});