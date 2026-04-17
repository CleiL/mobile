import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

export default function FuncionarioForm({ onSuccess }: { onSuccess: () => void }) {
  const route = useRoute<any>();
  const funcionario = route.params?.funcionario;
  const [nome, setNome] = useState(funcionario ? funcionario.nome : '');
  const [email, setEmail] = useState(funcionario ? funcionario.email : '');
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
      if (funcionario) {
        await axios.put(`http://localhost:5000/api/funcionarios/${funcionario.id}`, { nome, email }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/funcionarios', { nome, email }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setNome('');
      setEmail('');
      setSuccess('Funcionário salvo com sucesso!');
      onSuccess();
    } catch {
      setError('Erro ao salvar funcionário');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{funcionario ? 'Editar Funcionário' : 'Novo Funcionário'}</Text>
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
      />
      <Button title={funcionario ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit} />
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
