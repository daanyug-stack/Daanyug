import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Image,
} from "react-native";
import { Images } from "./common/images";
import LinearGradient from "react-native-linear-gradient";

const { width, height } = Dimensions.get("window");

const DATA = [
  {
    id: "1",
    title: "Every Child Deserves Food",
    desc: "Millions go to bed hungry every night. Together we can help.",
    image: Images.OnboardingIMg,
  },
  {
    id: "2",
    title: "Community Helping Community",
    desc: "Your small contribution can make a big difference.",
    image: Images.OnboardingImgBg,
  },
];

const Onboarding = ({ navigation }: any) => {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewRef = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  });

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const handleNext = () => {
    if (currentIndex < DATA.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      navigation.navigate("Login"); // 👈 navigate here
    }
  };
  const handleBack = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex - 1,
      });
    }
  };

  const renderItem = ({ item }: any) => {
    return (
      <View style={{ width, height }}>
        <ImageBackground source={item.image} style={styles.image}>
          <LinearGradient
            colors={["#FF3B2F", "#FF7A00"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.badge}
          >
            <Image source={Images.like} style={{ width: 17, height: 16 }} />
            <Text style={styles.badgeText}>The Problem</Text>
          </LinearGradient>

          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.desc}>{item.desc}</Text>
          </View>

          <View style={styles.bottomSection}>
            <View style={styles.dots}>
              {DATA.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    currentIndex === index && styles.activeDot,
                  ]}
                />
              ))}
            </View>

            <View style={{ marginTop: 20 }}>
              {currentIndex === 0 ? (
                <TouchableOpacity onPress={handleNext}>
                  <LinearGradient
                    colors={["#FF6E31", "#FF8A5B"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientButton}
                  >
                    <Text style={styles.btnText}>Next</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ) : (
                <View style={styles.rowButtons}>
                  <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                    <Text style={styles.backText}>Back</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleNext}
                    style={{ width: "45%" }}
                  >
                    <LinearGradient
                      colors={["#FF6E31", "#FF8A5B"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.nextGradient}
                    >
                      <Text style={styles.nextText}>Next</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            {currentIndex === 0 && (
              <TouchableOpacity
                style={{ paddingVertical: 10 }}
                onPress={() => navigation.replace("Login")}
              >
                <Text style={styles.skip}>Skip for now</Text>
              </TouchableOpacity>
            )}
          </View>
        </ImageBackground>
      </View>
    );
  };

  return (
    <FlatList
      ref={flatListRef}
      data={DATA}
      renderItem={renderItem}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      onViewableItemsChanged={onViewRef.current}
      viewabilityConfig={viewConfigRef.current}
    />
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: "100%",
  },

  badge: {
    position: "absolute",
    top: "10%",
    alignSelf: "center",
    backgroundColor: "#FF5A3C",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 32,
    flexDirection: "row",
    gap: 5,
    left: 0,
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  card: {
    position: "absolute",
    bottom: "30%", // 👈 THIS is key (not bottom: 0)
    alignSelf: "center",
    width: "85%",
    backgroundColor: "#18151582",
    padding: 20,
    borderRadius: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    // fontWeight: '700',
    fontFamily: "Poppins-Bold",
    width: "80%",
  },

  desc: {
    color: "#ddd",
    // marginTop: 10,
    fontSize: 15,
    fontFamily: "Poppins-Bold",
  },

  bottomSection: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    // alignItems: 'center',
  },

  dots: {
    flexDirection: "row",
    marginBottom: 15,
    alignSelf: "center",
  },

  dot: {
    width: 8,
    height: 8,
    backgroundColor: "#ccc",
    borderRadius: 4,
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: "#ff7a45",
    width: 47,
    borderRadius: 10,
    height: 9,
  },

  nextBtn: {
    backgroundColor: "#ff7a45",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
  },

  skip: {
    // marginTop: 10,
    color: "#ccc",
    textAlign: "center",
    fontSize: 14,
  },
  gradientButton: {
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginHorizontal: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF6E31",
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.45,
    shadowRadius: 17,
    elevation: 12,
    marginTop: 10,
  },

  /* BACK BUTTON */
  backBtn: {
    width: "45%",
    borderWidth: 1.5,
    borderColor: "#000", // 👈 black border
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },

  btnText: {
    color: "#fff",
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
  },

  rowButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 20,
  },

  /* BACK BUTTON (Border Effect) */
  backGradientBorder: {
    borderRadius: 25,
    padding: 1.5, // 👈 creates gradient border
  },

  backInner: {
    backgroundColor: "#FFFFFF", // match your screen bg
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
  },

  backText: {
    color: "#000",
    fontFamily: "Poppins-SemiBold",
  },

  /* NEXT BUTTON */
  nextGradient: {
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  nextText: {
    color: "#fff",
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
  },
});
