import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Images } from '../common/images';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

const SearchInput: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
}) => {
  return (
    <View style={styles.container}>
      {/* Search Icon */}
      {/* <Text style={styles.icon}>🔍</Text> */}
<Image source={Images.search} style={{height:21,width:21}}/>
      {/* Input */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#989898"
        style={styles.input}
      />

      {/* Clear Button */}
      {value?.length > 0 && (
        <TouchableOpacity onPress={onClear}>
          <Text style={styles.clear}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    // paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    marginTop:10
  },

  icon: {
    fontSize: 16,
    marginRight: 8,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#000000',
    fontFamily: 'Poppins-Regular',
  },

  clear: {
    fontSize: 16,
    color: '#fff',
    paddingHorizontal: 6,
  },
});