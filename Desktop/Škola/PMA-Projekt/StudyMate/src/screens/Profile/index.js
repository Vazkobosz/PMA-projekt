import { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../util/auth-context';
import { nacitajProfil, upravProfil } from '../../util/database';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useContext(AuthContext);
  const [profil, setProfil] = useState(null);
  const [noveMeno, setNoveMeno] = useState('');
  const [sprava, setSprava] = useState(null);

  useEffect(() => {
    nacitajProfil(user.uid, user.token)
      .then((p) => {
        setProfil(p);
        setNoveMeno(p?.meno ?? '');
      })
      .catch(logout);
  }, [user]);

  async function ulozMeno() {
    try {
      await upravProfil(user.uid, user.token, { meno: noveMeno.trim() });
      setProfil({ ...profil, meno: noveMeno.trim() });
      setSprava('Meno bolo uložené.');
    } catch {
      setSprava('Meno sa nepodarilo uložiť.');
    }
  }

  const datum = profil?.vytvorene
    ? new Date(profil.vytvorene).toLocaleDateString('sk-SK')
    : '…';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>
      <Text>E-mail: {user.email}</Text>
      <Text>Registrovaný: {datum}</Text>
      <Text>Meno:</Text>
      <TextInput
        style={styles.input}
        value={noveMeno}
        onChangeText={setNoveMeno}
      />
      <Button title="Uložiť meno" onPress={ulozMeno} />
      {sprava && <Text>{sprava}</Text>}
      <Button title="Späť" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
    backgroundColor: '#eee',
  },
  title: { fontSize: 28, fontWeight: 'bold' },
  input: { backgroundColor: 'white', borderRadius: 8, padding: 12 },
});