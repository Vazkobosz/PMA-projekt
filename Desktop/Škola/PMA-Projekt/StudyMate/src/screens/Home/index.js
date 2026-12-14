import { useContext, useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../util/auth-context';
import { nacitajProfil } from '../../util/database';

export default function HomeScreen() {
  const navigation = useNavigation();
  const { user, logout } = useContext(AuthContext);
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    nacitajProfil(user.uid, user.token).then(setProfil).catch(logout);
  }, [user]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ahoj, {profil?.meno ?? '…'}</Text>
      <Text>{user.email}</Text>
      <Button title="Môj profil" onPress={() => navigation.navigate('Profile')} />
      <Button title="Odhlásiť sa" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: '#eee',
  },
  title: { fontSize: 28, fontWeight: 'bold' },
});