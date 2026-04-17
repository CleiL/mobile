import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Cliente {
  id: number;
  nome: string;
  email: string;
}

import { useNavigation } from '@react-navigation/native';

export default function ClientesList() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      axios.get('http://localhost:5000/api/clientes', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => setClientes(res.data))
        .catch(() => setClientes([]))
        .finally(() => setLoading(false));
    })();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Clientes</Text>
      <Button title="Novo Cliente" onPress={() => navigation.navigate('NovoCliente' as never)} />
      <FlatList
        data={clientes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text>{item.nome} ({item.email})</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovoCliente' as never, { cliente: item })} />
              <Button title="Excluir" onPress={async () => {
                const token = await AsyncStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/clientes/${item.id}`, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                // Recomenda-se recarregar a lista após exclusão
              }} />
            </View>
          </View>
        )}
      />
    </View>
  );
}
