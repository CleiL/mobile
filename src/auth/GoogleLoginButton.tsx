import React from 'react';
import * as AuthSession from 'expo-auth-session';
import { Button, Alert } from 'react-native';

const CLIENT_ID = 'SUA_GOOGLE_CLIENT_ID.apps.googleusercontent.com'; // Substitua pelo seu Client ID

export default function GoogleLoginButton({ onSuccess }: { onSuccess: (token: string) => void }) {
  const handleGoogleLogin = async () => {
    const redirectUri = AuthSession.makeRedirectUri({ useProxy: true });
    const result = await AuthSession.startAsync({
      authUrl:
        `https://accounts.google.com/o/oauth2/v2/auth?response_type=token&client_id=${CLIENT_ID}` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}&scope=profile%20email`,
    });
    if (result.type === 'success' && result.params.access_token) {
      onSuccess(result.params.access_token);
    } else {
      Alert.alert('Erro ao autenticar com Google');
    }
  };
  return <Button title="Entrar com Google" onPress={handleGoogleLogin} />;
}
