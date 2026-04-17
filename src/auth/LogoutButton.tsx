import React from 'react';
import { Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LogoutButton() {
  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    // Recomenda-se reiniciar a navegação para Login
  };
  return <Button title="Sair" onPress={handleLogout} />;
}
