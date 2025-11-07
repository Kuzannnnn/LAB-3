// components/home/DashboardButton.tsx

import React, { FC, ReactElement } from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

interface DashboardButtonProps {
  title: string;
  icon: ReactElement;
  backgroundColor: string;
  color: string;
  onPress: () => void;
}

const DashboardButton: FC<DashboardButtonProps> = ({
  title,
  icon,
  backgroundColor,
  color,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor, borderColor: color }]}
      onPress={onPress}
    >
      {React.cloneElement(icon, { size: 24, color: color })}
      <Text style={[styles.text, { color }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 15,
    borderWidth: 1.5,
    marginHorizontal: 5,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default DashboardButton;