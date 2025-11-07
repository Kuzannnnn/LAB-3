// components/home/PillDispenserCard.tsx

import React, { useState, FC } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/Colors';

const PillDispenserCard: FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="wifi-off" size={24} color={COLORS.white} />
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>Pill Dispenser</Text>
          <Text style={styles.status}>Not Connected</Text>
        </View>
        <View style={styles.statusDot} />
      </View>

      <View style={styles.toggleContainer}>
        <Text style={styles.toggleText}>Use Pill Dispenser</Text>
        <Switch
          trackColor={{ false: COLORS.gray, true: COLORS.primary }}
          thumbColor={isEnabled ? COLORS.white : COLORS.lightGray}
          ios_backgroundColor={COLORS.gray}
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      </View>

      <TouchableOpacity style={styles.searchButton}>
        <Feather name="search" size={20} color={COLORS.black} />
        <Text style={styles.searchButtonText}>Search for Devices</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.darkGray,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  status: {
    color: COLORS.lightGray,
    fontSize: 14,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.statusRed,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  toggleText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '500',
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    paddingVertical: 14,
  },
  searchButtonText: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default PillDispenserCard;