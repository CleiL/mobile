import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

interface Funcionario {
  id: number;
  nome: string;
  email: string;
}

export default function FuncionariosList() {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      axios.get('http://localhost:5000/api/funcionarios', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => setFuncionarios(res.data))
        .catch(() => setFuncionarios([]))
        .finally(() => setLoading(false));
    })();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Funcionários</Text>
      <Button title="Novo Funcionário" onPress={() => navigation.navigate('NovoFuncionario' as never)} />
      <FlatList
        data={funcionarios}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text>{item.nome} ({item.email})</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovoFuncionario' as never, { funcionario: item })} />
              <Button title="Excluir" onPress={async () => {
                const token = await AsyncStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/funcionarios/${item.id}`, {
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
