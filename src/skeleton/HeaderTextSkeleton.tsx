import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e8e8e8", "#f2f2f2", "#e8e8e8"];

const HeaderTextSkeleton = () => {
  return (
    <View style={styles.container}>

      {/* TITLE */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.title}
        shimmerColors={shimmerColors}
      />

      {/* SUBTITLE */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.subtitle}
        shimmerColors={shimmerColors}
      />

      {/* SEARCH BAR */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.search}
        shimmerColors={shimmerColors}
      />

    </View>
  );
};

export default HeaderTextSkeleton;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginBottom: 15,
  },

  title: {
    width: 180,
    height: 22,
    borderRadius: 6,
    marginBottom: 8,
  },

  subtitle: {
    width: 250,
    height: 16,
    borderRadius: 6,
    marginBottom: 12,
  },

  search: {
    width: "100%",
    height: 45, // same as your SearchInput height
    borderRadius: 12,
  },
});