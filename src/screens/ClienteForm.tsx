import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useRoute } from '@react-navigation/native';

export default function ClienteForm({ onSuccess }: { onSuccess: () => void }) {
  const route = useRoute<any>();
  const cliente = route.params?.cliente;
  const [nome, setNome] = useState(cliente ? cliente.nome : '');
  const [email, setEmail] = useState(cliente ? cliente.email : '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    if (!nome.trim()) {
      setError('Nome é obrigatório');
      return;
    }
    if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Email inválido');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('token');
      if (cliente) {
        await axios.put(`http://localhost:5000/api/clientes/${cliente.id}`, { nome, email }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/clientes', { nome, email }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setNome('');
      setEmail('');
      setSuccess('Cliente salvo com sucesso!');
      onSuccess();
    } catch {
      setError('Erro ao salvar cliente');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{cliente ? 'Editar Cliente' : 'Novo Cliente'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <Button title={cliente ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit} />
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
