import { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthContextProvider, { AuthContext } from './src/util/auth-context';
import HomeScreen from './src/screens/Home';
import ProfileScreen from './src/screens/Profile';
import SignInScreen from './src/screens/auth/Signin';
import SignUpScreen from './src/screens/auth/Signup';

const Stack = createNativeStackNavigator();

function RootStack({ isSignedIn }) {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
      {isSignedIn ? (
        <>
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Domov' }} />
          <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: 'Prihlásenie' }} />
          <Stack.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Registrácia' }} />
        </>
      )}
    </Stack.Navigator>
  );
}

function Navigation() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <RootStack isSignedIn={isAuthenticated} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthContextProvider>
      <Navigation />
    </AuthContextProvider>
  );
}