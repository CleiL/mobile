import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

export default function OrcamentoForm({ onSuccess }: { onSuccess: () => void }) {
  const route = useRoute<any>();
  const orcamento = route.params?.orcamento;
  const [clienteId, setClienteId] = useState(orcamento ? orcamento.clienteId : '');
  const [veiculoId, setVeiculoId] = useState(orcamento ? orcamento.veiculoId : '');
  const [status, setStatus] = useState(orcamento ? orcamento.status : 'Pendente');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    if (!clienteId || !veiculoId) {
      setError('Cliente e Veículo são obrigatórios');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('token');
      if (orcamento) {
        await axios.put(`http://localhost:5000/api/orcamentos/${orcamento.id}`, { clienteId, veiculoId, status }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/orcamentos', { clienteId, veiculoId, status }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setSuccess('Orçamento salvo com sucesso!');
      onSuccess();
    } catch {
      setError('Erro ao salvar orçamento');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{orcamento ? 'Editar Orçamento' : 'Novo Orçamento'}</Text>
      <TextInput
        style={styles.input}
        placeholder="ClienteId"
        value={clienteId}
        onChangeText={setClienteId}
      />
      <TextInput
        style={styles.input}
        placeholder="VeiculoId"
        value={veiculoId}
        onChangeText={setVeiculoId}
      />
      <TextInput
        style={styles.input}
        placeholder="Status"
        value={status}
        onChangeText={setStatus}
      />
      <Button title={orcamento ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit} />
      {success ? <Text style={{color:'green', marginTop: 8, textAlign: 'center'}}>{success}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 4, padding: 8, marginBottom: 12 },
  error: { color: 'red', marginTop: 8 },
});
