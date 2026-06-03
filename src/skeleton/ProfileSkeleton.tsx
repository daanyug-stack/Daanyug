import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e8e8e8", "#f2f2f2", "#e8e8e8"];

const ProfileSkeleton = () => {
  return (
    <View style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.backBtn}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.title}
          shimmerColors={shimmerColors}
        />
      </View>

      {/* Profile Image */}
      <View style={styles.profileContainer}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.profileImage}
          shimmerColors={shimmerColors}
        />
      </View>

      {/* Info Box */}
      <View style={styles.infoBox}>
        {[1,2,3,4,5,6].map((_, i) => (
          <ShimmerPlaceHolder
            key={i}
            LinearGradient={LinearGradient}
            style={styles.line}
            shimmerColors={shimmerColors}
          />
        ))}
      </View>

      {/* Button */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.button}
        shimmerColors={shimmerColors}
      />
    </View>
  );
};

export default ProfileSkeleton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f3e7e3",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 30,
    gap: 20,
  },

  backBtn: {
    width: 22,
    height: 22,
    borderRadius: 6,
  },

  title: {
    width: 180,
    height: 20,
    borderRadius: 6,
  },

  profileContainer: {
    alignItems: "center",
    marginVertical: 20,
  },

  profileImage: {
    width: 99,
    height: 99,
    borderRadius: 50,
  },

  infoBox: {
    borderRadius: 12,
    padding: 20,
    backgroundColor: "#fff",
  },

  line: {
    height: 14,
    borderRadius: 6,
    marginBottom: 12,
    width: "100%",
  },

  button: {
    height: 50,
    borderRadius: 10,
    marginTop: 30,
  },
});