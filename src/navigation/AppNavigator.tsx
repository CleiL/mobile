import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../auth/Login';
import Dashboard from '../screens/Dashboard';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    AsyncStorage.getItem('token').then(setToken);
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {token ? (
          <>
            <Stack.Screen name="Dashboard" component={Dashboard} />
            <Stack.Screen name="Clientes" component={require('../screens/ClientesList').default} />
            <Stack.Screen name="NovoCliente" component={require('../screens/ClienteForm').default} />
            <Stack.Screen name="Veiculos" component={require('../screens/veiculos/VeiculosList').default} />
            <Stack.Screen name="NovoVeiculo" component={require('../screens/veiculos/VeiculoForm').default} />
          </>
        ) : (
          <Stack.Screen name="Login" component={Login} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
