import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  StatusBar,
  Animated,
} from "react-native";
import React, { useState, useEffect } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Images } from "../../common/images";

const SuccessFull = ({ navigation, route }: any) => {
  const [scaleAnim] = React.useState(new Animated.Value(0));
  const [opacityAnim] = React.useState(new Animated.Value(0));
  const { amount, people } = route.params;
  console.log("route", people);

  useEffect(() => {
    // Animate success icon on mount
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const handleBackToHome = () => {
    navigation.navigate("Home");
  };

  const handleDonateAgain = () => {
    navigation.navigate("Home", {
      screen: "Tabs",
      params: {
        screen: "Donate",
      },
    });
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#E8F5F0" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={{
            backgroundColor: "#fff",
            marginHorizontal: 10,
            paddingHorizontal: 20,
            borderRadius: 30,
          }}
        >
          {/* Success Icon Container */}
          <Animated.View
            style={[
              styles.iconContainer,
              {
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
              },
            ]}
          >
            <View style={styles.successIconBg}>
              <Image
                source={Images.sparkle} // success/check icon
                style={styles.successIcon}
                resizeMode="contain"
              />
            </View>
          </Animated.View>

          {/* Main Text */}
          <Text style={styles.mainText}>
            You helped{" "}
            <Text style={styles.boldText}>
              {people && people > 0 ? `${people} people` : "people"}
            </Text>
          </Text>

          {/* Heart Icon */}
          <Text style={styles.heartIcon}>❤️</Text>

          {/* Description */}
          <Text style={styles.description}>
            Your generous contribution will directly impact someone's life.
            You're making the world a better place!
          </Text>

          {/* Contribution Card */}
          <View style={styles.contributionCard}>
            <LinearGradient
              colors={["#FEF5F0", "#FEF5F0"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardGradient}
            >
              {/* Dashed Border */}

              {/* Card Content */}
              <View style={styles.cardContent}>
                <Text style={styles.cardAmount}>₹{amount}</Text>

                <Text style={styles.cardSubtext}>
                  {people && people > 0
                    ? `Will provide ${people} meals today`
                    : "Your donation will help people"}
                </Text>
              </View>

              {/* Score Badge */}
            </LinearGradient>
          </View>
          <View style={styles.scoreBadge}>
            <Text style={styles.scoreText}>You Get 450 Score</Text>
            <Image
              source={Images.coin} // or your badge icon
              style={styles.badgeIcon}
              resizeMode="contain"
            />
          </View>
        </View>
        {/* Buttons Container */}
        <View style={styles.buttonsContainer}>
          {/* Back to Home Button */}
          <TouchableOpacity
            style={styles.outlineButton}
            onPress={handleBackToHome}
          >
            <Text style={styles.outlineButtonText}>Back to Home</Text>
          </TouchableOpacity>

          {/* Donate Again Button */}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleDonateAgain}
          >
            <LinearGradient
              colors={["#FF6E31", "#f2c6ae"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.primaryButtonText}>Donate Again</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

export default SuccessFull;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5F0",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    justifyContent: "center",
  },

  // Success Icon
  iconContainer: {
    alignItems: "center",
    marginBottom: 24,
    marginTop: 30,
  },
  successIconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 110, 49, 0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  successIcon: {
    width: 48,
    height: 48,
    tintColor: "#FF6E31",
  },

  // Main Text
  mainText: {
    fontSize: 24,
    fontFamily: "Poppins-Regular",
    color: "#4C4C4C",
    textAlign: "center",
    marginBottom: 2,
    lineHeight: 32,
  },
  boldText: {
    fontFamily: "Poppins-Bold",
    color: "#FF6E31",
  },

  // Heart
  heartIcon: {
    fontSize: 32,
    textAlign: "center",
    marginBottom: 16,
  },

  // Description
  description: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#7C7A7A",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 32,
  },

  // Contribution Card
  contributionCard: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 32,
    borderWidth: 2,
    borderColor: "#E0D4CC",
  },
  cardGradient: {
    padding: 20,
  },
  dashedBorder: {
    borderTopWidth: 2,
    borderTopColor: "#D9D9D9",
    borderStyle: "dashed",
    marginBottom: 16,
  },
  cardContent: {
    alignItems: "center",
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#7C7A7A",
    marginBottom: 8,
  },
  cardAmount: {
    fontSize: 32,
    fontFamily: "Poppins-Bold",
    color: "#FF6E31",
    marginBottom: 4,
  },
  cardSubtext: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#7C7A7A",
  },

  scoreBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 20,
    // paddingTop: 16,
    // borderTopWidth: 1,
    // borderTopColor: '#E0D4CC',
    // gap: 6,
  },
  badgeIcon: {
    width: 16,
    height: 16,
    // tintColor: '#FF6E31',
  },
  scoreText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
  },

  // Buttons
  buttonsContainer: {
    gap: 12,
    marginTop: 20,
  },
  outlineButton: {
    borderWidth: 2,
    borderColor: "#E0D4CC",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    marginHorizontal: 50,
  },
  outlineButtonText: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#4C4C4C",
  },
  primaryButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginHorizontal: 50,
  },
  buttonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#fff",
  },
});
