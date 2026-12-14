import { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../../store/auth-context';
import { createUser } from '../../../util/auth';
import { ulozProfil } from '../../../util/database';
import { prelozChybu } from '../../../util/chyby';

export default function SignUpScreen() {
  const navigation = useNavigation();
  const { authenticate } = useContext(AuthContext);
  const [meno, setMeno] = useState('');
  const [email, setEmail] = useState('');
  const [heslo, setHeslo] = useState('');
  const [chyba, setChyba] = useState(null);
  const [nacitava, setNacitava] = useState(false);

  async function registruj() {
    const cistyEmail = email.trim().toLowerCase();
    if (!cistyEmail.includes('@') || heslo.length < 6) {
      setChyba('Zadaj platný e-mail a heslo aspoň 6 znakov.');
      return;
    }
    setChyba(null);
    setNacitava(true);
    try {
      const data = await createUser(cistyEmail, heslo);
      await ulozProfil(data.localId, data.idToken, {
        meno: meno.trim(),
        email: cistyEmail,
        vytvorene: new Date().toISOString(),
      });
      authenticate(data); // Home sa ukáže sám
    } catch (e) {
      setChyba(prelozChybu(e.message));
      setNacitava(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrácia</Text>
      <TextInput style={styles.input} placeholder="Meno"
        value={meno} onChangeText={setMeno} />
      <TextInput style={styles.input} placeholder="E-mail"
        value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Heslo"
        value={heslo} onChangeText={setHeslo} secureTextEntry />
      {chyba && <Text style={styles.error}>{chyba}</Text>}
      <Button
        title={nacitava ? 'Vytváram účet…' : 'Zaregistrovať sa'}
        onPress={registruj} disabled={nacitava} />
      <Button title="Už mám účet" onPress={() => navigation.navigate('SignIn')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12,
    backgroundColor: 'skyblue' },
  title: { fontSize: 28, fontWeight: 'bold' },
  input: { backgroundColor: 'white', borderRadius: 8, padding: 12 },
  error: { color: '#b00020' },
});