import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Button, Alert } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';

export default function VeiculosList() {
  const [veiculos, setVeiculos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigation = useNavigation();

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/veiculos', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVeiculos(res.data);
    } catch {
      setError('Erro ao carregar veículos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    Alert.alert('Excluir', 'Deseja realmente excluir este veículo?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => {
        try {
          const token = await AsyncStorage.getItem('token');
          await axios.delete(`http://localhost:5000/api/veiculos/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          fetchData();
        } catch {
          Alert.alert('Erro', 'Erro ao excluir veículo');
        }
      }}
    ]);
  };

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text style={{color:'red'}}>{error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Veículos</Text>
      <Button title="Novo Veículo" onPress={() => navigation.navigate('NovoVeiculo' as never)} />
      <FlatList
        data={veiculos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>Placa: {item.placa}</Text>
            <Text>Modelo: {item.modelo}</Text>
            <Text>Ano: {item.ano}</Text>
            <Text>Cor: {item.cor}</Text>
            <Text>Cliente: {item.clienteId}</Text>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovoVeiculo' as never, { veiculo: item })} />
              <View style={{ width: 8 }} />
              <Button title="Excluir" color="red" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 16 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ccc' },
});
