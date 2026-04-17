import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

interface Fornecedor {
  id: number;
  nome: string;
  cnpj: string;
}

export default function FornecedoresList() {
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      axios.get('http://localhost:5000/api/fornecedores', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => setFornecedores(res.data))
        .catch(() => setFornecedores([]))
        .finally(() => setLoading(false));
    })();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Fornecedores</Text>
      <Button title="Novo Fornecedor" onPress={() => navigation.navigate('NovoFornecedor' as never)} />
      <FlatList
        data={fornecedores}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text>{item.nome} ({item.cnpj})</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovoFornecedor' as never, { fornecedor: item })} />
              <Button title="Excluir" onPress={async () => {
                const token = await AsyncStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/fornecedores/${item.id}`, {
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
