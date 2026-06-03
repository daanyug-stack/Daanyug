import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ['#e8e8e8', '#f2f2f2', '#e8e8e8'];

const DonateSkeleton = () => {
  return (
    <View style={{ flex: 1 }}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          
          {/* STEPS */}
          <View style={styles.stepRow}>
            <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.circle} shimmerColors={shimmerColors} />
            <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.line} shimmerColors={shimmerColors} />
            <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.circle} shimmerColors={shimmerColors} />
          </View>

          {/* TITLE */}
          <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.title} shimmerColors={shimmerColors} />

          {/* SUBTITLE */}
          <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.subtitle} shimmerColors={shimmerColors} />
        </View>
      </View>

      {/* BODY */}
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* LABEL */}
        <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.label} shimmerColors={shimmerColors} />

        {/* CARDS ROW */}
        <View style={styles.row}>
          {[1,2,3].map((_, i) => (
            <ShimmerPlaceHolder
              key={i}
              LinearGradient={LinearGradient}
              style={styles.card}
              shimmerColors={shimmerColors}
            />
          ))}
        </View>

        {/* INPUT */}
        <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.input} shimmerColors={shimmerColors} />

        {/* SMALL TEXT */}
        <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.smallText} shimmerColors={shimmerColors} />

        {/* IMPACT BOX */}
        <View style={styles.impactBox}>
          <View style={styles.impactHeader}>
            <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.impactIcon} shimmerColors={shimmerColors} />
            <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.impactTitle} shimmerColors={shimmerColors} />
          </View>

          {[1,2,3].map((_, i) => (
            <View key={i} style={styles.impactRow}>
              <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.dot} shimmerColors={shimmerColors} />
              <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.impactText} shimmerColors={shimmerColors} />
            </View>
          ))}
        </View>

        {/* BUTTON */}
        <ShimmerPlaceHolder LinearGradient={LinearGradient} style={styles.button} shimmerColors={shimmerColors} />

      </ScrollView>
    </View>
  );
};

export default DonateSkeleton;
const styles = StyleSheet.create({
  header: {
    backgroundColor: "#FFA78112",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 20,
  },
  headerContent: {
    marginTop: 10,
    paddingHorizontal: 20,
  },

  stepRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  circle: {
    width: 45,
    height: 45,
    borderRadius: 30,
  },
  line: {
    width: 50,
    height: 3,
    marginHorizontal: 5,
    borderRadius: 2,
  },

  title: {
    width: 180,
    height: 22,
    borderRadius: 6,
    marginTop: 20,
  },
  subtitle: {
    width: 220,
    height: 14,
    borderRadius: 6,
    marginTop: 8,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f3e7e3",
  },

  label: {
    width: 120,
    height: 14,
    borderRadius: 6,
    marginTop: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },

  card: {
    width: 100,
    height: 112,
    borderRadius: 12,
  },

  input: {
    width: "100%",
    height: 55,
    borderRadius: 10,
    marginTop: 20,
  },

  smallText: {
    width: 120,
    height: 10,
    borderRadius: 6,
    marginTop: 10,
  },

  impactBox: {
    marginTop: 24,
    borderRadius: 16,
    padding: 20,
  },

  impactHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  impactIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 12,
  },

  impactTitle: {
    width: 160,
    height: 16,
    borderRadius: 6,
  },

  impactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 10,
  },

  impactText: {
    width: "80%",
    height: 12,
    borderRadius: 6,
  },

  button: {
    width: "100%",
    height: 50,
    borderRadius: 12,
    marginTop: 30,
    marginBottom: 40,
  },
});