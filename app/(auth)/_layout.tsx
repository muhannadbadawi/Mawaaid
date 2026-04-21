import React from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { View, Text } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (

    <View>
      <Text>Login works 🚀</Text>
      <Text>Login works 🚀</Text>
      <Text>Login works 🚀</Text>
      <Text>Login works 🚀</Text>

    </View>);
}
