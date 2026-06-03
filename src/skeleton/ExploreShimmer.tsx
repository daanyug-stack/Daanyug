import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e8e8e8", "#f2f2f2", "#e8e8e8"];

const SkeletonCard = () => {
  return (
    <View style={styles.card}>
      
      {/* IMAGE CONTAINER */}
      <View style={styles.imageContainer}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.image}
          shimmerColors={shimmerColors}
        />

        {/* TAG */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.tag}
          shimmerColors={shimmerColors}
        />

        {/* LOCATION */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.location}
          shimmerColors={shimmerColors}
        />
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        
        {/* TITLE */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.title}
          shimmerColors={shimmerColors}
        />

        {/* RAISED + % */}
        <View style={styles.rowBetween}>
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.smallText}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.smallText}
            shimmerColors={shimmerColors}
          />
        </View>

        {/* PROGRESS BAR */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.progress}
          shimmerColors={shimmerColors}
        />

        {/* AMOUNT */}
        <View style={styles.rowBetween}>
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.amount}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.amount}
            shimmerColors={shimmerColors}
          />
        </View>

        {/* STATS */}
        <View style={styles.rowBetween}>
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.stat}
            shimmerColors={shimmerColors}
          />
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.stat}
            shimmerColors={shimmerColors}
          />
        </View>

        {/* BUTTON */}
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.button}
          shimmerColors={shimmerColors}
        />

      </View>
    </View>
  );
};

const ExploreShimmer = () => {
  return (
    <FlatList
      data={[1, 2, 3, 4]}
      keyExtractor={(item) => item.toString()}
      renderItem={() => <SkeletonCard />}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{  }}
    />
  );
};

export default ExploreShimmer;
const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
    
  },

  imageContainer: {
    height: 200,
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  tag: {
    position: "absolute",
    top: 12,
    left: 12,
    width: 80,
    height: 20,
    borderRadius: 6,
  },

  location: {
    position: "absolute",
    bottom: 12,
    left: 12,
    width: 120,
    height: 18,
    borderRadius: 6,
  },

  content: {
    padding: 16,
  },

  title: {
    width: "70%",
    height: 18,
    borderRadius: 6,
    marginBottom: 10,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  smallText: {
    width: 60,
    height: 12,
    borderRadius: 6,
  },

  progress: {
    width: "100%",
    height: 7,
    borderRadius: 6,
    marginBottom: 12,
  },

  amount: {
    width: 80,
    height: 14,
    borderRadius: 6,
  },

  stat: {
    width: 100,
    height: 14,
    borderRadius: 6,
  },

  button: {
    width: "100%",
    height: 45,
    borderRadius: 15,
    marginTop: 10,
  },
});