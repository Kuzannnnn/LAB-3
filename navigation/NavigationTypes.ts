import { NativeStackScreenProps } from '@react-navigation/native-stack';

// Defines the screens available in our app
export type RootStackParamList = {
  Login: undefined; // 'Login' screen takes no parameters
  Home: undefined;  // 'Home' screen takes no parameters
};

// Creates a type for the 'navigation' prop for each screen
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;