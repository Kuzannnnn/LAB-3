// screens/HomeScreen.tsx

import React, { FC, useState } from 'react'; // <-- Import useState
import {
  StyleSheet,
  ScrollView,
  View,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/Colors';
import { HomeScreenProps } from '../navigation/NavigationTypes';

// Import Home Components
import HomeHeader from '../components/home/HomeHeader';
import HomeMenu from '../components/home/HomeMenu'; // <-- 1. Import the new menu
import NextMedicationCard from '../components/home/NextMedicationCard';
import PillDispenserCard from '../components/home/PillDispenserCard';
import LaterTodayCard from '../components/home/LaterTodayCard';
import DashboardButton from '../components/home/DashboardButton';

const HomeScreen: FC<HomeScreenProps> = ({ navigation }) => {
  // --- 2. ADD STATE FOR MENU VISIBILITY ---
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  // --- 3. CREATE HANDLERS FOR ALL MENU ACTIONS ---
  
  // This is your existing logout function
  const handleLogout = () => {
    setIsMenuVisible(false); // Close menu first
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => navigation.replace('Login'),
        },
      ]
    );
  };

  // Handler for Profile
  const handleProfile = () => {
    setIsMenuVisible(false);
    Alert.alert('Navigate', 'Go to Profile Screen');
    // Later, you would use: navigation.navigate('Profile');
  };
  
  // Handler for Caregivers
  const handleCaregivers = () => {
    setIsMenuVisible(false);
    Alert.alert('Navigate', 'Go to My Caregivers Screen');
    // Later, you would use: navigation.navigate('Caregivers');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 4. UPDATE HomeHeader to toggle menu VISIBLE */}
      <HomeHeader onMenuPress={() => setIsMenuVisible(true)} />

      {/* 5. ADD THE HomeMenu COMPONENT 
           It sits here, but will be positioned absolutely.
      */}
      <HomeMenu
        isVisible={isMenuVisible}
        onClose={() => setIsMenuVisible(false)}
        onProfile={handleProfile}
        onCaregivers={handleCaregivers}
        onLogout={handleLogout}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <NextMedicationCard />
        <PillDispenserCard />
        <LaterTodayCard />

        {/* --- (Rest of the screen is unchanged) --- */}
        <View style={styles.navButtonContainer}>
          <DashboardButton
            title="My History"
            icon={<Feather name="clock" />}
            color={COLORS.tertiary}
            backgroundColor={COLORS.lightBlueBg}
            onPress={() => Alert.alert('Navigate', 'Go to My History')}
          />
          <DashboardButton
            title="Add Medication"
            icon={<Feather name="plus-circle" />}
            color={COLORS.primary}
            backgroundColor={COLORS.lightGreenBg}
            onPress={() => Alert.alert('Navigate', 'Go to Add Medication')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// --- (STYLES ARE UNCHANGED) ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  navButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
});

export default HomeScreen;