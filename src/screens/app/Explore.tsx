import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  RefreshControl,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import SearchInput from "../../component/SearchInput";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../common/images";
import { GET, POST } from "../../services/Api";
import HeaderTextSkeleton from "../../skeleton/HeaderTextSkeleton";
import ExploreShimmer from "../../skeleton/ExploreShimmer";
import { useFocusEffect } from "@react-navigation/native";

interface Campaign {
  id: number;
  category_id: number;
  category_name: string;
  title: string;
  campaign_image: string;
  start_date: string;
  end_date: string;
  remaining_days: number;
  campaign_target: string;
  locations: string;
  descriptions: string;
  created_at: string;
  
}

const Explore = ({navigation,route}:any) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);
  const [filteredCampaigns, setFilteredCampaigns] = useState<Campaign[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  // useEffect(() => {
  //   getCampaigns();
  // }, []);
  const onRefresh = async () => {
  try {
    setRefreshing(true);
    setSearchQuery("");
    await getCampaigns();
  } catch (error) {
    console.log("Refresh Error:", error);
  } finally {
    setRefreshing(false);
  }
};
  useEffect(() => {
  if (!searchQuery.trim()) {
    setFilteredCampaigns(campaigns);
    return;
  }

  const query = searchQuery.toLowerCase();

  const filtered = campaigns.filter((item) => {
    const title = item.title?.toLowerCase() || "";
    const location = item.locations?.toLowerCase() || "";

    return title.includes(query) || location.includes(query);
  });

  setFilteredCampaigns(filtered);
}, [searchQuery, campaigns]);
useFocusEffect(
  useCallback(() => {
    setSearchQuery("");
        getCampaigns();
 
  }, [])
);
  const getCampaigns = async (search = "") => {
    try {
      setLoading(true);

      const res = await POST("/getCampaigns", { search }, true);
      if (res?.data?.status === 1) {
        setCampaigns(res.data.data);
          setFilteredCampaigns(res.data.data);

      } else {
        setCampaigns([]);
          setFilteredCampaigns([]);

      }
    } catch (err) {
      console.log("Get campaigns error:", err);
    } finally {
      setLoading(false);
    }
  };
const formatAmount = (num: number) => {
  if (!num) return "₹0";

  if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`; // Crores
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;     // Lakhs
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}k`;         // Thousands

  return `₹${num}`;
};



  const renderCampaignCard = ({ item }: { item: Campaign }) =>{
    const target = Number(item.campaign_target || 0);
const raised = Number(item.total_amount || 0);

const percentage = target > 0 ? Math.min((raised / target) * 100, 100) : 0;
    return (
    <View
      style={[
        styles.campaignCard,
        // selectedCampaign === item.id && styles.campaignCardSelected,
      ]}
      // onPress={() => setSelectedCampaign(item.id)}
    >
      <View style={styles.campaignImageContainer}>
        <Image
          source={{ uri: item.campaign_image }}
          style={styles.campaignImage}
          resizeMode="cover"
        />

        <View style={styles.tagContainer}>
          <LinearGradient
            colors={["#FF5F00", "#DE3F00"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.tag}
          >
            <Text style={styles.tagText}>{item.category_name}</Text>
          </LinearGradient>
        </View>

        <View style={styles.locationBadge}>
          <Image source={Images.location} style={{ height: 23, width: 23 }} />
          <Text style={styles.locationBadgeText}>{item.locations}</Text>
        </View>
      </View> 

      <View style={styles.campaignInfo}>
        <Text style={styles.campaignTitle}>{item.title}</Text>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.statusLabel}>Raised</Text>
<Text style={styles.percentageText}>
  {percentage.toFixed(0)}%
</Text>        </View>

    <View style={styles.progressBar}>
  <View
    style={[
      styles.progressFill,
      { width: `${percentage}%` },
    ]}
  />
</View>
        <View style={styles.progressContainer}>
          <View style={styles.progressLeft}>
<Text style={styles.raisedAmount}>
  {formatAmount(item.total_amount)}
</Text>   
         {/* <Text style={styles.goalText}>of {item.goal} goal</Text> */}
          </View>
<Text style={styles.goalText}>
  of {formatAmount(target)} goal
</Text>        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            {/* <Text style={styles.statIcon}>👥</Text> */}
            <Image source={Images.donor} style={{height:14,width:14,tintColor:'#5F5F5F'}}/>
            <Text style={styles.statText}>{item.people} donors</Text>
          </View>
          <View style={styles.statItem}>
            <Image source={Images.time} style={{height:14,width:14,tintColor:'#5F5F5F'}}/>
            <Text style={styles.statText}>{item.remaining_days} days left</Text>
          </View>
        </View>

        {/* Contribute Button */}
        <TouchableOpacity style={styles.contributeButton}
        onPress={() =>
    navigation.navigate('Donate', {
    campaignId: item.id,
  category_name: item.category_name,

    })
  }
        >
          <Image source={Images.like} style={{ width: 21, height: 18 }} />
          <Text style={styles.contributeButtonText}>Contribute Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ff7f5c" />

      {/* Orange Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>

        {loading ? (
  <HeaderTextSkeleton />
) : (
  <>
    <TouchableOpacity 
        onPress={() => navigation.goBack()}  
        style={{ position: "absolute", left: 5, top: 10, zIndex: 1 }}
      >
        <Image
          source={Images.back}
          style={{ tintColor: "#fff", height: 20, width: 20 }}
        />
      </TouchableOpacity>
      <View style={{paddingLeft:40,width:'90%'}}>
    <Text style={styles.headerTitle}>Explore Campaigns</Text>
    <Text style={styles.headerSubtitle}>Support causes that matter</Text>

    <SearchInput
      value={searchQuery}
      onChangeText={setSearchQuery}
      placeholder="Search campaigns..."
      onClear={() => setSearchQuery("")}
      
    />
    </View>
  </>
)}
         
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#FF7034"]}
      tintColor="#FF7034" 
    />
  }
      >
        <View style={styles.campaignsContainer}>
           {loading ? (
    <ExploreShimmer />
  ) : (
          // <FlatList
          //   // data={campaigns} 
          //   data={filteredCampaigns}
          //   renderItem={renderCampaignCard}
          //   keyExtractor={(item) => item.id.toString()}
          //   scrollEnabled={false}
          //   nestedScrollEnabled={false}
          // /> 
           <>
      <FlatList
        data={filteredCampaigns}
        renderItem={renderCampaignCard}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
      />

      {!loading && filteredCampaigns.length === 0 && (
  <View
    style={{
      alignItems: "center",
      justifyContent: "center",
      marginTop: 40,
    }}
  >
    <Image
      source={Images.search}
      style={{
        height: 50,
        width: 50,
        marginBottom: 10,
        tintColor: "#ccc", 
      }}
      resizeMode="contain"
    />

    <Text
      style={{
        fontSize: 14,
        color: "#777",
        fontFamily: "Poppins-Medium",
        textAlign: "center",
      }}
    >
      No campaigns found for "{searchQuery}"
    </Text>
  </View>
)}
    </>
  )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  header: {
    backgroundColor: "#FF7034",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 20,
  },
  headerContent: {
    marginTop: 10,
    flexDirection:'row',
},
  headerTitle: {
    fontSize: 24,
    color: "#fff",
    fontFamily: "Poppins-Bold",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "Poppins-Regular",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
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
  },
  campaignsSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  contributeButton: {
    backgroundColor: "#FF7034",
    borderRadius: 15,
    paddingVertical: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#FF7034",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  contributeIcon: {
    fontSize: 14,
  },
  contributeButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  raisedAmount: {
    fontSize: 16,
    fontWeight: "700",
    color: "#5D5D5D",
  },
  goalText: {
    fontSize: 11,
    color: "#A39F9F",
    fontWeight: "500",
  },
  percentageText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#A39F9F",
    fontFamily: "Poppins-Medium",
  },
  progressBar: {
    height: 7,
    backgroundColor: "#f0f0f0",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 12,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FF7034",
    borderRadius: 3,
  },

  statusLabel: {
    fontSize: 11,
    color: "#8B8B8B",
    fontWeight: "600",
    marginBottom: 8,
    fontFamily: "Poppins-Medium",

    // textTransform: 'uppercase',
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressLeft: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },

  locationBadge: {
    position: "absolute",
    bottom: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  locationBadgeIcon: {
    fontSize: 12,
  },
  locationBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "500",
    fontFamily: "Poppins-SemiBold",
  },
  urgentBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#ff6b6b",
    justifyContent: "center",
    alignItems: "center",
  },
  urgentIcon: {
    fontSize: 16,
  },

  campaignCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  campaignCardSelected: {
    borderWidth: 2,
    borderColor: "#FF7034",
  },
  campaignImageContainer: {
    position: "relative",
    height: 200,
    backgroundColor: "#e0e0e0",
  },
  campaignImage: {
    width: "100%",
    height: "100%",
  },
  tagContainer: {
    position: "absolute",
    top: 12,
    left: 12,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start", // 👈 important for proper width
  },

  tagText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },
  campaignInfo: {
    padding: 16,
    backgroundColor: "#fff",
  },
  campaignTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 8,
    fontFamily: "Poppins-SemiBold",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  locationIcon: {
    fontSize: 14,
  },
  locationText: {
    fontSize: 12,
    color: "#666",
  },
  selectAmountSection: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  tabsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
    justifyContent: "flex-end",
  },
  tab: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  tabActive: {
    backgroundColor: "#ff7f5c",
    borderColor: "#ff7f5c",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#999",
  },
  tabTextActive: {
    color: "#fff",
  },
  selectAmountTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },
  selectAmountSubtitle: {
    fontSize: 13,
    color: "#666",
    marginBottom: 16,
  },
  chooseAmountLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  amountBoxesContainer: {
    marginBottom: 20,
  },
  amountBoxRow: {
    gap: 12,
    marginBottom: 12,
  },
  amountBox: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    minHeight: 100,
  },
  amountBoxSelected: {
    backgroundColor: "#fff5f2",
    borderColor: "#ff7f5c",
  },
  amountValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },
  amountValueSelected: {
    color: "#ff7f5c",
  },
  amountLabel: {
    fontSize: 12,
    color: "#999",
    fontWeight: "500",
  },
  amountLabelSelected: {
    color: "#ff7f5c",
  },
  customAmountLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },
  customAmountContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  checkboxUnchecked: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  checkmark: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  customAmountInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#333",
    backgroundColor: "#fff",
  },
  customAmountHelper: {
    fontSize: 11,
    color: "#ff9566",
    marginBottom: 20,
    fontWeight: "500",
  },
  impactSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  impactIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ff7f5c",
    justifyContent: "center",
    alignItems: "center",
  },
  impactIcon: {
    fontSize: 24,
  },
  impactTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  campaignsContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    paddingBottom: 12,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statIcon: {
    fontSize: 14,
  },
  statText: {
    fontSize: 11,
    color: "#666",
    fontWeight: "500",
    fontFamily:'Poppins-Medium'
  },
});
