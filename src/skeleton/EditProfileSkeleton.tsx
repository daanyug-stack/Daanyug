import React from "react";
import { View, StyleSheet } from "react-native";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const shimmerColors = ["#E1E9EE", "#F2F8FC", "#E1E9EE"];

const EditProfileSkeleton = () => {
  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.back}
          shimmerColors={shimmerColors}
        />
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.title}
          shimmerColors={shimmerColors}
        />
      </View>

      {/* PROFILE */}
      <View style={styles.profileContainer}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.profileImage}
          shimmerColors={shimmerColors}
        />

        <View style={styles.cameraWrapper}>
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={styles.camera}
            shimmerColors={shimmerColors}
          />
        </View>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        {[1, 2, 3, 4, 5, 6].map((_, i) => (
          <ShimmerPlaceHolder
            key={i}
            LinearGradient={LinearGradient}
            shimmerColors={shimmerColors}
            style={styles.input}
          />
        ))}
      </View>

      {/* BUTTON */}
      <View style={{ marginTop: 40 }}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          shimmerColors={shimmerColors}
          style={styles.button}
        />
      </View>
    </View>
  );
};

export default EditProfileSkeleton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3e7e3",
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 30,
    gap: 20,
  },

  back: {
    width: 22,
    height: 22,
    borderRadius: 4,
  },

  title: {
    width: 170,
    height: 24,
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

  cameraWrapper: {
    position: "absolute",
    bottom: 0,
    right: 80, // EXACT match
  },

  camera: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },

  form: {
    gap: 12,
      width: '100%', // ✅ add this (safe)

  },

  input: {
    height: 50,
    borderRadius: 12,
    width:'100%',
      alignSelf: 'stretch', 

  },

  button: {
    height: 50,
    borderRadius: 12,
        width:'100%',

  },
});