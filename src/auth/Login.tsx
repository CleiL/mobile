import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import GoogleLoginButton from './GoogleLoginButton';

const Login: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    try {
      // Ajuste a URL para o endpoint real do backend
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      // Salve o token conforme a estratégia do app
    } catch (err: any) {
      setError(t('login_error') || 'Erro ao entrar');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('login')}</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title={t('login')} onPress={handleLogin} />
      <View style={{marginVertical: 16}}>
        {/* Google Login Button */}
        <GoogleLoginButton onSuccess={token => {
          // Envie o token para o backend para autenticação
          axios.post('http://localhost:5000/api/auth/google', { token })
            .then(res => {
              // Salve o token conforme a estratégia do app
            })
            .catch(() => setError(t('login_error') || 'Erro ao entrar'));
        }} />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 4, padding: 8, marginBottom: 12 },
  error: { color: 'red', marginTop: 8, textAlign: 'center' },
});

export default Login;
