// components/home/HomeHeader.tsx

import React, { FC } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/Colors';

// --- 1. DEFINE PROPS ---
interface HomeHeaderProps {
  onMenuPress: () => void;
}

// --- 2. ACCEPT PROPS ---
const HomeHeader: FC<HomeHeaderProps> = ({ onMenuPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <View style={styles.logoBg}>
          <MaterialCommunityIcons name="pill" size={24} color={COLORS.primary} />
        </View>
        <View>
          <Text style={styles.appName}>MediTrack</Text>
          <Text style={styles.welcomeText}>Hello, John</Text>
        </View>
      </View>
      {/* --- 3. ATTACH THE PROP --- */}
      <TouchableOpacity onPress={onMenuPress}>
        <Feather name="menu" size={28} color={COLORS.black} />
      </TouchableOpacity>
    </View>
  );
};

// --- (STYLES ARE UNCHANGED) ---
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.background,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBg: {
    backgroundColor: COLORS.white,
    borderRadius: 25,
    padding: 8,
    marginRight: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  appName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  welcomeText: {
    fontSize: 16,
    color: COLORS.gray,
  },
});

export default HomeHeader;