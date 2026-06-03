import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect } from "react";
import AppHeader from "../../../component/AppHeader";
import { Images } from "../../../common/images";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { GET, POST } from "../../../services/Api";
import FaqSkeleton from "../../../skeleton/FaqSkeleton";

const FAQ = () => {
  const insets = useSafeAreaInsets();
  const [openId, setOpenId] = React.useState(null);
  const [faqData, setFaqData] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    getFAQs();
  }, []);
  const getFAQs = async () => {
    try {
      setLoading(true);

      const res = await GET("/get-faq", {}, true);

      console.log("FAQ API:", res);

      if (res?.data?.status === 1) {
        setFaqData(res.data.data);
      } else {
        setFaqData([]);
      }
    } catch (error) {
      console.log("FAQ error:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: any) => {
    const isOpen = openId === item.id;

    return (
      <View
        style={{
          borderColor: "#D9D9D9",
          borderWidth: 1,
          padding: 16,
          borderRadius: 10,
          marginTop: 18,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontFamily: "Poppins-SemiBold",
              flex: 1,
            }}
          >
            {item.question}
          </Text>

          <TouchableOpacity onPress={() => setOpenId(isOpen ? null : item.id)}>
            <Image
              source={isOpen ? Images.minus : Images.plus}
              style={{ height: 20, width: 20, resizeMode: "contain" }}
            />
          </TouchableOpacity>
        </View>

        {isOpen && (
          <Text
            style={{
              color: "#757575",
              fontSize: 14,
              marginTop: 8,
              fontFamily: "Poppins-Regular",
            }}
          >
            {item.answer}
          </Text>
        )}
      </View>
    );
  };
  return (
    <SafeAreaView
      edges={["top"]}
      style={{ flex: 1, backgroundColor: "#f5e6e7", paddingTop: 10 }}
    >
      <AppHeader title="FAQ" />
    {loading ? (
  <FaqSkeleton />
) : (

      <ScrollView style={{ paddingHorizontal: 20, marginTop: insets.top + 10 }}>
        <FlatList
          data={faqData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          ListHeaderComponent={() => (
            <Text
              style={{
                fontFamily: "Poppins-SemiBold",
                color: "#000000",
                fontSize: 16,
              }}
            >
              Top Questions
            </Text>
          )}
        />
      </ScrollView>
)}
    </SafeAreaView>
  );
};

export default FAQ;

const styles = StyleSheet.create({});
