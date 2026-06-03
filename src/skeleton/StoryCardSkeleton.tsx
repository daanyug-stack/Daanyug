import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e8e8e8", "#f2f2f2", "#e8e8e8"];

const StoryCardSkeleton = () => {
  return (
    <View style={styles.card}>
      
      {/* IMAGE AREA */}
      <View style={styles.imageContainer}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.image}
          shimmerColors={shimmerColors}
        />

        {/* BEFORE TAG */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.badgeLeft}
          shimmerColors={shimmerColors}
        />

        {/* AFTER TAG */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.badgeRight}
          shimmerColors={shimmerColors}
        />

        {/* TITLE OVERLAY */}
        <View style={styles.overlay}>
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.name}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.sub}
            shimmerColors={shimmerColors}
          />
        </View>
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.desc}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.descShort}
          shimmerColors={shimmerColors}
        />

        {/* ACTION ROW */}
        <View style={styles.row}>
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.small}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.small}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.small}
            shimmerColors={shimmerColors}
          />
        </View>
      </View>
    </View>
  );
};

export default StoryCardSkeleton;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
    marginBottom: 16,
    marginHorizontal:16,
    marginTop:20
  },

  imageContainer: {
    height: 280,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  badgeLeft: {
    position: "absolute",
    top: 12,
    left: 20,
    width: 80,
    height: 22,
    borderRadius: 20,
  },

  badgeRight: {
    position: "absolute",
    top: 12,
    right: 20,
    width: 80,
    height: 22,
    borderRadius: 20,
  },

  overlay: {
    position: "absolute",
    bottom: 16,
    left: 16,
  },

  name: {
    width: 140,
    height: 18,
    borderRadius: 6,
    marginBottom: 6,
  },

  sub: {
    width: 100,
    height: 12,
    borderRadius: 6,
  },

  content: {
    padding: 16,
  },

  desc: {
    width: "100%",
    height: 14,
    borderRadius: 6,
    marginBottom: 8,
  },

  descShort: {
    width: "80%",
    height: 14,
    borderRadius: 6,
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  small: {
    width: 70,
    height: 14,
    borderRadius: 6,
  },
});