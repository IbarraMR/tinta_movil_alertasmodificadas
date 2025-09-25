import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../src/config/firebaseConfig';
import { useModal, useToast } from '../components/Alerts';

export default function Home({ navigation }) {
  const { showModal } = useModal();
  const { show: showToast } = useToast();

  const handleLogOut = async () => {
    try {
      await signOut(auth);
      await showModal({
        type: "success",
        title: "Sesión cerrada",
        message: "Has cerrado sesión correctamente.",
        confirmText: "OK"
      });
      showToast({ type: "success", text: "Sesión cerrada" });
      navigation.replace('Login');
    } catch (error) {
      await showModal({
        type: "error",
        title: "Error",
        message: "Hubo un problema al cerrar sesión.",
        confirmText: "Cerrar"
      });
      showToast({ type: "error", text: "Error al cerrar sesión" });
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logoTinta.png')} style={styles.logo} />
      <Text style={styles.title}>Bienvenido a la aplicación</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogOut}>
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#000000ff',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
