import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#e0e0e0", "#f5f5f5", "#e0e0e0"];

const FaqSkeleton = () => {
  return (
    <View style={styles.container}>
      
      {/* Header */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColors}
        style={styles.header}
      />

      {/* FAQ Cards */}
      {[...Array(5)].map((_, i) => (
        <View key={i} style={styles.card}>
          
          {/* Question line */}
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            shimmerColors={shimmerColors}
            style={styles.question}
          />

          {/* Icon */}
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            shimmerColors={shimmerColors}
            style={styles.icon}
          />
        </View>
      ))}
    </View>
  );
};

export default FaqSkeleton;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 50,
    gap: 16,
  },

  header: {
    width: 140,
    height: 18,
    borderRadius: 6,
    marginBottom: 10,
  },

  card: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  question: {
    width: "80%",
    height: 14,
    borderRadius: 6,
  },

  icon: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },
});