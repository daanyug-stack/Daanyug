import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../common/images';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightIcon?: any;
  onRightPress?: () => void;
}

const AppHeader: React.FC<HeaderProps> = ({
  title,
  showBack = true,
  rightIcon,
  onRightPress,
}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* 🔙 Back Button */}
      <View style={styles.side}>
        {showBack && (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={Images.back} style={styles.icon} />
          </TouchableOpacity>
        )}
      </View>

      {/* 📝 Title */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* 👉 Right Icon */}
      <View style={styles.side}>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress}>
            <Image source={rightIcon} style={styles.icon} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default AppHeader;
const styles = StyleSheet.create({
  container: {
    // height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: 'f5e6e7',
  },

  side: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  center: {
    flex: 1,
    // alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#4B4B4B',
    fontFamily: 'Poppins-Bold',
        marginLeft:20

  },

  icon: {
    width: 22,
    height: 22,
    tintColor: '#000000',
    resizeMode: 'contain',
  },
});