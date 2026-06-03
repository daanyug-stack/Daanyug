import React from 'react';
import { View, StyleSheet } from 'react-native';

const SupportShimmer = () => {
  return (
    <View style={styles.container}>

      {/* Contact Card */}
      <View style={styles.card}>
        <View style={styles.line} />
        <View style={[styles.line, { width: '60%', marginTop: 10 }]} />
      </View>

      {/* Inputs */}
      <View style={styles.input} />
      <View style={styles.input} />
      <View style={styles.input} />

      {/* Message box */}
      <View style={styles.textarea} />

      {/* Button */}
      <View style={styles.button} />

    </View>
  );
};

export default SupportShimmer;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 50,
  },

  card: {
    height: 80,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
    padding: 15,
    marginBottom: 30,
  },

  line: {
    height: 12,
    width: '80%',
    backgroundColor: '#D0D0D0',
    borderRadius: 6,
  },

  input: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
    marginBottom: 15,
  },

  textarea: {
    height: 100,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
    marginBottom: 20,
  },

  button: {
    height: 45,
    borderRadius: 10,
    backgroundColor: '#E0E0E0',
  },
});