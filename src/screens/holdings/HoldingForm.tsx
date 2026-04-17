import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

export default function HoldingForm({ onSuccess }: { onSuccess: () => void }) {
  const route = useRoute<any>();
  const holding = route.params?.holding;
  const [nome, setNome] = useState(holding ? holding.nome : '');
  const [cnpj, setCnpj] = useState(holding ? holding.cnpj : '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    if (!nome.trim()) {
      setError('Nome é obrigatório');
      return;
    }
    if (!cnpj.trim() || cnpj.length < 14) {
      setError('CNPJ inválido');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('token');
      if (holding) {
        await axios.put(`http://localhost:5000/api/holdings/${holding.id}`, { nome, cnpj }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/holdings', { nome, cnpj }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setNome('');
      setCnpj('');
      setSuccess('Holding salva com sucesso!');
      onSuccess();
    } catch {
      setError('Erro ao salvar holding');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{holding ? 'Editar Holding' : 'Nova Holding'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="CNPJ"
        value={cnpj}
        onChangeText={setCnpj}
      />
      <Button title={holding ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit} />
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
