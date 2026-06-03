import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
  KeyboardTypeOptions,
  ImageStyle,
  StyleProp,
} from "react-native";

type Props = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
rightImageStyle?: StyleProp<ImageStyle>;
  /* LEFT SIDE */
  leftText?: string;
  showLeftText?: boolean;
  maxLength?: number;
  leftImage?: any;
  showLeftImage?: boolean;
  style?: ViewStyle; // 👈 add this
  keyboardType?: KeyboardTypeOptions;
  /* RIGHT SIDE */
  rightText?: string;
  showRightText?: boolean;
  onPressRightText?: () => void;
  editable?: boolean;
  rightImage?: any;
  showRightImage?: boolean;
  onPressRightImage?: () => void;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
};

const AppInput = ({
  label,
  placeholder,
  editable = true, // 👈 default true
  value,
  onChangeText,
  leftText,
  maxLength,
  showLeftText = false,
  placeholderTextColor,
  leftImage,
  showLeftImage = false,
  keyboardType = "default",
  rightText,
  showRightText = false,
  onPressRightText,
rightImageStyle,
  rightImage,
  showRightImage = false,
  onPressRightImage,
  style,

  secureTextEntry,
}: Props) => {
  return (
    <View style={[styles.container, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.inputBox, style]}>
        {showLeftImage && leftImage ? (
          <Image source={leftImage} style={styles.leftIcon} />
        ) : null}

        {showLeftText && leftText ? (
          <Text style={styles.leftText}>{leftText}</Text>
        ) : null}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor || "#999"}
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
                    maxLength={maxLength}
        />

        {showRightText && rightText ? (
          <TouchableOpacity onPress={onPressRightText}>
            <Text style={styles.rightText}>{rightText}</Text>
          </TouchableOpacity>
        ) : null}

        {showRightImage && rightImage ? (
          <TouchableOpacity onPress={onPressRightImage}>
            <Image source={rightImage}   style={[styles.icon, rightImageStyle]}
 />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default AppInput;
const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 6,
    fontFamily: "Poppins-Medium",
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    height: 50,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#000",
  },

  /* LEFT */
  leftText: {
    marginRight: 8,
    color: "#000",
    fontFamily: "Poppins-Medium",
  },

  leftIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight: 8,
  },

  /* RIGHT */
  rightText: {
    color: "#FF6E31",
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    marginLeft: 10,
  },

  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginLeft: 10,
  },
});
