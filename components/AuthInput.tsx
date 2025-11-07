// components/AuthInput.tsx

import React, { FC, ReactNode } from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/Colors'; // Make sure this path is correct!

// @ts-ignore
type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

interface AuthInputProps extends TextInputProps {
  iconName: FeatherIconName;
  rightIcon?: ReactNode;
}

const AuthInput: FC<AuthInputProps> = ({
  iconName,
  rightIcon,
  ...props
}) => ( // <-- Parenthesis for implicit return (no "return" keyword)
  <View style={styles.inputContainer}>
    <Feather
      name={iconName}
      size={20}
      color={COLORS.gray}
      style={styles.inputIcon}
    />
    <TextInput
      style={styles.input}
      placeholderTextColor={COLORS.gray}
      {...props}
    />
    {rightIcon}
  </View>
); // <-- End of implicit return

//
// V-- THIS IS THE MISSING PART --V
//
const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    paddingHorizontal: 16,
    marginVertical: 8,
    width: '100%',
    height: 52,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: COLORS.black,
  },
});

export default AuthInput;