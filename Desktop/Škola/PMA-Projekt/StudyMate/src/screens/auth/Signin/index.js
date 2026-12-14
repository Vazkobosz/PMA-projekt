import { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../../util/auth-context';
import { login } from '../../../util/auth';
import { prelozChybu } from '../../../util/chyby';

export default function SignInScreen() {
  const navigation = useNavigation();
  const { authenticate } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [heslo, setHeslo] = useState('');
  const [chyba, setChyba] = useState(null);
  const [nacitava, setNacitava] = useState(false);

  async function prihlas() {
    setChyba(null);
    setNacitava(true);

    try {
      const data = await login(email.trim().toLowerCase(), heslo);
      authenticate(data);
    } catch (e) {
      setChyba(prelozChybu(e.message));
      setNacitava(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prihlásenie</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Heslo"
        value={heslo}
        onChangeText={setHeslo}
        secureTextEntry
      />

      {chyba && <Text style={styles.error}>{chyba}</Text>}

      <Button
        title={nacitava ? 'Prihlasujem…' : 'Prihlásiť sa'}
        onPress={prihlas}
        disabled={nacitava}
      />

      <Button
        title="Nemám účet"
        onPress={() => navigation.navigate('SignUp')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: 'tomato',
  },
  title: { fontSize: 28, fontWeight: 'bold' },
  input: { backgroundColor: 'white', borderRadius: 8, padding: 12 },
  error: { color: '#fff', fontWeight: 'bold' },
});