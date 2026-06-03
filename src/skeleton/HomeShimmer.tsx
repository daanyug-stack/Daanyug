import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const shimmerColors = ['#e8e8e8', '#f2f2f2', '#e8e8e8'];

const HomeShimmer = () => {
      const insets = useSafeAreaInsets();
     
  return (
    <View style={[styles.container,{marginTop:insets.top+40}]}>
      
      {/* Greeting */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.greeting}
        shimmerColors={shimmerColors}
      />

      {/* Sub text */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.subText}
        shimmerColors={shimmerColors}
      />

      {/* Banner */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.banner}
        shimmerColors={shimmerColors}
      />

      {/* Quick actions */}
      <View style={styles.row}>
        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.card}
          shimmerColors={shimmerColors}
        />

        <ShimmerPlaceHolder
          LinearGradient={LinearGradient}
          style={styles.card}
          shimmerColors={shimmerColors}
        />
      </View>

      {/* Volunteer */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={styles.volunteer}
        shimmerColors={shimmerColors}
      />

    </View>
  );
};

export default HomeShimmer;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  greeting: {
    width: 150,
    height: 25,
    borderRadius: 6,
    marginBottom: 10,
  },

  subText: {
    width: 220,
    height: 18,
    borderRadius: 6,
    marginBottom: 20,
  },

  banner: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    height: 150,
    borderRadius: 16,
  },

  volunteer: {
    width: '100%',
    height: 100,
    borderRadius: 16,
    marginTop: 20,
  },
});