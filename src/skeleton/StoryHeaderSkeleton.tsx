import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e8e8e8", "#f2f2f2", "#e8e8e8"];

const StoryHeaderSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* small subtitle */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.smallLine}
        shimmerColors={shimmerColors}
      />

      {/* title */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.title}
        shimmerColors={shimmerColors}
      />

      {/* subtitle */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.subtitle}
        shimmerColors={shimmerColors}
      />
    </View>
  );
};

export default StoryHeaderSkeleton;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    gap: 10,
  },
  smallLine: {
    width: 140,
    height: 14,
    borderRadius: 6,
  },
  title: {
    width: 200,
    height: 24,
    borderRadius: 6,
  },
  subtitle: {
    width: 260,
    height: 14,
    borderRadius: 6,
  },
});