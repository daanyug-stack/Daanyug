import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface TabSwitcherProps {
  tabs: string[]; // pass 3 tabs here
  defaultTab?: string;
  onTabChange?: (activeTab: string) => void;
}

const TabSwitcher: React.FC<TabSwitcherProps> = ({
  tabs,
  defaultTab,
  onTabChange,
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]);

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    onTabChange && onTabChange(tab);
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab;

        return (
          <TouchableOpacity
            key={index}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => handleTabPress(tab)}
          >
            <Text
              style={[
                styles.tabText,
                isActive && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TabSwitcher;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#EAEAEA',
    borderRadius: 16,
    padding: 4,
    marginTop: 20,
    marginHorizontal: 20,
  },

  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeTab: {
    backgroundColor: '#FF7A45', // ORANGE like figma
  },

  tabText: {
    color: '#000',
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
  },

  activeTabText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
  },
});