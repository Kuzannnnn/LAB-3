// components/home/HomeMenu.tsx

import React, { FC } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable, // To detect clicks outside
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/Colors';

interface HomeMenuProps {
  isVisible: boolean;
  onClose: () => void;
  onProfile: () => void;
  onCaregivers: () => void;
  onLogout: () => void;
}

const HomeMenu: FC<HomeMenuProps> = ({
  isVisible,
  onClose,
  onProfile,
  onCaregivers,
  onLogout,
}) => {
  return (
    <Modal
      transparent={true}
      visible={isVisible}
      animationType="fade"
      onRequestClose={onClose} // For Android back button
    >
      {/* Background overlay, closes menu on press */}
      <Pressable style={styles.overlay} onPress={onClose}>
        {/* This inner Pressable stops the click from 
          propagating to the overlay, so clicking *on* the menu doesn't close it.
        */}
        <Pressable style={styles.menuContainer} onPress={() => {}}>
          <TouchableOpacity style={styles.menuItem} onPress={onProfile}>
            <Feather name="user" size={20} color={COLORS.black} />
            <Text style={styles.menuItemText}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onCaregivers}>
            <Feather name="users" size={20} color={COLORS.black} />
            <Text style={styles.menuItemText}>My Caregivers</Text>
          </TouchableOpacity>

          {/* Divider Line */}
          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem} onPress={onLogout}>
            <Feather name="log-out" size={20} color={COLORS.statusRed} />
            <Text style={[styles.menuItemText, styles.logoutText]}>Logout</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // Using a very light, almost clear background
    // for the "click outside" functionality
    backgroundColor: 'rgba(0, 0, 0, 0.1)', 
  },
  menuContainer: {
    position: 'absolute',
    top: 75, // Adjust this value to fit just below your header
    right: 20,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 10,
    minWidth: 200, // Give it a good width
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  menuItemText: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.black,
  },
  logoutText: {
    color: COLORS.statusRed,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 5,
  },
});

export default HomeMenu;