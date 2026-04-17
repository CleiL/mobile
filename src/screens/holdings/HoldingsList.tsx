import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, Alert } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

interface Holding {
  id: number;
  nome: string;
  cnpj: string;
}

export default function HoldingsList() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const fetchHoldings = async () => {
    setLoading(true);
    const token = await AsyncStorage.getItem('token');
    axios.get('http://localhost:5000/api/holdings', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setHoldings(res.data))
      .catch(() => setHoldings([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHoldings();
  }, []);

  const handleDelete = async (id: number) => {
    Alert.alert('Confirmação', 'Deseja realmente excluir esta holding?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => {
        const token = await AsyncStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/holdings/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchHoldings();
      }}
    ]);
  };

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Holdings</Text>
      <Button title="Nova Holding" onPress={() => navigation.navigate('NovaHolding' as never)} />
      <FlatList
        data={holdings}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text>{item.nome} ({item.cnpj})</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovaHolding' as never, { holding: item })} />
              <Button title="Excluir" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}
