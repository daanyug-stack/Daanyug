import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  StatusBar,
  ImageBackground,
  TouchableOpacity,
  Share,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../common/images";
import { GET, POST } from "../../services/Api";
import Toast from "react-native-toast-message";
import HeaderTextSkeleton from "../../skeleton/HeaderTextSkeleton";
import StoryCardSkeleton from "../../skeleton/StoryCardSkeleton";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Story {
  id: string;
  name: string;
  age: string;
  images: string;
  category: string;
  main_description: string;
  like: number;
  shares: number;
  daysAgo: string;
  badge?: string;
  before_text?: string;
  after_text?: string;
  main_tag: string;
  story_title: string;
  sub_title: string;
  created_at: string;
  like_count:number;
}
const Stories = ({ navigation }: any) => {
  const [storiesData, setStoriesData] = useState<Story[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();
const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    getStories();
  }, []);
const onRefresh = async () => {
  try {
    setRefreshing(true);
    await getStories();
  } catch (error) {
    console.log("Refresh error:", error);
  } finally {
    setRefreshing(false);
  }
};
  const getStories = async () => {
    try {
      setLoading(true);

      const res = await GET("/get-stories", {}, true);

      console.log("stories res", res);

      if (res?.data?.status === 1) {
        setStoriesData(res.data.data);
      }
    } catch (error) {
      console.log("getStories error:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleLike = async (id: any) => {
    try {
      const currentItem = storiesData.find((item) => item.id === id);

      const isLiking = currentItem?.like === 0;

      const res = await POST("/get-stories-like", { post_id: id }, true);

      if (res?.data?.status === 1) {
        Toast.show({
          type: "success",
          text1: isLiking ? "Liked successfully" : "Like removed successfully",
        });
        getStories();
        setStoriesData((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  like: item.like === 1 ? 0 : 1,
                }
              : item
          )
        );
      }
    } catch (err) {
      console.log("Like error", err);
    }
  };
  // const handleLike = async (id: any) => {
  //   try {
  //     const res = await POST('/get-stories-like', { post_id: id }, true);

  //     console.log("stories=======", res);

  //     if (res?.data?.status === 1) {
  //       Toast.show({
  //                 type: "success",
  //                 text1: "Like successfully",
  //               });
  //       setStoriesData((prev) =>
  //         prev.map((item) =>
  //           item.id === id
  //             ? {
  //                 ...item,
  //                 like: item.like === 1 ? 0 : 1,
  //               }
  //             : item
  //         )
  //       );
  //     }
  //   } catch (err) {
  //     console.log('Like error', err);
  //   }
  // };
  const getDaysAgo = (dateString: string) => {
    const createdDate = new Date(dateString.replace(" ", "T"));
    const now = new Date();

    const diffTime = now.getTime() - createdDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  };
  const handleShare = async () => {
    try {
      await Share.share({
        message: "Check out this amazing story!",
        url: "https://your-link.com",
        title: "Share Story",
      });
    } catch (error) {
      console.log("Share error:", error);
    }
  };

  const renderStoryCard = ({ item }: { item: Story }) => {
    const isExpanded = expandedId === item.id;
    const isLongText = item.main_description.length > 20;

    return (
      <View style={styles.storyCard}>
        <ImageBackground
          source={{ uri: item.images }}
          style={styles.storyImage}
          imageStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
        >
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.6)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.imageOverlay}
          >
            <View style={styles.badgeContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.before_text}</Text>
              </View>
            </View>

            <View
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                marginLeft: 30,
              }}
            >
              <View
                style={{
                  backgroundColor: "#37755F",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 30,
                  maxWidth: 120,
                }}
              >
                <Text style={styles.badgeText}>{item.after_text}</Text>
              </View>
            </View>

            <View style={styles.personInfo}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Text style={styles.personName}>{item.story_title}</Text>
                  <Text style={styles.personAge}>{item.sub_title}</Text>
                </View>

                <View style={styles.categoryTag}>
                  <Text style={styles.categoryText}>{item.main_tag}</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* Card Content */}
        <View style={styles.cardContent}>
          {/* <Text style={styles.descriptionText}>{item.main_description}</Text> */}
          <Text style={styles.descriptionText}>
            {isExpanded || !isLongText
              ? item.main_description + " "
              : item.main_description.slice(0, 100) + "... "}

            {isLongText && (
              <Text
                onPress={() => setExpandedId(isExpanded ? null : item.id)}
                style={{ color: "#FF6600", fontWeight: "600" }}
              >
                {isExpanded ? "See less" : "See more"}
              </Text>
            )}
          </Text>
          {/* Interactions */}
          <View style={styles.interactions}>
            {/* <View style={styles.interactionItem}>
            <Image source={Images.like }style={{height:16,width:18,tintColor:'black'}}/>
            <Text style={styles.interactionText}>{item.like}</Text>
          </View> */}
            <TouchableOpacity
              style={styles.interactionItem}
              onPress={() => handleLike(item.id)}
            >
              {/* <Image
                source={Images.like}
                style={{
                  height: 16,
                  width: 18,
                  tintColor: item.like === 1 ? "red" : "black",
                  // tintColor: item.like > 0 ? 'red' : 'black', // optional UI feedback
                }}
              /> */}
              <Image
                source={item.like === 1 ? Images.fillheart : Images.heartborder}
                style={{ height: 16, width: 18 }}
              />
              <Text
                style={[
                  styles.interactionText,
                  { color: item.like === 1 ? "red" : "#000" },
                ]}
              >
                {item.like_count}
              </Text>
              {/* <Text style={styles.interactionText}>{item.like}</Text> */}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleShare}
              style={styles.interactionItem}
            >
              <Image
                source={Images.share}
                style={{ height: 16, width: 18, tintColor: "black" }}
              />
              <Text style={styles.interactionText}>Share</Text>
            </TouchableOpacity>

            <Text style={styles.daysAgoText}>
              {" "}
              {getDaysAgo(item.created_at)}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ff7f5c" />

      <View style={styles.header}>
        <View style={styles.headerContent}>
          {loading ? (
            <HeaderTextSkeleton />
          ) : (
            <>
           <View style={{ flexDirection: "row", alignItems: "center" }}>
  
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <Image
      source={Images.back}
      style={{ tintColor: "#fff", height: 20, width: 20 }}
    />
  </TouchableOpacity>

  <View style={{ flexDirection: "row", alignItems: "center", marginLeft: 10 }}>
    <Image
      source={Images.sparkle}
      style={{ height: 17, width: 17 }}
    />
    <Text style={[styles.headerSubtitle, { marginLeft: 5 }]}>
      Real Stories, Real Change
    </Text>
  </View>

</View>
              <Text style={[styles.headerTitle,{paddingLeft:insets.left+30}]}>Impact Stories</Text>
              <Text style={[styles.headerSubtitle,{paddingLeft:insets.left+30}]}>
                See how your contributions changed lives
              </Text>
            </>
          )}
        </View>
      </View>

      {/* ✅ ONLY FLATLIST */}
      {loading ? (
        <StoryCardSkeleton />
      ) : (
        <FlatList
          data={storiesData}
          renderItem={renderStoryCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
           refreshControl={
    <RefreshControl 
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#2A9179"]}
      tintColor="#2A9179"
    />
  }
        />
      )}
    </View>
  );
};

