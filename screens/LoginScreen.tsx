import React, { FC, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert, // Keep Alert for demo logins
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/Colors';

// Import Components
import AuthHeader from '../components/AuthHeader';
import AuthInput from '../components/AuthInput';
import PrimaryButton from '../components/PrimaryButton';
import DemoButton from '../components/DemoButton';

// --- 1. IMPORT THE PROP TYPE ---
import { LoginScreenProps } from '../navigation/NavigationTypes';

// --- 2. UPDATE THE COMPONENT PROPS ---
const LoginScreen: FC<LoginScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);

  // --- 3. UPDATE THE LOGIN HANDLER ---
  const handleLogin = () => {
    // This now navigates to the Home screen and prevents going back.
    navigation.replace('Home');
  };

  const handleDemoLogin = (role: string) => {
    // Demo buttons can also navigate
    Alert.alert('Demo Login', `Logging in as ${role}`);
    navigation.replace('Home');
  };

  const passwordRightIcon = (
    <TouchableOpacity
      onPress={() => setIsPasswordVisible(!isPasswordVisible)}
    >
      <Feather
        name={isPasswordVisible ? 'eye-off' : 'eye'}
        size={20}
        color={COLORS.gray}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'android' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <AuthHeader
              title="MediTrack"
              subtitle="Your smart medication companion"
            />

            <AuthInput
              iconName="mail"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <AuthInput
              iconName="lock"
              placeholder="Enter your password"
              secureTextEntry={!isPasswordVisible}
              value={password}
              onChangeText={setPassword}
              rightIcon={passwordRightIcon}
            />

            <TouchableOpacity style={styles.forgotPasswordButton}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* --- 4. THIS BUTTON NOW USES THE UPDATED 'handleLogin' --- */}
            <PrimaryButton title="Login" onPress={handleLogin} />

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>Don't have an account? </Text>
              <TouchableOpacity>
                <Text style={styles.registerLink}>Register here</Text>
              </TouchableOpacity>
            </View>

            
            {/* These buttons will also navigate */}
            <DemoButton
              title="Login as Patient"
              icon={<Feather name="user" />}
              color={COLORS.tertiary}
              onPress={() => handleDemoLogin('Patient')}
            />

            <DemoButton
              title="Login as Caregiver"
              icon={<MaterialCommunityIcons name="heptagon-outline" />}
              color={COLORS.primary}
              onPress={() => handleDemoLogin('Caregiver')}
            />

            {/* --- THIS WAS THE MISSING PART --- */}
            <DemoButton
              title="Login as Admin"
              icon={<Feather name="settings" />}
              color={COLORS.secondary}
              onPress={() => handleDemoLogin('Admin')}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// --- AND THE STYLES WERE MISSING ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  forgotPasswordButton: {
    width: '100%',
    alignItems: 'flex-end',
    marginVertical: 8,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  registerText: {
    color: COLORS.gray,
    fontSize: 14,
  },
  registerLink: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  demoTitle: {
    textAlign: 'center',
    color: COLORS.gray,
    marginVertical: 24,
    fontSize: 14,
    fontWeight: '500',
  },
});

export default LoginScreen;