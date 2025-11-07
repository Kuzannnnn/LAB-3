// components/home/LaterTodayCard.tsx

import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants/Colors';

const LaterTodayCard: FC = () => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Later Today</Text>
      <View style={styles.medItem}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="pill" size={24} color={COLORS.iconBlue} />
        </View>
        <View style={styles.medInfo}>
          <Text style={styles.medName}>Vitamin D</Text>
          <Text style={styles.medDosage}>1000 IU</Text>
        </View>
        <Text style={styles.medTime}>6:00 PM</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 15,
  },
  medItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    backgroundColor: COLORS.lightBlueBg,
    borderRadius: 25,
    padding: 12,
    marginRight: 15,
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
  },
  medDosage: {
    fontSize: 14,
    color: COLORS.gray,
  },
  medTime: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
  },
});

export default LaterTodayCard;