export default Stories;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  header: {
    backgroundColor: "#2A9179",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 20,
  },
  headerContent: {
    marginTop: 10,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    color: "#fff",
    fontFamily: "Poppins-Bold",
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "Poppins-Regular",
  },

  scrollView: {
    flex: 1,
    backgroundColor: "#f3e7e3",
  },
  flatList: {
    flex: 1,
    backgroundColor: "#f3e7e3",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
    gap: 16,
  },

  storyCard: {
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  storyImage: {
    height: 280,
    width: "100%",
  },
  imageOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
    marginTop: 20,
  },

  badgeContainer: {
    position: "absolute",
    top: 12,
    left: 0,
    marginLeft: 30,
  },

  badge: {
    backgroundColor: "red",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 30,
    maxWidth: 120,
  },

  badgeText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },

  // Person Info
  personInfo: {
    marginTop: 12,
    backgroundColor: "#00000033",
    padding: 15,
    borderRadius: 20,
  },
  personName: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
    color: "#fff",
    maxWidth: 150,
    marginBottom: 2,
  },
  personAge: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 8,
  },

  categoryTag: {
    backgroundColor: "rgba(255, 110, 49, 0.9)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: "flex-start",
    width: 100,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },

  // Card Content
  cardContent: {
    padding: 16,
    backgroundColor: "#fff",
  },

  descriptionText: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#4C4C4C",
    lineHeight: 19,
    marginBottom: 14,
  },

  // Interactions
  interactions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E8E8E8",
  },

  interactionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  interactionIcon: {
    fontSize: 16,
  },
  interactionText: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#000000",
  },

  daysAgoText: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#999",
  },
});
