import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e0e0e0", "#f5f5f5", "#e0e0e0"];

const AboutSkeleton = () => {
  return (
    <View style={styles.container}>
      {[...Array(20)].map((_, i) => (
        <ShimmerPlaceHolder
          key={i}
          LinearGradient={LinearGradient}
          shimmerColors={shimmerColors}
          style={[
            styles.line,
            {
              width: i % 3 === 0 ? "100%" : i % 3 === 1 ? "90%" : "95%",
            },
          ]}
        />
      ))}
    </View>
  );
};

export default AboutSkeleton;

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  line: {
    height: 14,
    borderRadius: 6,
  },
});