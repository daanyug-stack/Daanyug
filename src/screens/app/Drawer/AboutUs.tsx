import { ScrollView, StatusBar, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import React, { useEffect, useState } from "react";
import AppHeader from "../../../component/AppHeader";
import { Images } from "../../../common/images";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { GET, POST } from "../../../services/Api";
import AboutSkeleton from "../../../skeleton/AboutSkeleton";
import RenderHTML from "react-native-render-html";

const AboutUs = () => {
  const insets = useSafeAreaInsets();
  const [aboutData, setAboutData] = useState("");
  const [loading, setLoading] = useState(false);
    const { width } = useWindowDimensions();

  useEffect(() => { 
    getAboutUs();
  }, []);

  const getAboutUs = async () => {
    try {
      setLoading(true);

      const res = await GET("/aboutUs", {}, true);

      console.log("ABOUT US:=============", res?.data);

      if (res?.data?.status === 1) {
        setAboutData(res.data.data?.value || "");
      } else {
        setAboutData("");
      }
    } catch (error) {
      console.log("About API error:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView
      edges={["top"]}
      style={{ flex: 1, backgroundColor: "#f5e6e7", paddingTop: 10 }}
    >
      <AppHeader title="About US" />
     <ScrollView
  style={{
    paddingHorizontal: 20,
    marginTop: insets.top + 20,
  }}
  contentContainerStyle={{
    paddingBottom: 80, // 👈 add this
  }}
  showsVerticalScrollIndicator={false}
>
       {loading ? (
  <AboutSkeleton /> 
) : (
          <RenderHTML
  contentWidth={width}
  source={{ html: aboutData || "<p>No data available</p>" }}
  tagsStyles={{
    body: {
      whiteSpace: "normal",
      color: "#000",
    },

    p: {
      fontSize: 14,
      lineHeight: 24,
      color: "#4C4C4C",
      marginBottom: 12,
      fontFamily: "Poppins-Regular",
    },

    h1: {
      fontSize: 24,
      color: "#000",
      marginBottom: 12,
      width:'600',
      fontFamily: "Poppins-Bold",
    },

    h2: {
      fontSize: 20,
      color: "#000",
      marginTop: 14,
      marginBottom: 10,
      fontFamily: "Poppins-SemiBold",
    },

    h3: {
      fontSize: 17,
      color: "#000",
      marginTop: 12,
      marginBottom: 8,
      fontFamily: "Poppins-SemiBold",
    },

    h4: {
      fontSize: 15,
      color: "#000",
      marginTop: 10,
      marginBottom: 6,
      fontFamily: "Poppins-SemiBold",
    },

    ul: {
      marginBottom: 12,
      paddingLeft: 18,
    },

    li: {
      fontSize: 14,
      lineHeight: 24,
      color: "#4C4C4C",
      marginBottom: 6,
      fontFamily: "Poppins-Regular",
    },
  }}
/>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutUs;

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    lineHeight: 20,
    color: "#000000",
    fontFamily: "Poppins-Regular",
  },
});
