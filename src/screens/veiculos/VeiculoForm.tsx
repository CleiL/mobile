import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

export default function VeiculoForm({ onSuccess }: { onSuccess: () => void }) {
  const route = useRoute<any>();
  const veiculo = route.params?.veiculo;
  const [placa, setPlaca] = useState(veiculo ? veiculo.placa : '');
  const [modelo, setModelo] = useState(veiculo ? veiculo.modelo : '');
  const [ano, setAno] = useState(veiculo ? String(veiculo.ano) : '');
  const [cor, setCor] = useState(veiculo ? veiculo.cor : '');
  const [clienteId, setClienteId] = useState(veiculo ? veiculo.clienteId : '');
  const [chassi, setChassi] = useState(veiculo ? veiculo.chassi : '');
  const [marca, setMarca] = useState(veiculo ? veiculo.marca : '');
  const [tipo, setTipo] = useState(veiculo ? veiculo.tipo : '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    if (!placa || !modelo || !ano || !cor || !clienteId || !chassi || !marca || !tipo) {
      setError('Todos os campos são obrigatórios');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('token');
      if (veiculo) {
        await axios.put(`http://localhost:5000/api/veiculos/${veiculo.id}`, { placa, modelo, ano: Number(ano), cor, clienteId, chassi, marca, tipo }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/veiculos', { placa, modelo, ano: Number(ano), cor, clienteId, chassi, marca, tipo }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setSuccess('Veículo salvo com sucesso!');
      onSuccess();
    } catch {
      setError('Erro ao salvar veículo');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{veiculo ? 'Editar Veículo' : 'Novo Veículo'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Placa"
        value={placa}
        onChangeText={setPlaca}
      />
      <TextInput
        style={styles.input}
        placeholder="Modelo"
        value={modelo}
        onChangeText={setModelo}
      />
      <TextInput
        style={styles.input}
        placeholder="Ano"
        value={ano}
        onChangeText={setAno}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Cor"
        value={cor}
        onChangeText={setCor}
      />
      <TextInput
        style={styles.input}
        placeholder="ClienteId"
        value={clienteId}
        onChangeText={setClienteId}
      />
      <TextInput
        style={styles.input}
        placeholder="Chassi"
        value={chassi}
        onChangeText={setChassi}
      />
      <TextInput
        style={styles.input}
        placeholder="Marca"
        value={marca}
        onChangeText={setMarca}
      />
      <TextInput
        style={styles.input}
        placeholder="Tipo"
        value={tipo}
        onChangeText={setTipo}
      />
      <Button title={veiculo ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit} />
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
