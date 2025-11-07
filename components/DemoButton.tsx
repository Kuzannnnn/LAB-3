
import React, { FC, ReactElement } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
} from 'react-native';

interface DemoButtonProps extends TouchableOpacityProps {
  title: string;
  icon: ReactElement<any>;
  color: string;
}

const DemoButton: FC<DemoButtonProps> = ({ title, icon, color, ...props }) => {
  return (
    <TouchableOpacity
      style={[styles.demoButton, { borderColor: color }]}
      {...props}
    >
      {React.isValidElement(icon) ? React.cloneElement(icon, { size: 20, color }) : null}
      <Text style={[styles.demoButtonText, { color: color }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  demoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    marginVertical: 6,
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
  demoButtonText: {
    marginLeft: 10,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default DemoButton;