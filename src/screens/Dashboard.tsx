import React from 'react';
import { View, Text } from 'react-native';

import { Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Dashboard() {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Dashboard</Text>
      <Button title="Clientes" onPress={() => navigation.navigate('Clientes' as never)} />
      <Button title="Veículos" onPress={() => navigation.navigate('Veiculos' as never)} />
      <Button title="Empresas" onPress={() => navigation.navigate('Empresas' as never)} />
      <Button title="Fornecedores" onPress={() => navigation.navigate('Fornecedores' as never)} />
      <Button title="Funcionarios" onPress={() => navigation.navigate('Funcionarios' as never)} />
      <Button title="Produtos" onPress={() => navigation.navigate('Produtos' as never)} />
    </View>
  );
}
