import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import { HomeScreen } from './src/screens/home-screen';

/**
 * Componente raíz de Matripuntos.
 *
 * Propósito:
 * Actuar como punto de entrada de la interfaz, envolviendo la pantalla inicial
 * dentro de un área segura y configurando la barra de estado del sistema.
 *
 * Parámetros:
 * No recibe props.
 *
 * Retorno:
 * Interfaz raíz que renderiza la pantalla inicial de la aplicación.
 *
 * Comportamiento:
 * Delega todo el contenido visual en HomeScreen; este archivo solo aporta el
 * contenedor seguro y la barra de estado según el esquema del sistema.
 */
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <HomeScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});