import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

export default function ProdutoForm({ onSuccess }: { onSuccess: () => void }) {
  const route = useRoute<any>();
  const produto = route.params?.produto;
  const [nome, setNome] = useState(produto ? produto.nome : '');
  const [preco, setPreco] = useState(produto ? produto.preco.toString() : '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    if (!nome.trim()) {
      setError('Nome é obrigatório');
      return;
    }
    if (!preco.trim() || isNaN(Number(preco)) || Number(preco) <= 0) {
      setError('Preço inválido');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('token');
      if (produto) {
        await axios.put(`http://localhost:5000/api/produtos/${produto.id}`, { nome, preco: parseFloat(preco) }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/produtos', { nome, preco: parseFloat(preco) }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setNome('');
      setPreco('');
      setSuccess('Produto salvo com sucesso!');
      onSuccess();
    } catch {
      setError('Erro ao salvar produto');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{produto ? 'Editar Produto' : 'Novo Produto'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Preço"
        value={preco}
        onChangeText={setPreco}
        keyboardType="decimal-pad"
      />
      <Button title={produto ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit} />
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
