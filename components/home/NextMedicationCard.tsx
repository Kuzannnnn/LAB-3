// components/home/NextMedicationCard.tsx

import React, { FC } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/Colors';

const NextMedicationCard: FC = () => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Feather name="bell" size={20} color={COLORS.white} />
        <Text style={styles.headerText}>Next Medication</Text>
      </View>

      <Text style={styles.medName}>Lisinopril</Text>
      <Text style={styles.medDosage}>10mg</Text>

      <View style={styles.timeContainer}>
        <Feather name="clock" size={24} color={COLORS.white} />
        <Text style={styles.timeText}>12:00 PM</Text>
      </View>

      <TouchableOpacity style={styles.actionButton}>
        <Feather name="check-circle" size={20} color={COLORS.primary} />
        <Text style={styles.actionButtonText}>I Took This Medication</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.9,
    marginBottom: 10,
  },
  headerText: {
    color: COLORS.white,
    fontSize: 16,
    marginLeft: 10,
  },
  medName: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  medDosage: {
    color: COLORS.white,
    fontSize: 18,
    opacity: 0.9,
    marginBottom: 15,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkGreen,
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  timeText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    paddingVertical: 14,
  },
  actionButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default NextMedicationCard;