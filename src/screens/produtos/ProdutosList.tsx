import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

interface Produto {
  id: number;
  nome: string;
  preco: number;
}

export default function ProdutosList() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      axios.get('http://localhost:5000/api/produtos', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => setProdutos(res.data))
        .catch(() => setProdutos([]))
        .finally(() => setLoading(false));
    })();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Produtos</Text>
      <Button title="Novo Produto" onPress={() => navigation.navigate('NovoProduto' as never)} />
      <FlatList
        data={produtos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text>{item.nome} (R$ {item.preco.toFixed(2)})</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovoProduto' as never, { produto: item })} />
              <Button title="Excluir" onPress={async () => {
                const token = await AsyncStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/produtos/${item.id}`, {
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
