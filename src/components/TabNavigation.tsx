import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TabName } from '../types';

interface TabNavigationProps {
  currentTab: TabName;
  onTabPress: (tab: TabName) => void;
}

const tabs: TabName[] = ['Import', 'Edit', 'Templates', 'Export'];

export const TabNavigation: React.FC<TabNavigationProps> = ({ 
  currentTab, 
  onTabPress 
}) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[
            styles.tab,
            currentTab === tab && styles.activeTab,
          ]}
          onPress={() => onTabPress(tab)}
        >
          <Text style={[
            styles.tabText,
            currentTab === tab && styles.activeTabText,
          ]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
  },
});