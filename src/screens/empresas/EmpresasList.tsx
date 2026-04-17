import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

interface Empresa {
  id: number;
  nome: string;
  cnpj: string;
}

export default function EmpresasList() {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      axios.get('http://localhost:5000/api/empresas', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => setEmpresas(res.data))
        .catch(() => setEmpresas([]))
        .finally(() => setLoading(false));
    })();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Empresas</Text>
      <Button title="Nova Empresa" onPress={() => navigation.navigate('NovaEmpresa' as never)} />
      <FlatList
        data={empresas}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text>{item.nome} ({item.cnpj})</Text>
            <View style={{ flexDirection: 'row' }}>
              <Button title="Editar" onPress={() => navigation.navigate('NovaEmpresa' as never, { empresa: item })} />
              <Button title="Excluir" onPress={async () => {
                const token = await AsyncStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/empresas/${item.id}`, {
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
