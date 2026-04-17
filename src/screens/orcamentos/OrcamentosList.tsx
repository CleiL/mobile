import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OrcamentosList() {
  const [orcamentos, setOrcamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = await AsyncStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/orcamentos', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrcamentos(res.data);
      } catch {
        setError('Erro ao carregar orçamentos');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text style={{color:'red'}}>{error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orçamentos</Text>
      <FlatList
        data={orcamentos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>Cliente: {item.clienteId}</Text>
            <Text>Veículo: {item.veiculoId}</Text>
            <Text>Valor: R$ {item.valorTotal}</Text>
            <Text>Status: {item.status}</Text>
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
