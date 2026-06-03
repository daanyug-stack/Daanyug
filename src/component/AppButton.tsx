import React from 'react'
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  GestureResponderEvent,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

interface GradientButtonProps {
  onPress?: (event: GestureResponderEvent) => void
  title: string
  disabled?: boolean
  icon?: string
  style?: any
}

const AppButton: React.FC<GradientButtonProps> = ({
  onPress,
  title,
  disabled = false,
  icon,
  style,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#FF6E31', '#FF8A5B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.gradientButton,
          disabled && styles.buttonDisabled,
          style,
        ]}
      >
        <Text style={styles.buttonText}>{title}</Text>
        {icon && <Text style={styles.icon}>{icon}</Text>}
      </LinearGradient>
    </TouchableOpacity>
  )
}

export default AppButton

const styles = StyleSheet.create({
  gradientButton: {
  paddingVertical: 16,
  paddingHorizontal: 32,
  borderRadius: 25,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',

  // ✅ CLEAN SHADOW (iOS)
  shadowColor: '#FF6E31',
  shadowOffset: {
    width: 0,
    height: 4,
  },
  shadowOpacity: 0.15,
  shadowRadius: 6,

  // ✅ LIGHT ELEVATION (Android)
  elevation: 4,
},
  // gradientButton: {
  //   paddingVertical: 16,
  //   paddingHorizontal: 32,
  //   borderRadius: 25,
  //   flexDirection: 'row',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   shadowColor: '#FF6E31',
  //   shadowOffset: {
  //     width: 0,
  //     height: 7,
  //   },
  //   shadowOpacity: 0.45,
  //   shadowRadius: 17,
  //   elevation: 12,
  // },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  icon: {
    fontSize: 18,
    marginLeft: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
})